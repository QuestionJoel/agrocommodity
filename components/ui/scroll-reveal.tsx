"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export type RevealVariant = "fade-in" | "fade-up" | "fade-down" | "fade-left" | "fade-right" | "zoom-in";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  duration?: number;
  delay?: number;
  threshold?: number;
  enabled?: boolean;
  once?: boolean;
  staggerIndex?: number;
  stagger?: number;
};

type Handler = (entry: IntersectionObserverEntry) => void;
type ObserverGroup = { observer: IntersectionObserver; handlers: Map<Element, Handler> };
const observers = new Map<string, ObserverGroup>();

function observe(element: Element, threshold: number, handler: Handler, rootMargin = "0px") {
  const key = `${threshold}:${rootMargin}`;
  let group = observers.get(key);
  if (!group) {
    const handlers = new Map<Element, Handler>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) handlers.get(entry.target)?.(entry);
    }, { threshold, rootMargin });
    group = { observer, handlers };
    observers.set(key, group);
  }
  const current = group;
  current.handlers.set(element, handler);
  try {
    current.observer.observe(element);
  } catch {
    current.handlers.delete(element);
    if (!current.handlers.size) {
      current.observer.disconnect();
      observers.delete(key);
    }
    throw new Error("Unable to observe reveal");
  }
  return () => {
    current.observer.unobserve(element);
    current.handlers.delete(element);
    if (!current.handlers.size) {
      current.observer.disconnect();
      if (observers.get(key) === current) observers.delete(key);
    }
  };
}

export function ScrollReveal({
  children, className = "", variant = "fade-up", duration = 700, delay = 0,
  threshold = 0.15, enabled = true, once = true, staggerIndex = 0, stagger = 100,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const intersectionThreshold = Math.min(1, Math.max(0, threshold));

  useEffect(() => {
    const element = ref.current;
    if (!element || !enabled || !("IntersectionObserver" in window) || !window.matchMedia ||
      element.contains(document.activeElement)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    let stop: (() => void) | undefined;
    let stopNear: (() => void) | undefined;
    const reveal = () => {
      element.dataset.revealState = "visible";
      if (once) {
        stop?.(); stop = undefined;
        stopNear?.(); stopNear = undefined;
      }
    };
    const onFocus = () => reveal();
    const onMotionChange = () => {
      if (motion.matches) {
        reveal();
        stop?.();
        stop = undefined;
        stopNear?.();
        stopNear = undefined;
      }
    };
    const bounds = element.getBoundingClientRect();
    const alreadyVisible = bounds.top < window.innerHeight && bounds.bottom > 0;
    if (alreadyVisible && once) return;

    const startRevealObserver = () => {
      const rect = element.getBoundingClientRect();
      const visible = rect.top < window.innerHeight && rect.bottom > 0;
      if (visible && once) { reveal(); return; }
      stop = observe(element, intersectionThreshold, (entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= intersectionThreshold) reveal();
        else if (!once && !element.contains(document.activeElement)) element.dataset.revealState = "waiting";
      });
      element.dataset.revealState = visible ? "visible" : "waiting";
    };
    try {
      if (alreadyVisible) startRevealObserver();
      else {
        // Keep distant content visible until it approaches the viewport.
        stopNear = observe(element, 0, (entry) => {
          if (!entry.isIntersecting) return;
          stopNear?.(); stopNear = undefined;
          try { startRevealObserver(); }
          catch { delete element.dataset.revealState; }
        }, "250px 0px");
      }
    } catch {
      delete element.dataset.revealState;
      return;
    }
    element.addEventListener("focus", onFocus, true);
    element.addEventListener("focusin", onFocus);
    motion.addEventListener("change", onMotionChange);
    return () => {
      stop?.();
      stopNear?.();
      element.removeEventListener("focus", onFocus, true);
      element.removeEventListener("focusin", onFocus);
      motion.removeEventListener("change", onMotionChange);
      delete element.dataset.revealState;
    };
  }, [enabled, once, intersectionThreshold]);

  const style = {
    "--reveal-duration": `${Math.max(0, duration)}ms`,
    "--reveal-delay": `${Math.max(0, delay + staggerIndex * stagger)}ms`,
    "--reveal-mobile-delay": `${Math.max(0, delay * 0.5 + staggerIndex * Math.min(stagger, 40))}ms`,
  } as CSSProperties;

  return <div ref={ref} className={`scroll-reveal ${className}`} data-reveal-variant={variant} style={style}>{children}</div>;
}
