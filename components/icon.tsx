import type { SVGProps } from "react";

const paths = {
  chart: <><path d="M3 20h18M5 17v-4h4v4m3 0v-7h4v7m3 0V6h3v11M3 9l6-4 4 2 7-5"/></>,
  headset: <><path d="M3 13v-2a9 9 0 0 1 18 0v2M3 12h3v7H4a2 2 0 0 1-2-2v-3a2 2 0 0 1 1-2Zm18 0h-3v7h2a2 2 0 0 0 2-2v-3a2 2 0 0 0-1-2ZM19 19c-1 2-3 3-7 3"/></>,
  home: <><path d="m3 10 9-7 9 7v11h-7v-7h-4v7H3z"/></>,
  building: <><path d="M4 21V5l10-3v19M14 8h6v13M2 21h20M8 7v2m3-3v2m-3 3v2m3-3v2m-3 3v2m3-3v2m6-4v2m0 2v2"/></>,
  eye: <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></>,
  target: <><circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4"/><path d="m11 13 9-9m-1-2v4h4"/></>,
  shield: <><path d="m12 2 9 4v6c0 5-4 8-9 10-5-2-9-5-9-10V6zM8 12l3 3 5-6"/></>,
  pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  file: <><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v6h5M9 13h7m-7 4h7"/></>,
  leaf: <><path d="M20 4C9 4 4 8 5 15c1 6 12 6 15-11Z"/><path d="M3 21 15 9"/></>,
  menu: <><path d="M3 6h18M3 12h18M3 18h18"/></>,
  close: <><path d="m5 5 14 14M19 5 5 19"/></>,
  clipboard: <><path d="M9 5H5v16h14V5h-4M9 3h6v4H9zM8 11h8m-8 4h8"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15 15 6 6"/></>,
  package: <><path d="m12 3 9 5v9l-9 5-9-5V8zM3 8l9 5 9-5m-9 5v9M7.5 5.5l9 5"/></>,
  truck: <><path d="M2 5h12v12H2zM14 9h4l4 5v3h-8"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></>,
  drop: <><path d="M12 2c-2 4-8 9-8 14a8 8 0 0 0 16 0c0-5-6-10-8-14Z"/></>,
  layers: <><path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5"/></>,
  flask: <><path d="M9 3h6m-5 0v7L4 20h16l-6-10V3M7 15h10"/></>,
  globe: <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-6 5-6 13 0 18 6-5 6-13 0-18Z"/></>,
  users: <><circle cx="9" cy="8" r="4"/><path d="M2 21v-2a7 7 0 0 1 14 0v2M16 4a4 4 0 0 1 0 8m2 3a6 6 0 0 1 4 6"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></>,
};

export type IconName = keyof typeof paths;

export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
