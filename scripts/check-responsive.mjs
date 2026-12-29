import { spawn } from "node:child_process";
import { mkdir, mkdtemp, writeFile, readdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import os from "node:os";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";

const browser = process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const profile = await mkdtemp(path.join(os.tmpdir(), "afro-browser-"));
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--port", "4321"], { stdio: "ignore" });
const chrome = spawn(browser, ["--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check", "--remote-debugging-port=9223", `--user-data-dir=${profile}`, "about:blank"], { stdio: ["ignore", "ignore", "inherit"] });
let socket;

async function waitFor(url) {
  for (let i = 0; i < 100; i++) {
    try { const response = await fetch(url); if (response.ok) return response; } catch {}
    await delay(300);
  }
  throw new Error(`Timed out connecting to ${url}`);
}

try {
  await waitFor("http://127.0.0.1:4321");
  const targets = await (await waitFor("http://127.0.0.1:9223/json/list")).json();
  socket = new WebSocket(targets.find((target) => target.type === "page").webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { socket.onopen = resolve; socket.onerror = reject; });
  let id = 0;
  const pending = new Map();
  const browserErrors = [];
  socket.onmessage = ({ data }) => {
    const message = JSON.parse(data);
    if (message.method === "Runtime.exceptionThrown") browserErrors.push(message.params.exceptionDetails.text);
    if (message.method === "Log.entryAdded" && message.params.entry.level === "error") browserErrors.push(message.params.entry.text);
    const task = pending.get(message.id);
    if (task) {
      pending.delete(message.id);
      if (message.error) task.reject(message.error);
      else task.resolve(message.result);
    }
  };
  function command(method, params = {}) {
    return new Promise((resolve, reject) => {
      const requestId = ++id;
      pending.set(requestId, { resolve, reject });
      socket.send(JSON.stringify({ id: requestId, method, params }));
    });
  }
  async function evaluate(expression) {
    const result = await command("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
    return result.result.value;
  }
  await command("Page.enable");
  await command("Runtime.enable");
  await command("Log.enable");
  if (process.argv.includes("--shared")) {
    const routes = ["/", "/about", "/services", "/sourcing", "/quality-assurance", "/export-logistics", "/commodities"];
    const shots = path.resolve("artifacts/shared-layout");
    await mkdir(shots, { recursive: true });
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      let baseline;
      await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
      for (const route of routes) {
        await command("Page.navigate", { url: `http://127.0.0.1:4321${route}?shared=1` });
        for (let i = 0; i < 100; i++) {
          if (await evaluate(`location.pathname === ${JSON.stringify(route)} && location.search === '?shared=1' && document.readyState === 'complete' && !!document.querySelector('header .brand')`)) break;
          await delay(200);
        }
        await delay(250);
        const result = await evaluate(`(async () => {
          const header = document.querySelector('header'), footer = document.querySelector('footer');
          const style = el => { const s = getComputedStyle(el); return [s.backgroundColor, s.color, s.fontFamily, s.fontSize, s.padding, s.gap, s.display]; };
          const size = el => { const r = el.getBoundingClientRect(); return [Math.round(r.width), Math.round(r.height)]; };
          const signature = [style(header), size(header), style(header.querySelector('.brand')), size(header.querySelector('.brand')),
            style(header.querySelector('.brand-mark')), size(header.querySelector('.brand-mark')), style(footer), size(footer)];
          const toggle = header.querySelector('.menu-toggle');
          let mobile = true;
          if (getComputedStyle(toggle).display !== 'none') {
            toggle.click(); await new Promise(r => setTimeout(r, 80));
            mobile = toggle.getAttribute('aria-expanded') === 'true' && !header.querySelector('.mobile-nav').hidden;
            toggle.click(); await new Promise(r => setTimeout(r, 80));
            mobile = mobile && toggle.getAttribute('aria-expanded') === 'false';
          }
          const current = [...header.querySelectorAll('.desktop-nav [aria-current=page]')].map(el => el.textContent);
          return { signature, mobile, headers: document.querySelectorAll('header').length, footers: document.querySelectorAll('footer').length,
            viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth, current };
        })()`);
        const signature = JSON.stringify(result.signature);
        baseline ??= signature;
        const active = result.current.length === 1;
        const passed = signature === baseline && result.mobile && result.headers === 1 && result.footers === 1 && result.document <= result.viewport && active;
        console.log("Shared", width, route, { passed, mobile: result.mobile, current: result.current, overflow: result.document - result.viewport, same: signature === baseline });
        if (!passed) process.exitCode = 1;
        if (width === 1440 || width === 390) {
          const name = route === "/" ? "home" : route.slice(1);
          await evaluate(`(async () => {
            await document.fonts.ready;
            await Promise.all([...document.images].map(async img => {
              img.loading = 'eager';
              try { await img.decode(); } catch {}
            }));
            window.scrollTo({ top: 0, behavior: 'instant' });
          })()`);
          await delay(500);
          for (const selector of ["header", "footer"]) {
            const clip = await evaluate(`(() => { const r = document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect(); return {x:0,y:r.top+scrollY,width:document.documentElement.clientWidth,height:r.height,scale:1}; })()`);
            const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip });
            await writeFile(path.join(shots, `${name}-${width}-${selector}.png`), Buffer.from(shot.data, "base64"));
          }
        }
      }
    }
    console.log("Browser errors", browserErrors);
    if (browserErrors.length) process.exitCode = 1;
  } else if (process.argv.includes("--catalogue")) {
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
      await command("Page.navigate", { url: `http://127.0.0.1:4321/commodities?width=${width}` });
      for (let i = 0; i < 100; i++) {
        if (await evaluate(`location.search === '?width=${width}' && document.readyState === 'complete' && !!document.querySelector('.catalogue-page')`)) break;
        await delay(200);
      }
      await delay(1000);
      const result = await evaluate(`(async () => {
        const loaded = await Promise.all([...document.querySelectorAll('.catalogue-page img')].map(async img => {
          img.loading = 'eager'; try { await img.decode(); return img.naturalWidth > 0; } catch { return false; }
        }));
        return { viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth,
          loaded: loaded.every(Boolean), cards: document.querySelectorAll('.catalogue-card').length,
          filters: document.querySelectorAll('.catalogue-filters button').length };
      })()`);
      console.log("Catalogue", width, result);
      if (result.document > result.viewport || !result.loaded || result.cards !== 12 || result.filters !== 5) process.exitCode = 1;
      if (width === 1440 || width === 390) {
        const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
        await writeFile(path.join(profile, `catalogue-${width}.png`), Buffer.from(shot.data, "base64"));
        console.log("Catalogue screenshot", path.join(profile, `catalogue-${width}.png`));
      }
    }
    const categoryCounts = [];
    for (const index of [1, 2, 3, 4]) {
      await evaluate(`document.querySelectorAll('.catalogue-filters button')[${index}].click()`);
      await delay(100);
      categoryCounts.push(await evaluate("document.querySelectorAll('.catalogue-card').length"));
    }
    await evaluate("document.querySelectorAll('.catalogue-filters button')[0].click()");
    await delay(100);
    await evaluate(`(() => {
      const input = document.querySelector('#commodity-search');
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(input, 'cocoa');
      input.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await delay(100);
    await evaluate("document.querySelector('.catalogue-search').requestSubmit()");
    await delay(100);
    const searchCount = await evaluate("document.querySelectorAll('.catalogue-card').length");
    console.log("Catalogue interactions", { categoryCounts, searchCount }, "Browser errors", browserErrors);
    if (categoryCounts.some(count => count !== 3) || searchCount !== 1 || browserErrors.length) process.exitCode = 1;
  } else if (process.argv.includes("--export")) {
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
      await command("Page.navigate", { url: `http://127.0.0.1:4321/export-logistics?width=${width}` });
      for (let i = 0; i < 100; i++) {
        if (await evaluate(`location.search === '?width=${width}' && document.readyState === 'complete' && !!document.querySelector('.export-page')`)) break;
        await delay(200);
      }
      await delay(1100);
      const result = await evaluate(`(async () => {
        const loaded = await Promise.all([...document.querySelectorAll('.export-page img')].map(async img => {
          img.loading = 'eager'; try { await img.decode(); return img.naturalWidth > 0; } catch { return false; }
        }));
        return { viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth,
          loaded: loaded.every(Boolean), services: document.querySelectorAll('.export-service').length,
          steps: document.querySelectorAll('.export-process-list li').length,
          active: [...document.querySelectorAll('header [aria-current=page]')].some(el => el.textContent === 'Export & Logistics') };
      })()`);
      console.log("Export", width, result);
      if (result.document > result.viewport || !result.loaded || result.services !== 6 || result.steps !== 6 || !result.active) process.exitCode = 1;
      if (width === 1440 || width === 390) {
        const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
        await writeFile(path.join(profile, `export-${width}.png`), Buffer.from(shot.data, "base64"));
        console.log("Export screenshot", path.join(profile, `export-${width}.png`));
      }
    }
    const pending = await evaluate(`(() => [...document.querySelectorAll('.export-actions > button')].map(button => {
      button.click(); const dialog = document.querySelector('dialog[open]');
      const ready = !!dialog && /being set up|being verified/.test(dialog.textContent); dialog?.querySelector('button').click(); return ready;
    }))()`);
    console.log("Export pending actions", pending);
    if (pending.length !== 2 || !pending.every(Boolean)) process.exitCode = 1;
    console.log("Browser errors", browserErrors);
    if (browserErrors.length) process.exitCode = 1;
  } else if (process.argv.includes("--quality")) {
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
      await command("Page.navigate", { url: `http://127.0.0.1:4321/quality-assurance?width=${width}` });
      for (let i = 0; i < 100; i++) {
        if (await evaluate(`location.search === '?width=${width}' && document.readyState === 'complete' && !!document.querySelector('.quality-page')`)) break;
        await delay(200);
      }
      await delay(1100);
      const result = await evaluate(`(async () => {
        const images = [...document.querySelectorAll('.quality-page img')];
        const loaded = await Promise.all(images.map(async img => {
          img.loading = 'eager';
          try { await img.decode(); return img.naturalWidth > 0; } catch { return false; }
        }));
        const overflow = [...document.querySelectorAll('header *, .quality-page *, footer *')].filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 1 && (r.right > innerWidth + 1 || r.left < -1);
        }).map(el => el.tagName + '.' + el.className).slice(0, 5);
        return { viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth,
          loaded: loaded.every(Boolean), parameters: document.querySelectorAll('.quality-parameter-list li').length,
          panels: document.querySelectorAll('.quality-panel').length, steps: document.querySelectorAll('.quality-process-list li').length,
          active: document.querySelector('.desktop-nav [aria-current=page]')?.textContent, overflow };
      })()`);
      console.log("Quality", width, result);
      if (result.document > result.viewport || !result.loaded || result.parameters !== 5 || result.panels !== 6 || result.steps !== 6 || result.active !== "Quality Assurance" || result.overflow.length) process.exitCode = 1;
      if (width === 1440 || width === 390) {
        const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
        await writeFile(path.join(profile, `quality-${width}.png`), Buffer.from(shot.data, "base64"));
        console.log("Quality screenshot", path.join(profile, `quality-${width}.png`));
      }
    }
    const actions = await evaluate(`(() => {
      const buttons = [...document.querySelectorAll('.quality-actions > button')];
      return buttons.map(button => { button.click(); const dialog = document.querySelector('dialog[open]');
        const pending = !!dialog?.textContent.includes('being set up') || !!dialog?.textContent.includes('being prepared');
        dialog?.querySelector('button').click(); return pending; });
    })()`);
    console.log("Quality pending actions", actions);
    if (actions.length !== 2 || !actions.every(Boolean)) process.exitCode = 1;
    console.log("Browser errors", browserErrors);
    if (browserErrors.length) process.exitCode = 1;
  } else if (process.argv.includes("--sourcing")) {
    for (const width of [1440, 1280, 1024, 768, 390, 360]) {
      await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
      await command("Page.navigate", { url: `http://127.0.0.1:4321/sourcing?width=${width}` });
      for (let i = 0; i < 100; i++) {
        if (await evaluate(`location.search === '?width=${width}' && document.readyState === 'complete' && !!document.querySelector('.sourcing-page')`)) break;
        await delay(200);
      }
      // Measure after the hero entrance animation finishes.
      await delay(1100);
      const result = await evaluate(`(async () => {
        const images = [...document.querySelectorAll('.sourcing-page img')];
        const loaded = await Promise.all(images.map(async img => {
          img.loading = 'eager';
          try { await img.decode(); return img.naturalWidth > 0; } catch { return false; }
        }));
        const overflow = [...document.querySelectorAll('header *, .sourcing-page *, footer *')].filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 1 && (r.right > innerWidth + 1 || r.left < -1);
        }).map(el => el.tagName + '.' + el.className).slice(0, 5);
        return { viewport: document.documentElement.clientWidth, document: document.documentElement.scrollWidth,
          loaded: loaded.every(Boolean), steps: document.querySelectorAll('.sourcing-process-list li').length,
          panels: document.querySelectorAll('.sourcing-panel').length, overflow,
          active: [...document.querySelectorAll('header [aria-current=page]')].map(el => el.textContent) };
      })()`);
      console.log("Sourcing", width, result);
      if (result.document > result.viewport || !result.loaded || result.steps !== 5 || result.panels !== 3 || result.overflow.length || !result.active.includes("Commodity Sourcing")) process.exitCode = 1;
      if (width === 1440 || width === 390) {
        await delay(1000);
        const shot = await command("Page.captureScreenshot", { format: "png" });
        await writeFile(path.join(profile, `sourcing-${width}.png`), Buffer.from(shot.data, "base64"));
        console.log("Sourcing screenshot", path.join(profile, `sourcing-${width}.png`));
      }
    }
    await evaluate("document.querySelector('.sourcing-cta').scrollIntoView({ behavior: 'instant', block: 'center' })");
    await delay(1000);
    const sourcingMotion = await evaluate(`(() => {
      const reveal = document.querySelector('.sourcing-cta-reveal');
      const button = document.querySelector('.sourcing-actions button');
      button.click();
      const dialog = document.querySelector('dialog[open]');
      const pending = !!dialog?.textContent.includes('being set up');
      dialog?.querySelector('button').click();
      return { visible: getComputedStyle(reveal).opacity === '1', pending,
        registrationHidden: !document.querySelector('.sourcing-page').textContent.includes('1084378') &&
          !document.querySelector('header').textContent.includes('1084378') && !document.querySelector('footer').textContent.includes('1084378') };
    })()`);
    console.log("Sourcing motion and enquiry", sourcingMotion);
    if (!sourcingMotion.visible || !sourcingMotion.pending || !sourcingMotion.registrationHidden) process.exitCode = 1;
    await command("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
    await command("Page.navigate", { url: "http://127.0.0.1:4321/sourcing?reduced=1" });
    for (let i = 0; i < 100; i++) {
      if (await evaluate("location.search === '?reduced=1' && document.readyState === 'complete' && !!document.querySelector('.sourcing-page')")) break;
      await delay(100);
    }
    const reduced = await evaluate(`({ visible: [...document.querySelectorAll('.sourcing-page .scroll-reveal')].every(el => getComputedStyle(el).opacity === '1'), hero: getComputedStyle(document.querySelector('.sourcing-hero h1')).animationName })`);
    console.log("Sourcing reduced motion", reduced);
    if (!reduced.visible || reduced.hero !== "none") process.exitCode = 1;
    console.log("Browser errors", browserErrors);
    if (browserErrors.length) process.exitCode = 1;
  } else {
  await command("Page.addScriptToEvaluateOnNewDocument", { source: `
    window.__layoutShifts = [];
    if ('PerformanceObserver' in window) {
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__layoutShifts.push(entry.value);
      }).observe({ type: 'layout-shift', buffered: true });
    }
  ` });
  await command("Page.navigate", { url: "http://127.0.0.1:4321" });
  for (let i = 0; i < 100; i++) {
    if (await evaluate("document.readyState === 'complete' && !!document.querySelector('h1')")) break;
    await delay(200);
  }
  const homeHeader = await evaluate("document.querySelector('header').textContent");
  if (/1084378|Bold Gab Ayomikun|BGAI Building|Trading Division/.test(homeHeader)) process.exitCode = 1;
  for (const width of [1440, 1280, 1024, 768, 390, 360]) {
    await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await delay(300);
    const result = await evaluate(`(() => ({
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      heading: document.querySelector('h1')?.textContent,
      menuVisible: getComputedStyle(document.querySelector('.menu-toggle')).display !== 'none',
      brokenAnchors: [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(id => id && !document.getElementById(id)),
      overflowing: [...document.querySelectorAll('main *, header *, footer *')].filter(e => {
        const r = e.getBoundingClientRect();
        return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);
      }).map(e => e.tagName + '.' + e.className).slice(0, 8)
    }))()`);
    console.log(width, JSON.stringify(result));
    if (result.document > width || result.overflowing.length || result.brokenAnchors.length || !result.heading) process.exitCode = 1;
    const cards = await evaluate(`(async () => {
      const elements = [...document.querySelectorAll('.commodity-card')];
      const images = elements.map(card => card.querySelector('img'));
      const loaded = await Promise.all(images.map(async img => {
        if (!img) return false;
        img.loading = 'eager';
        try { await img.decode(); return img.naturalWidth > 0; } catch { return false; }
      }));
      return {
        names: elements.map(card => card.querySelector('h3')?.textContent),
        loaded,
        columns: getComputedStyle(document.querySelector('.commodities-grid')).gridTemplateColumns.split(' ').length,
        availability: elements.every(card => card.textContent.includes('Available for sourcing upon request.')),
        categories: elements.every(card => !!card.querySelector('.commodity-category')?.textContent),
        details: elements.every(card => {
          const detail = card.querySelector('details');
          detail.open = true;
          const visible = !!detail.querySelector('.card-detail-content')?.getBoundingClientRect().height;
          detail.open = false;
          return visible;
        }),
        catalogue: !!document.querySelector('.catalogue-notice summary')
      };
    })()`);
    const expectedNames = ["Sesame Seeds", "Dried Hibiscus", "Raw Cashew Nuts", "Dried Ginger", "Soybeans", "Cocoa Beans"];
    const expectedColumns = width >= 1024 ? 3 : width >= 380 ? 2 : 1;
    console.log("Commodity cards", width, cards);
    if (JSON.stringify(cards.names) !== JSON.stringify(expectedNames) || cards.loaded.some(value => !value) ||
      cards.columns !== expectedColumns || !cards.availability || !cards.categories || !cards.details || !cards.catalogue) process.exitCode = 1;
    if (width === 390) {
      await evaluate("document.querySelector('.menu-toggle').click()");
      await delay(150);
      const expanded = await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')");
      await evaluate("document.querySelector('.mobile-nav a').click()");
      await delay(150);
      await evaluate("document.querySelector('.hero button').click()");
      const dialogOpen = await evaluate("!!document.querySelector('dialog[open]')");
      await evaluate("document.querySelector('dialog[open] button').click()");
      const interaction = { expanded, dialogOpen };
      console.log("Mobile interactions", interaction);
      if (interaction.expanded !== "true" || !interaction.dialogOpen) process.exitCode = 1;
    }
    if (width === 1440 || width === 390) {
      await evaluate("window.scrollTo({ top: 0, behavior: 'instant' })");
      await delay(200);
      const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      await writeFile(path.join(profile, `homepage-${width}.png`), Buffer.from(shot.data, "base64"));
      console.log("Screenshot", path.join(profile, `homepage-${width}.png`));
      await evaluate("document.querySelector('#commodities').scrollIntoView({ behavior: 'instant' })");
      await delay(200);
      const section = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      await writeFile(path.join(profile, `commodities-${width}.png`), Buffer.from(section.data, "base64"));
      console.log("Commodity screenshot", path.join(profile, `commodities-${width}.png`));
    }
  }
  await command("Page.navigate", { url: "http://127.0.0.1:4321/about" });
  for (let i = 0; i < 100; i++) {
    if (await evaluate("location.pathname === '/about' && document.readyState === 'complete' && !!document.querySelector('.about-page')")) break;
    await delay(200);
  }
  for (const width of [1440, 1280, 1024, 768, 390, 360]) {
    await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await delay(300);
    const about = await evaluate(`(async () => {
      const images = [...document.querySelectorAll('.about-page img')].filter(img => getComputedStyle(img).display !== 'none' && img.getBoundingClientRect().width);
      const loaded = await Promise.all(images.map(async img => {
        img.loading = 'eager';
        try { await img.decode(); return img.naturalWidth > 0; } catch { return false; }
      }));
      return {
        width: document.documentElement.clientWidth, document: document.documentElement.scrollWidth,
        title: document.title, heading: document.querySelector('h1')?.textContent,
        identity: document.querySelector('#corporate-identity')?.textContent.includes('1084378'),
        panels: document.querySelectorAll('.focus-card').length, images: loaded.every(Boolean),
        uniqueImages: new Set(images.map(img => new URL(img.currentSrc || img.src).searchParams.get('url') || new URL(img.currentSrc || img.src).pathname)).size === 8 &&
          images.every(img => (new URL(img.currentSrc || img.src).searchParams.get('url') || new URL(img.currentSrc || img.src).pathname).startsWith('/images/about/')) &&
          getComputedStyle(document.querySelector('.about-cta-content')).backgroundImage.includes('/images/about/about-cta.webp'),
        disclosures: (() => {
          const main = document.querySelector('.about-page').cloneNode(true);
          main.querySelector('#corporate-identity').remove();
          return !main.textContent.includes('1084378') &&
            !document.querySelector('header').textContent.includes('1084378') &&
            !document.querySelector('footer').textContent.includes('1084378') &&
            !/Bold Gab Ayomikun|BGAI Building|Trading Division/.test(document.querySelector('header').textContent);
        })(),
        overflow: [...document.querySelectorAll('.about-page *')].filter(el => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);
        }).map(el => el.className).slice(0, 5)
      };
    })()`);
    console.log("About", width, about);
    if (width === 390) {
      await evaluate("document.querySelector('.menu-toggle').click()");
      const expanded = await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')");
      if (expanded !== "true") process.exitCode = 1;
      await evaluate("document.querySelector('.menu-toggle').click()");
    }
    if (width === 1440) {
      const shift = await evaluate("window.__layoutShifts.reduce((sum, value) => sum + value, 0)");
      console.log("About layout shift", shift);
      if (shift > 0.1) process.exitCode = 1;
    }
    if (about.document > width || about.overflow.length || !about.identity || !about.images || !about.uniqueImages || !about.disclosures ||
      about.panels !== 6 || !about.title.includes("About Us")) process.exitCode = 1;
    if (width === 1440 || width === 390) {
      await evaluate("window.scrollTo({ top: 0, behavior: 'instant' })");
      await delay(900);
      const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      await writeFile(path.join(profile, `about-${width}.png`), Buffer.from(shot.data, "base64"));
      console.log("About screenshot", path.join(profile, `about-${width}.png`));
    }
  }
  const imageHashes = new Map();
  for (const folder of ["home", "about", "services"]) {
    for (const name of await readdir(`public/images/${folder}`)) {
      if (!/\.(webp|png|jpe?g)$/i.test(name)) continue;
      const hash = createHash("sha256").update(await readFile(`public/images/${folder}/${name}`)).digest("hex");
      const entries = imageHashes.get(hash) ?? [];
      entries.push(`${folder}/${name}`);
      imageHashes.set(hash, entries);
    }
  }
  const serviceDuplicates = [...imageHashes.values()].filter(entries => entries.length > 1 && entries.some(name => name.startsWith("services/")));
  console.log("Services image hash duplicates", serviceDuplicates);
  if (serviceDuplicates.length) process.exitCode = 1;

  await command("Page.navigate", { url: "http://127.0.0.1:4321/services" });
  for (let i = 0; i < 100; i++) {
    if (await evaluate("location.pathname === '/services' && document.readyState === 'complete' && !!document.querySelector('.services-page')")) break;
    await delay(200);
  }
  for (const width of [1440, 1280, 1024, 768, 390, 360]) {
    await command("Emulation.setDeviceMetricsOverride", { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await command("Page.navigate", { url: `http://127.0.0.1:4321/services?width=${width}` });
    for (let i = 0; i < 100; i++) {
      if (await evaluate(`location.search === '?width=${width}' && document.readyState === 'complete' && !!document.querySelector('.services-page')`)) break;
      await delay(100);
    }
    await delay(600);
    const initialShift = await evaluate("window.__layoutShifts.reduce((sum, value) => sum + value, 0)");
    const result = await evaluate(`(async () => {
      const images = [...document.querySelectorAll('.services-page img')];
      const loaded = await Promise.all(images.map(async img => {
        img.loading = 'eager';
        try { await img.decode(); return img.naturalWidth > 0; } catch { return false; }
      }));
      const cards = [...document.querySelectorAll('.service-card')];
      const details = cards.map(card => card.querySelector('details'));
      const expanded = details.map(detail => {
        detail.open = true;
        return detail.querySelector('p').textContent.length > 0;
      });
      await new Promise(resolve => setTimeout(resolve, 350));
      const readable = details.every(detail => detail.querySelector('p').getBoundingClientRect().height > 0 &&
        detail.querySelector('summary').getAttribute('aria-expanded') === 'true');
      // Measure layout boxes without the temporary scroll reveal transforms.
      const bounds = [...document.querySelectorAll('.service-reveal')].map(el => ({
        left: el.offsetLeft, right: el.offsetLeft + el.offsetWidth,
        top: el.offsetTop, bottom: el.offsetTop + el.offsetHeight
      }));
      const overlap = bounds.some((a, i) => bounds.some((b, j) => i < j && a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom - 1 && a.bottom > b.top + 1));
      details.forEach(detail => detail.open = false);
      await new Promise(resolve => setTimeout(resolve, 350));
      const collapsed = details.every(detail => detail.querySelector('summary').getAttribute('aria-expanded') === 'false');
      const overflow = [...document.querySelectorAll('.services-page *')].filter(el => {
        const r = el.getBoundingClientRect();
        return r.width > 1 && (r.right > innerWidth + 1 || r.left < -1);
      }).map(el => el.tagName + '.' + el.className).slice(0, 5);
      return { width: document.documentElement.clientWidth, document: document.documentElement.scrollWidth,
        cards: cards.length, loaded: loaded.every(Boolean), expanded: expanded.every(Boolean), readable, collapsed, overlap, overflow,
        active: document.querySelector('.desktop-nav [aria-current=page]')?.textContent,
        disclosures: !/1084378|Bold Gab Ayomikun|BGAI Building/.test(document.querySelector('.services-page').textContent) &&
          !/1084378|Bold Gab Ayomikun|BGAI Building/.test(document.querySelector('header').textContent),
        shift: ${initialShift} };
    })()`);
    console.log("Services", width, result);
    if (result.document > width || result.cards !== 6 || !result.loaded || !result.expanded || !result.readable || !result.collapsed || result.overlap || result.overflow.length || result.active !== "Services" || !result.disclosures || result.shift > 0.1) process.exitCode = 1;
    if (width === 390) {
      await evaluate("document.querySelector('.menu-toggle').click()");
      const menu = await evaluate("document.querySelector('.menu-toggle').getAttribute('aria-expanded')");
      await evaluate("document.querySelector('.menu-toggle').click()");
      if (menu !== "true") process.exitCode = 1;
    }
    if (width === 1440 || width === 390) {
      await evaluate("window.scrollTo({ top: 0, behavior: 'instant' })");
      await delay(1000);
      const shot = await command("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
      await writeFile(path.join(profile, `services-${width}.png`), Buffer.from(shot.data, "base64"));
      console.log("Services screenshot", path.join(profile, `services-${width}.png`));
    }
  }
  for (let index = 0; index < 6; index++) {
    await evaluate(`document.querySelectorAll('.service-details summary')[${index}].focus()`);
    await command("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
    await command("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
    await delay(300);
    const opened = await evaluate(`document.querySelectorAll('.service-details')[${index}].open`);
    await command("Input.dispatchKeyEvent", { type: "keyDown", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13, text: "\r", unmodifiedText: "\r" });
    await command("Input.dispatchKeyEvent", { type: "keyUp", key: "Enter", code: "Enter", windowsVirtualKeyCode: 13 });
    await delay(300);
    const closed = await evaluate(`!document.querySelectorAll('.service-details')[${index}].open`);
    console.log("Services keyboard", index + 1, { opened, closed });
    if (!opened || !closed) process.exitCode = 1;
  }
  await command("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await command("Page.navigate", { url: "http://127.0.0.1:4321/?motion-test=1" });
  async function waitUntil(expression) {
    for (let i = 0; i < 100; i++) {
      if (await evaluate(expression)) return;
      await delay(100);
    }
    throw new Error(`Timed out waiting for ${expression}`);
  }
  await waitUntil("location.search === '?motion-test=1' && document.readyState === 'complete' && !!document.querySelector('.commodity-reveal')");
  await evaluate("window.scrollTo({ top: document.querySelector('.commodity-reveal').getBoundingClientRect().top + scrollY - innerHeight - 120, behavior: 'instant' })");
  await waitUntil("!!document.querySelector('.commodity-reveal[data-reveal-state=waiting]')");
  const initial = await evaluate(`(() => {
    const cards = [...document.querySelectorAll('.commodity-reveal')];
    return { waiting: cards[0].dataset.revealState === 'waiting',
      delays: cards.map(card => getComputedStyle(card).transitionDelay) };
  })()`);
  await evaluate("document.querySelector('.commodity-reveal').scrollIntoView({ behavior: 'instant', block: 'center' })");
  await delay(1400);
  await evaluate("document.querySelectorAll('.commodity-reveal')[5].scrollIntoView({ behavior: 'instant', block: 'center' })");
  await delay(1400);
  await evaluate("window.scrollTo({ top: 0, behavior: 'instant' })");
  await delay(300);
  const motion = await evaluate(`(() => ({
    visibleAfterReturn: [...document.querySelectorAll('.commodity-reveal')].every(card => card.dataset.revealState === 'visible'),
    layoutShift: window.__layoutShifts.reduce((sum, value) => sum + value, 0)
  }))()`);
  console.log("Scroll motion", { initial, motion });
  if (!initial.waiting || new Set(initial.delays).size < 6 || !motion.visibleAfterReturn || motion.layoutShift > 0.1) process.exitCode = 1;

  await command("Page.navigate", { url: "http://127.0.0.1:4321/?focus-test=1" });
  await waitUntil("location.search === '?focus-test=1' && document.readyState === 'complete' && !!document.querySelector('.commodity-reveal')");
  await evaluate("window.scrollTo({ top: document.querySelector('.commodity-reveal').getBoundingClientRect().top + scrollY - innerHeight - 120, behavior: 'instant' })");
  await waitUntil("!!document.querySelector('.commodity-reveal[data-reveal-state=waiting]')");
  const focus = await evaluate(`(() => {
    const card = document.querySelector('.commodity-reveal[data-reveal-state=waiting]');
    card.querySelector('summary').focus({ preventScroll: true });
    return { focused: card.contains(document.activeElement), state: card.dataset.revealState, opacity: getComputedStyle(card).opacity };
  })()`);
  console.log("Keyboard focus", focus);
  if (!focus.focused || focus.opacity !== "1") process.exitCode = 1;

  await command("Emulation.setDeviceMetricsOverride", { width: 390, height: 900, deviceScaleFactor: 1, mobile: true });
  await command("Emulation.setTouchEmulationEnabled", { enabled: true, maxTouchPoints: 5 });
  await command("Page.bringToFront");
  await command("Page.navigate", { url: "http://127.0.0.1:4321/?touch-test=1" });
  await waitUntil("location.search === '?touch-test=1' && document.readyState === 'complete' && !!document.querySelector('.scroll-reveal')");
  await command("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 180, y: 700 }] });
  for (let y = 660; y >= 300; y -= 40) {
    await command("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 180, y }] });
    await delay(30);
  }
  await command("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
  await delay(500);
  const touch = await evaluate("({ scrolled: window.scrollY > 0, behavior: getComputedStyle(document.documentElement).scrollBehavior, width: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth })");
  console.log("Mobile touch scroll", touch);
  if (!touch.scrolled || touch.behavior !== "smooth" || touch.width > touch.viewport) process.exitCode = 1;
  await command("Emulation.setTouchEmulationEnabled", { enabled: false });

  const failedObserver = await command("Page.addScriptToEvaluateOnNewDocument", { source: `
    window.IntersectionObserver = class {
      constructor(callback, options) { this.callback = callback; this.options = options; }
      observe(target) {
        if (this.options.rootMargin === '250px 0px') {
          queueMicrotask(() => this.callback([{ target, isIntersecting: true, intersectionRatio: 1 }]));
        }
      }
      unobserve() {} disconnect() {}
    };
  ` });
  await command("Page.navigate", { url: "http://127.0.0.1:4321/?fallback-test=1" });
  await waitUntil("location.search === '?fallback-test=1' && !!document.querySelector('.commodity-reveal[data-reveal-state=waiting]')");
  const fallback = await evaluate(`(() => {
    const card = document.querySelector('.commodity-reveal');
    for (const animation of card.getAnimations()) animation.currentTime = 20010;
    return getComputedStyle(card).opacity;
  })()`);
  console.log("Observer failure fallback opacity", fallback);
  if (fallback !== "1") process.exitCode = 1;
  await command("Page.removeScriptToEvaluateOnNewDocument", { identifier: failedObserver.identifier });

  await command("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await command("Page.navigate", { url: "http://127.0.0.1:4321/?reduced=1" });
  await waitUntil("location.search === '?reduced=1' && document.readyState === 'complete' && !!document.querySelector('.commodity-reveal')");
  const reduced = await evaluate(`(() => ({
    visible: [...document.querySelectorAll('.scroll-reveal')].every(el => getComputedStyle(el).opacity === '1'),
    scroll: getComputedStyle(document.documentElement).scrollBehavior,
    heroAnimation: getComputedStyle(document.querySelector('h1')).animationName
  }))()`);
  console.log("Reduced motion", reduced);
  if (!reduced.visible || reduced.scroll !== "auto" || reduced.heroAnimation !== "none") process.exitCode = 1;

  await command("Emulation.setScriptExecutionDisabled", { value: true });
  await command("Page.navigate", { url: "http://127.0.0.1:4321/?no-js=1" });
  await waitUntil("location.search === '?no-js=1' && document.readyState === 'complete' && !!document.querySelector('.commodity-reveal')");
  const noJs = await evaluate(`(() => ({
    cards: document.querySelectorAll('.commodity-card').length,
    visible: [...document.querySelectorAll('.scroll-reveal')].every(el => getComputedStyle(el).opacity === '1')
  }))()`);
  console.log("No JavaScript", noJs);
  if (noJs.cards !== 6 || !noJs.visible) process.exitCode = 1;
  console.log("Browser errors", browserErrors);
  if (browserErrors.length) process.exitCode = 1;
  }
} finally {
  socket?.close();
  chrome.kill();
  server.kill();
}


