// Lab Core Web Vitals for key pages on a local production build (npm run build, then npm run preview).
// Phone: 390 x 844 at 3x, 4x CPU slowdown and a slow 4G profile (1.6 Mbps down, 750 Kbps up, 150 ms latency).
// Desktop: 1440 x 900, no throttling. LCP and CLS come from the browser's own entries; INP is estimated from the slowest
// event timing while opening the menu, expanding an FAQ and opening a project photo. Real-user data comes from Search Console.
// Usage: node scripts/vitals-check.mjs [base-url] [output-file]
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");
const base = (process.argv[2] ?? "http://127.0.0.1:3100").replace(/\/$/, "");
const output = process.argv[3];
const paths = ["/", "/heating-heat-pump-installation/", "/services/", "/contact/", "/projects/", "/service-areas/", "/service-areas/san-jose/", "/service-areas/saratoga/", "/service-areas/pacifica/", "/service-areas/palo-alto/"];
const profiles = {
  phone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, cpu: 4, network: { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 } },
  desktop: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false, hasTouch: false, cpu: 1, network: null },
};

const observe = () => {
  window.__vitals = { lcp: 0, cls: 0, inp: 0, lcpElement: "" };
  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) { window.__vitals.lcp = entry.startTime; window.__vitals.lcpElement = entry.element ? `${entry.element.tagName.toLowerCase()}${entry.element.className ? `.${String(entry.element.className).split(" ")[0]}` : ""}` : ""; }
  }).observe({ type: "largest-contentful-paint", buffered: true });
  let session = 0, last = 0, first = 0;
  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) {
      if (entry.hadRecentInput) continue;
      if (entry.startTime - last > 1000 || entry.startTime - first > 5000) { session = 0; first = entry.startTime; }
      session += entry.value; last = entry.startTime;
      window.__vitals.cls = Math.max(window.__vitals.cls, session);
    }
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) if (entry.interactionId) window.__vitals.inp = Math.max(window.__vitals.inp, entry.duration);
  }).observe({ type: "event", buffered: true, durationThreshold: 16 });
};

const browser = await chromium.launch({ channel: "msedge" });
const results = [];
for (const [name, profile] of Object.entries(profiles)) {
  for (const path of paths) {
    const context = await browser.newContext({ viewport: profile.viewport, deviceScaleFactor: profile.deviceScaleFactor, isMobile: profile.isMobile, hasTouch: profile.hasTouch });
    await context.addInitScript(() => localStorage.setItem("cozy-house:privacy-v1", "00"));
    await context.addInitScript(observe);
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send("Network.enable");
    await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
    if (profile.network) await cdp.send("Network.emulateNetworkConditions", profile.network);
    await cdp.send("Emulation.setCPUThrottlingRate", { rate: profile.cpu });
    const start = Date.now();
    await page.goto(base + path, { waitUntil: "load", timeout: 120000 });
    const loadMs = Date.now() - start;
    await page.waitForTimeout(1500);
    // Scroll through the page so late layout shifts (lazy images, fonts) are counted.
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < height; y += profile.viewport.height) { await page.mouse.wheel(0, profile.viewport.height); await page.waitForTimeout(250); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    // Interactions: the menu (phone) or the services menu (desktop), an FAQ answer, a project photo.
    const tap = async locator => { if (await locator.count()) { await locator.first().scrollIntoViewIfNeeded(); await locator.first().click({ timeout: 5000 }).catch(() => {}); await page.waitForTimeout(400); await page.keyboard.press("Escape"); await page.waitForTimeout(200); } };
    await tap(page.locator(name === "phone" ? "button:has-text('Menu')" : "header button:has-text('Services')"));
    await tap(page.locator(".faq-list summary"));
    await tap(page.locator(".project-card-open"));
    const vitals = await page.evaluate(() => window.__vitals);
    const bytes = await page.evaluate(() => performance.getEntriesByType("resource").reduce((sum, entry) => sum + entry.transferSize, 0) + (performance.getEntriesByType("navigation")[0]?.transferSize ?? 0));
    results.push({ profile: name, path, lcp: Math.round(vitals.lcp), lcpElement: vitals.lcpElement, cls: Number(vitals.cls.toFixed(3)), inp: Math.round(vitals.inp), loadMs, kb: Math.round(bytes / 1024) });
    console.log(`${name.padEnd(7)} ${path.padEnd(36)} LCP ${String(Math.round(vitals.lcp)).padStart(5)} ms (${vitals.lcpElement})  CLS ${vitals.cls.toFixed(3)}  INP~ ${Math.round(vitals.inp)} ms  ${Math.round(bytes / 1024)} KB`);
    await context.close();
  }
}
await browser.close();
if (output) writeFileSync(output, JSON.stringify(results, null, 2) + "\n");
const over = results.filter(item => item.lcp > 2500 || item.cls > .1 || item.inp > 200);
console.log(over.length ? `${over.length} measurements over a threshold.` : "All pages within LCP 2.5 s, CLS 0.1 and INP 200 ms.");
