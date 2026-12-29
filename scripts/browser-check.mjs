import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import { request as httpRequest } from "node:http";
import { mkdir, mkdtemp, rm } from "node:fs/promises";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const target = new URL(process.env.TEST_BASE_URL ?? "http://127.0.0.1:3199").origin;
assert(["127.0.0.1", "localhost", "[::1]"].includes(new URL(target).hostname), "Browser checks are loopback-only.");
const useFixture = !process.env.TEST_BASE_URL;
const widths = [360, 375, 390, 768, 1024, 1440];
const serviceWidths = [320, 390, 768, 1280, 1440];
const serviceRegion = "San Jose & the Bay Area";
const homeHeading = "Heating, Cooling & Electrical Services in San Jose, CA";
const airQualityPath = "/services/indoor-air-quality/";
const mitsubishiPath = "/about/mitsubishi-diamond-contractor/";
const serviceHeadings = {
  "/heating-heat-pump-installation/": "Heat Pump Installation",
  "/services/mini-splits/": "Ductless Mini Split Installation",
  "/furnace-replacement/": "Furnace Installation & Replacement",
  "/services/furnace-repair/": "Furnace Repair & Diagnostics",
  "/air-conditioner-installations/": "AC Installation & Replacement",
  "/services/ac-repair/": "AC Repair & Diagnostics",
  "/duotwork-repair/": "Air Duct Repair & Replacement",
  "/water-heater/": "Heat Pump Water Heater Installation",
  "/services/electrical-panels/": "Electrical Panel Upgrades & Replacement",
  [airQualityPath]: "Indoor Air Quality & Ventilation",
};
const servicePaths = Object.keys(serviceHeadings);
const repairServices = new Set(["/services/furnace-repair/", "/services/ac-repair/"]);
const warrantyServices = new Set(["/heating-heat-pump-installation/", "/services/mini-splits/", "/furnace-replacement/", "/air-conditioner-installations/"]);
const rebatesLink = { label: "Explore Rebates & Financing", href: "/financing-rebates/" };
const servicePromotions = {
  "/heating-heat-pump-installation/": rebatesLink,
  "/services/mini-splits/": rebatesLink,
  "/furnace-replacement/": rebatesLink,
  "/air-conditioner-installations/": rebatesLink,
  "/water-heater/": { label: "Check Available Programs by ZIP Code", href: "/financing-rebates/#zip-lookup" },
  "/services/electrical-panels/": rebatesLink,
};
const faqCounts = { "/services/furnace-repair/": 7, "/duotwork-repair/": 7 };
// Service pages with real completed projects: the gallery shows only that service's projects.
const serviceGalleries = {
  "/heating-heat-pump-installation/": "Heat Pump Installation",
  "/services/mini-splits/": "Ductless Mini Split Installation",
  "/furnace-replacement/": "Furnace Installation & Replacement",
  "/air-conditioner-installations/": "AC Installation & Replacement",
  "/water-heater/": "Heat Pump Water Heater Installation",
  "/services/furnace-repair/": "Furnace Repair",
  "/duotwork-repair/": "Ductwork",
  "/services/electrical-panels/": "Electrical Panel Upgrades",
  "/services/indoor-air-quality/": "Indoor Air Quality",
};
const samples = ["/", "/services/", ...servicePaths, "/service-areas/", "/service-areas/portola-valley/",
  "/financing-rebates/", "/projects/", "/projects/multi-room-ductless-retrofit/", "/contact/", "/about-us/", mitsubishiPath,
  "/privacy-policy/", "/terms-and-conditions/", "/fully-insured-and-licensed/", "/repair-hvac-system/"];

const report = process.env.TEST_SCREENSHOTS;
const webhookEvents = [];
const token = "test-token-used-only-by-local-fixture";
const fakeTagHosts = ["www.googletagmanager.com", "connect.facebook.net"];
let fixture;
let tempDir;
let child;
let browser;

async function waitForSite() {
  for (let attempt = 0; attempt < 60; attempt++) {
    if ((await fetch(target).catch(() => null))?.ok) return;
    if (child?.exitCode != null) break;
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  throw new Error("Local Next.js preview unavailable. Run npm run build first.");
}

async function startFixture() {
  tempDir = await mkdtemp(join(tmpdir(), "cozy-house-browser-"));
  const database = join(tempDir, "consent.sqlite");
  fixture = createServer(async (request, response) => {
    let raw = "";
    for await (const chunk of request) raw += chunk;
    const body = JSON.parse(raw);
    const accepted = request.headers.authorization === `Bearer ${token}` && request.method === "POST" && body.inquiry.email !== "failure@example.test";
    webhookEvents.push({ body, accepted, key: request.headers["idempotency-key"] });
    response.writeHead(accepted ? 202 : 503).end();
  });
  fixture.listen(0, "127.0.0.1");
  await once(fixture, "listening");
  const port = fixture.address().port;
  child = spawn(process.execPath, [require.resolve("next/dist/bin/next"), "start", "--hostname", "127.0.0.1", "--port", "3199"], {
    env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1",
      COZY_SITE_ORIGIN: target,
      COZY_CLIENT_IP_HEADER: "x-cozy-test-ip",
      COZY_INQUIRY_DB: database, COZY_INQUIRY_HMAC_KEY: "11".repeat(32), COZY_INQUIRY_RETENTION_DAYS: "90",
      COZY_RESEND_API_KEY: "", COZY_RESEND_FROM: "",
      COZY_INQUIRY_WEBHOOK_URL: `http://127.0.0.1:${port}/inquiry`, COZY_INQUIRY_WEBHOOK_TOKEN: token,
      COZY_GA_ID: "G-TEST12345", COZY_ADS_CONVERSION: "AW-123456789/TestConversion", COZY_META_PIXEL: "123456789012345",
    }, stdio: "inherit", windowsHide: true,
  });
  return database;
}

async function stubTracking(context, seen = []) {
  await context.route(url => fakeTagHosts.includes(url.hostname), route => {
    seen.push(route.request().url());
    return route.fulfill({ status: 200, contentType: "application/javascript", body: "/* test-only vendor script */" });
  });
}

function watchErrors(page) {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => {
    if (message.type() === "error" && /hydrat|Minified React error/i.test(message.text())) errors.push(message.text());
  });
  return errors;
}

async function responsive(page, paths) {
  for (const width of widths) {
    await page.setViewportSize({ width, height: width < 700 ? 812 : 925 });
    for (const path of paths) {
      const response = await page.goto(target + path, { waitUntil: "load" });
      assert(response.ok(), `Failed to load ${path}`);
      assert.equal(await page.locator("main h1").count(), 1, path);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `Horizontal overflow at ${width}px on ${path}`);
      if (servicePaths.includes(path)) {
        const nearYou = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Service near you", exact: true }) });
        const overview = nearYou.getByRole("link", { name: "View All Service Areas", exact: true });
        // The directory link, then the six hub areas plus every area whose page recommends this service.
        const [directory, ...areaLinks] = await nearYou.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")));
        assert.equal(directory, "/service-areas/", path);
        for (const hub of ["palo-alto", "san-jose", "santa-clara", "sunnyvale", "redwood-city", "san-mateo"]) assert(areaLinks.includes(`/service-areas/${hub}/`), `${path} links to ${hub}`);
        assert(areaLinks.every(href => /^\/service-areas\/[a-z-]+\/$/.test(href)) && new Set(areaLinks).size === areaLinks.length, path);
        if (path === "/heating-heat-pump-installation/") assert(areaLinks.length >= 30, `${path} lists the areas that recommend heat pumps`);
        assert(await overview.evaluate(link => {
          const linkBounds = link.getBoundingClientRect();
          const headingBounds = link.previousElementSibling.getBoundingClientRect();
          return linkBounds.top - headingBounds.bottom >= 12 && Math.abs(linkBounds.left - headingBounds.left) < 1;
        }), `Service areas link spacing or alignment at ${width}px on ${path}`);
      }
      const missing = await page.locator("main img").evaluateAll(images => images.filter(image => image.complete && image.naturalWidth === 0).map(image => image.currentSrc || image.src));
      assert.deepEqual(missing, [], `Broken images on ${path}`);
      if (report && ["/", "/services/", "/contact/", "/service-areas/portola-valley/", "/services/electrical-panels/"].includes(path)) {
        const name = path === "/" ? "home" : path.replace(/^\/|\/$/g, "").replaceAll("/", "-");
        await page.screenshot({ path: `${report}/${width}-${name}.png`, caret: "initial" });
      }
    }
  }
  console.log(`Responsive layout, headings and images passed on ${paths.length} pages at ${widths.join(", ")}px.`);
}

async function serviceActions(page, bookingHref) {
  const viewport = page.viewportSize();
  for (const path of servicePaths) {
    await page.goto(target + path);
    const heading = page.getByRole("heading", { level: 1, name: `${serviceHeadings[path]} in ${serviceRegion}`, exact: true });
    await heading.waitFor();
    const faqs = page.locator(".faq-list details");
    assert.equal(await faqs.count(), faqCounts[path] ?? 8, `${path} FAQ count`);
    for (const faq of await faqs.all()) {
      const question = faq.locator("summary");
      await question.press("Enter");
      assert(await faq.locator("p").isVisible(), `${path} keyboard opens the FAQ`);
      await question.press("Space");
      assert(!(await faq.locator("p").isVisible()), `${path} keyboard closes the FAQ`);
    }
    const warranty = page.getByRole("link", { name: "Ask About Warranty Options", exact: true });
    assert.equal(await warranty.count(), Number(warrantyServices.has(path)), `${path} warranty eligibility`);
    if (warrantyServices.has(path)) assert.equal(await warranty.getAttribute("href"), "/contact/");
    const promotion = servicePromotions[path];
    if (promotion) assert.equal(await page.getByRole("link", { name: promotion.label, exact: true }).getAttribute("href"), promotion.href);
    assert.equal(await page.locator(".service-callout").count(), Number(Boolean(promotion)) + Number(warrantyServices.has(path)), `${path} callouts`);
    const galleryService = serviceGalleries[path];
    const projectCards = page.locator(".projects-grid .project-card");
    if (galleryService) {
      assert((await projectCards.count()) >= 1, `${path} project gallery`);
      // Same cards as the homepage, in full rows of three: this service first; a service with fewer photos fills the last row from others.
      const labels = await projectCards.locator(".project-service-link").allTextContents();
      assert.equal(labels[0], galleryService, `${path} gallery starts with its own projects`);
      assert.equal((await projectCards.count()) % 3, 0, `${path} gallery fills whole rows`);
      assert.equal(await page.locator(".project-feature, .project-tile").count(), 0, `${path} uses the homepage project cards`);
      await lightbox(page, projectCards.first().locator(".project-card-open"));
    } else {
      assert.equal(await projectCards.count(), 0, `${path} has no project photos, so no gallery`);
    }
    const repairService = repairServices.has(path);
    // Repair pages open the contact form with their repair service chosen; online booking is for installation estimates.
    const href = repairService ? `/contact/?service=${path.includes("furnace") ? "furnace-repair" : "ac-repair"}` : bookingHref;
    if (repairService) {
      assert.match(await page.locator(".contact-band").textContent(), /\$75 diagnostic visit, credited toward the repair/, `${path} diagnostic fee`);
    }
    for (const [section, label] of [[".page-hero", repairService ? "Contact Us" : "Book for a Free Estimate"], [".contact-band", repairService ? "Contact Us" : "Book Online"]]) {
      const actions = page.locator(`${section} .action-row`);
      const primary = actions.getByRole("link", { name: label, exact: true });
      assert.equal(await primary.getAttribute("href"), href, `${path} ${section} primary destination`);
      assert.equal(await actions.locator("a + a").getAttribute("href"), "tel:+14088884959", `${path} ${section} phone`);

      for (const width of serviceWidths) {
        await page.setViewportSize({ width, height: 925 });
        const fits = await primary.evaluate(async link => {
          await document.fonts.ready;
          const text = Array.from(link.childNodes).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
          const range = document.createRange();
          range.selectNode(text);
          const lines = range.getClientRects();
          const button = link.getBoundingClientRect();
          return lines.length === 1 && lines[0].left >= button.left && lines[0].right <= button.right && button.right <= innerWidth;
        });
        assert(fits, `${path} ${section} primary label must fit on one line at ${width}px`);
      }
    }
  }
  await page.setViewportSize(viewport);
  console.log(`Service headings, FAQs, warranty scope, rebates, booking and phone links passed. Button labels fit at ${serviceWidths.join(", ")}px.`);
}

// iPhones: Safari drops focus instead of moving it to a tapped button or link. The menu must stay open until the tap lands.
async function tapWithoutFocus(page) {
  await page.goto(target);
  await page.evaluate(() => document.addEventListener("mousedown", event => {
    event.preventDefault();
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }, true));
  const summary = page.locator(".mobile-menu > summary");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  await summary.focus();
  await summary.click();
  await summary.focus();
  for (const name of ["Services", "Rebates & Financing", "About Us"]) {
    const toggle = nav.getByRole("button", { name, exact: true });
    await toggle.click();
    assert.equal(await toggle.getAttribute("aria-expanded"), "true", `${name} opens when a tap doesn't move focus`);
  }
  await page.locator(".site-header .brand, .site-header a").first().dispatchEvent("pointerdown");
  assert(!await nav.isVisible(), "A press outside the mobile menu closes it");
  await summary.click();
  await nav.getByRole("link", { name: "Service Areas", exact: true }).click();
  await page.waitForURL("**/service-areas/");
}

async function navigation(page) {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(target);
  await page.keyboard.press("Tab");
  assert.equal(await page.locator(":focus").innerText(), "Skip to content");
  const mobileToggle = page.locator(".mobile-menu > summary");
  await mobileToggle.press("Enter");
  const nav = page.getByRole("navigation", { name: "Mobile navigation" });
  assert(await nav.isVisible());
  await nav.getByRole("link", { name: "Get a free estimate" }).focus();
  await page.keyboard.press("Tab");
  assert(!await nav.isVisible(), "Close the mobile disclosure when keyboard focus leaves it");
  await mobileToggle.press("Enter");
  await nav.getByRole("button", { name: "Services", exact: true }).press("Enter");
  await nav.getByRole("link", { name: "All Services", exact: true }).click();
  await page.waitForURL("**/services/");
  await mobileToggle.press("Enter");
  await page.keyboard.press("Escape");
  assert(!await nav.isVisible());
  await tapWithoutFocus(page);

  for (const path of ["/", "/services/"]) {
    await page.goto(target + path);
    const cards = page.locator("#services .service-card");
    assert.deepEqual(await cards.evaluateAll(links => links.map(link => new URL(link.href).pathname)), servicePaths);
    const hero = page.locator(".home-hero, .page-hero").first();
    if (path === "/") assert.equal(new URL(await hero.getByRole("link", { name: "Book Online" }).getAttribute("href")).hostname, "book.housecallpro.com");
    else assert.equal(await hero.getByRole("link", { name: "Get a Free Estimate" }).getAttribute("href"), "/contact/");
  }
  await contactModal(page);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(target + "/projects/");
  await lightbox(page, page.locator(".projects-grid .project-card-open").first(), { steps: true });
  await page.goto(target + "/services/");

  await page.locator("#services .service-card").first().click();
  await page.waitForURL("**/heating-heat-pump-installation/");
  await page.locator(".faq-list summary").first().press("Enter");
  assert(await page.locator(".faq-list details[open]").count());
  await page.getByRole("link", { name: "View All Service Areas", exact: true }).click();
  await page.waitForURL(target + "/service-areas/");

  await page.goto(target + "/projects/multi-room-ductless-retrofit/");
  await page.locator(".contact-band").getByRole("link", { name: "Get a Free Estimate" }).click();
  await page.waitForURL("**/contact/?service=mini-split");
  await page.waitForFunction(() => document.querySelector('select[name="service"]').value === "mini-split");

  await page.goto(target + "/services/furnace-repair/");
  await page.locator(".page-hero").getByRole("link", { name: "Contact Us", exact: true }).click();
  await page.waitForURL("**/contact/?service=furnace-repair");
  await page.waitForFunction(() => document.querySelector('select[name="service"]').value === "furnace-repair");
  assert.match(await page.locator(".contact-page-info").textContent(), /Every day, 8 AM–8 PM/);
  const bookingHref = await page.getByRole("link", { name: "Book online" }).getAttribute("href");
  assert.equal(new URL(bookingHref).hostname, "book.housecallpro.com");
  assert.equal(await page.locator("footer").getByRole("link", { name: "Your Privacy Choices" }).getAttribute("href"), "/privacy-policy/#privacy-choices");
  assert.equal(await page.locator("footer").getByRole("link", { name: "(408) 888-4959" }).getAttribute("href"), "tel:+14088884959");
  assert.equal(await page.locator("footer").getByRole("link", { name: "operator@cozyhouseforever.com" }).getAttribute("href"), "mailto:operator@cozyhouseforever.com");

  await page.goto(target + "/financing-rebates/");
  const zip = page.getByLabel("Service ZIP code");
  const find = page.getByRole("button", { name: "Find programs" });
  await zip.fill("951");
  await find.click();
  await page.getByText("Enter a five-digit ZIP code.").waitFor();
  await zip.fill("94303");
  await find.click();
  await page.locator(".zip-results").getByRole("link", { name: "City of Palo Alto Utilities" }).waitFor();
  await page.locator(".zip-results").getByRole("link", { name: "WestLight Energy" }).waitFor();
  await checkLinkTargets(page);
  const utility = page.locator(".zip-results").getByRole("link", { name: "City of Palo Alto Utilities" });
  const destination = await utility.getAttribute("href");
  const original = page.url();
  await page.context().route(destination, route => route.fulfill({ contentType: "text/html", body: "<title>Local provider fixture</title>" }));
  try {
    const [tab] = await Promise.all([page.waitForEvent("popup"), utility.click()]);
    await tab.waitForURL(destination);
    assert.equal(await tab.title(), "Local provider fixture");
    assert.equal(await tab.evaluate(() => window.opener === null), true);
    await tab.close();
    assert.equal(page.url(), original);
    assert.equal(await zip.inputValue(), "94303");
  } finally {
    await page.context().unroute(destination);
  }
  // One program reads in the singular; a ZIP outside California says so and hides the California-only programs;
  // a California ZIP off the service list says it isn't on the list.
  const lookupStatus = page.locator(".zip-lookup [role=status]");
  await zip.fill("95136");
  await find.click();
  await page.locator(".zip-results").getByRole("link", { name: "San José Clean Energy" }).waitFor();
  assert.equal(await lookupStatus.textContent(), "1 local utility program for 95136. Regional and statewide resources follow.");
  await zip.fill("10001");
  await find.click();
  await page.locator(".zip-location h3", { hasText: "Outside California" }).waitFor();
  assert.equal(await lookupStatus.textContent(), "10001 is outside California.");
  assert.equal(await page.locator(".zip-results .zip-resources").count(), 0);
  assert.equal(await page.locator(".zip-results").getByRole("link", { name: "See where Cozy House works" }).getAttribute("href"), "/service-areas/");
  await zip.fill("95999");
  await find.click();
  await page.getByText("This ZIP code isn’t on our service area list", { exact: false }).waitFor();
  assert.equal(await page.locator(".zip-results .zip-resources").count(), 1);

  // Customer project stories: linked from Our Work, from each relevant service page, and back to each service.
  await page.goto(target + "/projects/");
  for (const slug of ["gas-furnace-to-heat-pump", "multi-room-ductless-retrofit", "heat-pump-and-panel-work"]) {
    assert.equal(await page.locator(`main a[href="/projects/${slug}/"]`).count(), 1, `/projects/ links to ${slug}`);
  }
  await page.goto(target + "/services/electrical-panels/");
  assert.equal(await page.locator('#related a[href="/projects/heat-pump-and-panel-work/"]').count(), 1);
  await page.goto(target + "/projects/heat-pump-and-panel-work/");
  for (const href of ["/heating-heat-pump-installation/", "/services/electrical-panels/"]) assert.equal(await page.locator(`.project-facts a[href="${href}"]`).count(), 1);
  console.log("Service links, primary CTAs, contact prefill, FAQ, footer contacts, keyboard navigation, rebate lookup cases and project story links passed.");
  await serviceActions(page, bookingHref);
  await serviceInteractions(page, bookingHref);
  await airQualityChecks(page, bookingHref);
  await rebatesMenuChecks(page);
  await aboutMenuChecks(page);
  await mitsubishiChecks(page, bookingHref);
}

// Service page interactions: "On this page" bar, phone action bar, fit checklist, FAQ tools, rebate ZIP check, city search.
async function serviceInteractions(page, bookingHref) {
  const viewport = page.viewportSize();
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const path of servicePaths) {
    await page.goto(target + path);
    const nav = page.getByRole("navigation", { name: "On this page", exact: true });
    const targets = await nav.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href")));
    assert(targets.length >= 7, `${path} section links`);
    for (const hash of targets) assert.equal(await page.locator(`main ${hash}`).count(), 1, `${path} ${hash} target`);
  }

  const path = "/heating-heat-pump-installation/";
  await page.goto(target + path);
  const nav = page.getByRole("navigation", { name: "On this page", exact: true });
  await nav.getByRole("link", { name: "Process", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".section-nav a[aria-current]")?.textContent === "Process");
  assert.equal(new URL(page.url()).hash, "#process");
  assert.equal(await page.evaluate(() => document.activeElement.textContent), "How the service works");
  await page.waitForFunction(() => document.querySelector("#process h2").getBoundingClientRect().top > document.querySelector(".section-nav").getBoundingClientRect().bottom);

  // Assessment: the result depends on which situations are picked; keyboard toggles, deselect and Reset work.
  const fit = page.locator("#fit");
  const toggles = fit.locator(".fit-list button");
  const result = fit.locator(".fit-result");
  const empty = "Select the situations that apply to your home to see a personalized recommendation.";
  assert.equal(await result.locator(".fit-result-empty").textContent(), empty);
  await fit.locator('[data-fit="aging"]').click();
  assert.equal(await result.locator("h3").textContent(), "Consider a Heat Pump Replacement");
  await fit.locator('[data-fit="reduce-gas"]').press("Space");
  assert.equal(await fit.locator('[data-fit="reduce-gas"]').getAttribute("aria-pressed"), "true");
  assert.equal(await result.locator("h3").textContent(), "Plan a Heat Pump Replacement and Gas-to-Electric Conversion");
  assert.equal(await result.getByRole("link", { name: "Book for a Free Estimate", exact: true }).getAttribute("href"), bookingHref);
  assert.equal(await result.locator("a[href^='tel:']").getAttribute("href"), "tel:+14088884959");
  assert.match(await result.textContent(), /Recommendations are preliminary/);
  await fit.locator('[data-fit="aging"]').press("Enter");
  assert.equal(await result.locator("h3").textContent(), "Explore Electrification Options", "Deselecting updates the result");
  await result.getByRole("button", { name: "Reset", exact: true }).click();
  assert.equal(await result.locator(".fit-result-empty").textContent(), empty);
  assert.equal(await toggles.evaluateAll(buttons => buttons.filter(button => button.getAttribute("aria-pressed") === "true").length), 0);
  assert.equal(await page.evaluate(() => document.activeElement.dataset.fit), "aging", "Reset returns focus to the first situation");
  for (const servicePath of servicePaths) {
    await page.goto(target + servicePath);
    const buttons = page.locator("#fit .fit-list button");
    const headings = [];
    for (let index = 0; index < await buttons.count(); index++) {
      await buttons.nth(index).click();
      headings.push(await page.locator("#fit .fit-result h3").textContent());
      await buttons.nth(index).click();
    }
    assert.equal(new Set(headings).size, headings.length, `${servicePath} gives a different recommendation for each situation`);
    for (let index = 0; index < await buttons.count(); index++) await buttons.nth(index).click();
    assert(await page.locator("#fit .fit-result h3").count(), `${servicePath} all situations selected`);
  }
  await page.goto(target + path);

  const faqs = page.locator("#service-faq-list details");
  await page.getByRole("button", { name: "Expand all", exact: true }).click();
  assert(await faqs.evaluateAll(items => items.every(item => item.open)), "Expand all opens every answer");
  await page.getByRole("button", { name: "Collapse all", exact: true }).click();
  assert(await faqs.evaluateAll(items => items.every(item => !item.open)), "Collapse all closes every answer");
  const question = faqs.nth(3);
  const anchor = await question.getAttribute("id");
  await question.locator("summary").press("Enter");
  await question.getByRole("button", { name: "Copy link to this question", exact: true }).click();
  await question.getByRole("button", { name: "Link copied", exact: true }).waitFor();
  await page.goto(target + path + "#" + anchor);
  await page.waitForFunction(id => document.getElementById(id)?.open, anchor);

  const rebates = page.locator("#rebates");
  const zip = rebates.getByLabel("Service ZIP code");
  await rebates.getByRole("button", { name: "Find programs", exact: true }).click();
  assert.equal(await rebates.getByRole("alert").textContent(), "Enter a five-digit ZIP code.");
  await zip.fill("94303");
  await zip.press("Enter");
  await rebates.getByRole("link", { name: /^City of Palo Alto Utilities View official programs/ }).waitFor();
  assert.equal(await rebates.getByRole("link", { name: "Find rebates near you", exact: true }).getAttribute("href"), "/financing-rebates/#zip-lookup");
  await checkLinkTargets(page);

  const city = page.getByRole("combobox", { name: "Find your city or ZIP code", exact: true });
  await city.fill("Fresno");
  await city.press("Enter");
  await page.getByText("That city or ZIP code isn’t on our service area list. See all service areas above.").waitFor();
  await city.fill("sunn");
  await city.press("ArrowDown");
  assert.equal(await city.getAttribute("aria-expanded"), "true");
  assert.match(await page.locator("[role=option][aria-selected=true]").textContent(), /^Sunnyvale/);
  await city.press("Enter");
  await page.waitForURL(target + "/service-areas/sunnyvale/");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(target + path);
  const bar = page.locator(".action-bar");
  assert.equal(await bar.getAttribute("data-visible"), "false", "Action bar waits for the hero buttons to leave");
  await page.evaluate(() => scrollTo(0, document.querySelector("#benefits").offsetTop));
  await page.waitForFunction(() => document.querySelector(".action-bar").dataset.visible === "true");
  assert.equal(await bar.getByRole("link", { name: "Book for a Free Estimate", exact: true }).getAttribute("href"), bookingHref);
  assert.equal(await bar.getByRole("link", { name: "Call (408) 888-4959", exact: true }).getAttribute("href"), "tel:+14088884959");
  assert(await page.evaluate(() => getComputedStyle(document.body).paddingBottom !== "0px"), "Page makes room for the action bar");
  await page.locator(".mobile-menu > summary").click();
  await page.waitForFunction(() => document.querySelector(".action-bar").dataset.visible === "false");
  await page.keyboard.press("Escape");
  await page.evaluate(() => document.querySelector(".contact-band").scrollIntoView());
  await page.waitForFunction(() => document.querySelector(".action-bar").dataset.visible === "false");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.evaluate(() => scrollTo(0, document.querySelector("#benefits").offsetTop));
  assert(!(await bar.isVisible()), "No action bar on desktop");
  await page.setViewportSize(viewport);
  console.log("Service page section bar, phone action bar, assessments on every service page, FAQ tools, rebate ZIP check and city search passed.");
}

// Project photo lightbox: opens the full photo in a modal, locks page scroll, optional arrow-key stepping,
// Escape closes it and focus returns to the photo that opened it.
async function lightbox(page, opener, { steps = false } = {}) {
  const dialog = page.getByRole("dialog", { name: "Project photo viewer", exact: true });
  const caption = dialog.locator("figcaption");
  await opener.scrollIntoViewIfNeeded();
  await opener.click({ position: { x: 24, y: 24 } }); // the photo area, away from the service link in the caption
  await dialog.waitFor();
  assert(await page.evaluate(() => document.documentElement.classList.contains("modal-open")), "Page scroll locked behind the lightbox");
  assert(await dialog.locator("img").evaluate(async image => { await image.decode(); return image.naturalWidth > 0 && /-1280\.(avif|webp)$/.test(new URL(image.currentSrc).pathname); }), "Lightbox loads the large photo (AVIF where supported)");
  if (steps) {
    const first = await caption.textContent();
    await page.keyboard.press("ArrowRight");
    assert.notEqual(await caption.textContent(), first, "ArrowRight shows the next photo");
    await page.keyboard.press("ArrowLeft");
    assert.equal(await caption.textContent(), first, "ArrowLeft returns to the previous photo");
  }
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert(!(await page.evaluate(() => document.documentElement.classList.contains("modal-open"))), "Lightbox unlocks page scroll");
  assert(await opener.evaluate(element => element === document.activeElement), "Focus returns to the photo");
}

// Header "Get a Free Estimate" opens the shared contact form in a modal (desktop button and mobile menu link).
async function contactModal(page) {
  const viewport = page.viewportSize();
  const dialog = page.getByRole("dialog", { name: "Tell Us About Your Project", exact: true });
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(target + "/water-heater/");
    let opener;
    if (width < 700) {
      await page.locator(".mobile-menu > summary").click();
      opener = page.getByRole("navigation", { name: "Mobile navigation" }).getByRole("link", { name: "Get a free estimate" });
    } else {
      opener = page.locator(".header-estimate");
    }
    await opener.click();
    await dialog.waitFor();
    assert.equal(page.url(), target + "/water-heater/", "The modal opens without leaving the page");
    assert.equal(await dialog.getByRole("form", { name: "Contact Cozy House" }).count(), 1);
    await page.keyboard.press("Escape");
    await dialog.waitFor({ state: "hidden" });
    assert(!(await page.evaluate(() => document.documentElement.classList.contains("modal-open"))), "Modal unlocks page scroll");
  }
  await page.setViewportSize(viewport);
  console.log("Header estimate modal opens from the desktop button and mobile menu and closes with Escape.");
}

async function airQualityChecks(page, bookingHref) {
  const viewport = page.viewportSize();
  const labels = ["Heat Pump Installation", "Ductless Mini Split Installation", "Furnace Installation & Replacement", "Furnace Repair & Diagnostics",
    "Air Conditioning Installation & Replacement", "Air Conditioning Repair & Diagnostics", "Ductwork Repair & Replacement", "Heat Pump Water Heater Installation",
    "Electrical Panel Upgrades", "Indoor Air Quality"];
  const offerings = [
    ["Whole House Fan Installation", "whole-house-fan"], ["Bathroom Exhaust Fan Installation", "bathroom-exhaust-fan"],
    ["ERV Installation", "erv"], ["Ultra 99 HVAC Air Filtration", "hvac-filtration"],
  ];
  for (const width of [375, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(target + "/services/");
    const mobile = width === 375;
    const openMobile = () => page.locator(".mobile-menu > summary").click();
    if (mobile) await openMobile();
    const nav = page.getByRole("navigation", { name: mobile ? "Mobile navigation" : "Main navigation", exact: true });
    const toggle = nav.getByRole("button", { name: "Services", exact: true });
    const panel = nav.locator(".services-nav-panel:not(.services-nav-panel-compact)");
    const link = nav.getByRole("link", { name: "Indoor Air Quality", exact: true });
    const nested = nav.getByRole("button", { name: "Indoor Air Quality services" });
    const firstOffering = nav.getByRole("link", { name: offerings[0][0], exact: true });
    if (!mobile) {
      await toggle.hover();
      await link.hover();
      await firstOffering.hover();
      assert(await firstOffering.isVisible());
      await page.mouse.move(4, 260);
      await panel.waitFor({ state: "hidden" });
    }
    await toggle.click();
    assert.equal(await toggle.getAttribute("aria-expanded"), "true");
    assert.equal(await panel.getByRole("link", { name: "All Services" }).getAttribute("href"), "/services/");
    for (const [index, label] of labels.entries()) {
      assert.equal(await panel.getByRole("link", { name: label, exact: true }).getAttribute("href"), servicePaths[index]);
    }
    await nested.press("Enter");
    await firstOffering.press("Escape");
    assert(!(await firstOffering.isVisible()));
    assert(await nested.evaluate(element => element === document.activeElement));
    await nested.press("Escape");
    assert(!(await panel.isVisible()));
    assert(await toggle.evaluate(element => element === document.activeElement));
    await toggle.press("Enter");
    if (mobile) {
      await page.mouse.click(4, 260);
      assert(await panel.isVisible(), "A press on the phone menu's own margin keeps it open");
    }
    // Outside the menu: the bar above the header on phones, the page itself on desktop.
    await page.mouse.click(4, mobile ? 10 : 260);
    assert(!(await panel.isVisible()));
    if (mobile) {
      assert(!(await nav.isVisible()), "Clicking outside dismisses the mobile navigation");
      await openMobile();
    }
    await toggle.press("Enter");
    await link.click();
    await page.waitForURL(target + airQualityPath);
    assert(!(await link.isVisible()));

    for (const [label, id] of offerings) {
      if (mobile) await openMobile();
      await toggle.click();
      await nested.click();
      const offering = nav.getByRole("link", { name: label, exact: true });
      assert.equal(await offering.getAttribute("href"), `${airQualityPath}#${id}`);
      await offering.click();
      await page.waitForURL(url => url.pathname === airQualityPath && url.hash === `#${id}`);
      await page.waitForFunction(fragment => {
        const card = document.getElementById(fragment)?.getBoundingClientRect();
        const header = document.querySelector(".site-header")?.getBoundingClientRect();
        return card && header && card.top >= header.bottom - 1 && card.top < innerHeight;
      }, id);
      await panel.waitFor({ state: "hidden" });
    }
  }

  assert.equal(await page.title(), "Indoor Air Quality & Ventilation Installation | Cozy House");
  assert.equal(await page.locator('meta[name="description"]').getAttribute("content"), "Cozy House installs whole house fans, bathroom exhaust fans, ERV ventilation systems, and high-efficiency HVAC air filtration in Santa Clara and San Mateo counties.");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://cozyhouseforever.com" + airQualityPath);
  const region = page.getByRole("region", { name: "Ventilation & Air Quality Options" });
  assert.deepEqual(await region.getByRole("heading", { level: 3 }).allTextContents(), [
    "Whole House Fan Installation", "Bathroom Exhaust Fan Installation", "ERV Installation", "Ultra 99 HVAC Air Filtration",
  ]);
  const cards = region.locator(".service-card");
  assert.equal(await region.locator("img").count(), 0, "Equipment photos are pending");
  assert.deepEqual(await region.getByRole("link").evaluateAll(links => links.map(link => link.getAttribute("href"))), Array(4).fill(bookingHref));
  for (const width of serviceWidths) {
    await page.setViewportSize({ width, height: 900 });
    // Cards lift on hover, so park the pointer away from them and let the transition finish before measuring.
    await page.mouse.move(0, 0);
    await page.waitForTimeout(300);
    const positions = await cards.evaluateAll(elements => elements.map(card => {
      const { x, y, right, bottom, height } = card.getBoundingClientRect();
      return { x, y, right, height, bottomGap: bottom - card.querySelector("a").getBoundingClientRect().bottom };
    }));
    assert(positions.every(card => card.x >= 0 && card.right <= width));
    assert(positions.every(card => Math.abs(card.bottomGap - positions[0].bottomGap) < 1), `Air quality CTA alignment at ${width}px`);
    assert.equal(Math.abs(positions[0].y - positions[1].y) < 0.5, width >= 651, `Air quality card columns at ${width}px`);
    if (width >= 651) {
      // Sub-pixel rounding can differ by a tiny fraction between cards in the same row.
      assert(Math.abs(positions[0].height - positions[1].height) < 0.5, `Air quality first row height at ${width}px`);
      assert(Math.abs(positions[2].height - positions[3].height) < 0.5, `Air quality second row height at ${width}px`);
    }
  }
  await page.setViewportSize(viewport);
  console.log("Services menu hover, click, outside click, Escape, all destinations and Indoor Air Quality card anchors passed. Card layout and metadata passed.");
}

async function rebatesMenuChecks(page) {
  const viewport = page.viewportSize();
  for (const width of [375, 1440]) {
    const mobile = width === 375;
    await page.setViewportSize({ width, height: 900 });
    await page.goto(target);
    const mobileToggle = page.locator(".mobile-menu > summary");
    if (mobile) await mobileToggle.click();
    const nav = page.getByRole("navigation", { name: mobile ? "Mobile navigation" : "Main navigation", exact: true });
    const toggle = nav.getByRole("button", { name: "Rebates & Financing", exact: true });
    const panel = nav.locator(`[id="${await toggle.getAttribute("aria-controls")}"]`);
    if (!mobile) {
      await toggle.hover();
      await panel.waitFor();
      await page.mouse.move(4, 230);
      await panel.waitFor({ state: "hidden" });
    }
    const sections = [
      ["Rebates & Incentives", "rebates", "Utility and regional programs", 8],
      ["Financing Options", "financing", "Financing & Financial Assistance", 3],
    ];
    for (const [index, [label, id, heading, count]] of sections.entries()) {
      if (mobile && index > 0) await mobileToggle.click();
      await toggle.click();
      assert.equal(await toggle.getAttribute("aria-expanded"), "true");
      const link = panel.getByRole("link", { name: label, exact: true });
      assert.equal(await link.getAttribute("href"), `/financing-rebates/#${id}`);
      await link.click();
      await page.waitForURL(target + `/financing-rebates/#${id}`);
      await page.waitForFunction(fragment => {
        const section = document.getElementById(fragment)?.getBoundingClientRect();
        const header = document.querySelector(".site-header")?.getBoundingClientRect();
        return section && header && section.top >= header.bottom - 1 && section.top < innerHeight;
      }, id);
      const section = page.locator(`#${id}`);
      assert.equal(await section.getByRole("heading", { level: 2, name: heading, exact: true }).count(), 1);
      assert.equal(await section.locator("article").count(), count);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://cozyhouseforever.com/financing-rebates/");
      await panel.waitFor({ state: "hidden" });
    }
  }
  await page.setViewportSize(viewport);
  console.log("Rebates & Financing hover, click, mobile expansion, both sticky-header-safe anchors and canonical passed.");
}

async function aboutMenuChecks(page) {
  const viewport = page.viewportSize();
  const links = [
    { label: "About Cozy House", href: /^\/about-us\/$/, destination: "/about-us/" },
    { label: "Mitsubishi Diamond Contractor", href: /^\/about\/mitsubishi-diamond-contractor\/$/, destination: mitsubishiPath },
    { label: "Our Work", href: /^\/projects\/$/, destination: "/projects/" },
    { label: "Contact Us", href: /^\/contact\/$/, destination: "/contact/" },
  ];

  for (const width of [375, 1440]) {
    const mobile = width === 375;
    await page.setViewportSize({ width, height: 900 });
    await page.goto(target);
    const toggleMobile = page.locator(".mobile-menu > summary");
    if (mobile) await toggleMobile.click();
    const nav = page.getByRole("navigation", { name: mobile ? "Mobile navigation" : "Main navigation", exact: true });
    const toggle = nav.getByRole("button", { name: "About Us", exact: true });
    const panel = nav.locator(`[id="${await toggle.getAttribute("aria-controls")}"]`);
    const topLevel = nav.locator(":scope > .services-nav-item > button, :scope > a:not(.button)");
    assert.deepEqual((await topLevel.allTextContents()).map(label => label.trim()), ["Services", "Rebates & Financing", "Service Areas", "About Us"]);
    if (!mobile) {
      await toggle.hover();
      await panel.waitFor();
      await panel.getByRole("link", { name: "Contact Us" }).hover();
      await page.mouse.click(4, 250);
      await panel.waitFor({ state: "hidden" });
    }

    await toggle.press("Enter");
    assert.deepEqual(await panel.getByRole("link").allTextContents(), links.map(link => link.label));
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").innerText(), "About Cozy House");
    await page.keyboard.press("Escape");
    assert(!(await panel.isVisible()));
    assert(await toggle.evaluate(element => element === document.activeElement));

    for (const [index, item] of links.entries()) {
      if (mobile && index > 0) await toggleMobile.click();
      await toggle.click();
      const link = panel.getByRole("link", { name: item.label, exact: true });
      assert.match(await link.getAttribute("href"), item.href);
      await link.click();
      await page.waitForURL(target + item.destination);
      await panel.waitFor({ state: "hidden" });
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `https://cozyhouseforever.com${item.destination}`);
    }
  }
  await page.setViewportSize(viewport);
  console.log("About Us menu, top-level links, hover, outside click, keyboard, mobile and all four destinations passed.");
}

async function mitsubishiChecks(page, bookingHref) {
  await page.goto(target + mitsubishiPath);
  const content = page.locator("main");
  assert.equal(await page.title(), "Mitsubishi Diamond Contractor in San Jose | Cozy House");
  assert.equal(await page.locator('meta[name="description"]').getAttribute("content"), "Cozy House is a Mitsubishi Electric Diamond Contractor serving San Jose, Santa Clara County, and San Mateo County. Explore Mitsubishi heat pump installation options.");
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), `https://cozyhouseforever.com${mitsubishiPath}`);
  assert.deepEqual(await content.getByRole("heading", { level: 1 }).allTextContents(), ["Mitsubishi Electric Diamond Contractor"]);
  assert.deepEqual(await content.locator(".detail-card h3").allTextContents(), ["Specialized Training", "Equipment Selection", "Professional Installation", "Manufacturer Warranty Options"]);
  assert.deepEqual(await content.locator(".service-card").evaluateAll(links => links.map(link => link.getAttribute("href"))), [
    "/services/mini-splits/", "/heating-heat-pump-installation/", "/services/mini-splits/",
  ]);
  const logos = content.locator('img[src^="/images/partners/"]');
  assert.equal(await logos.count(), 2);
  for (const logo of await logos.all()) {
    await logo.scrollIntoViewIfNeeded();
    assert(await logo.evaluate(async image => {
      await image.decode();
      return image.naturalWidth > 0 && new URL(image.currentSrc).pathname.startsWith("/images/partners/");
    }));
  }
  const photos = content.locator(".service-card img");
  assert.equal(await photos.count(), 3);
  assert.deepEqual(await photos.evaluateAll(images => images.map(image => image.alt)), [
    "Mitsubishi Electric MSZ-FX wall-mounted indoor mini-split unit",
    "Mitsubishi Electric SVZ ducted indoor air handler",
    "Mitsubishi Electric MXZ multi-zone outdoor heat pump unit",
  ]);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    assert(await photo.evaluate(async image => {
      await image.decode();
      return image.naturalWidth > 0 && new URL(image.currentSrc).pathname.startsWith("/images/mitsubishi/");
    }));
  }
  assert.equal(await content.getByRole("link", { name: "Book for a Free Estimate", exact: true }).getAttribute("href"), bookingHref);
  assert.equal(await content.getByRole("link", { name: "(408) 888-4959", exact: true }).getAttribute("href"), "tel:+14088884959");
  console.log("Mitsubishi Diamond Contractor page, logo and equipment photo loads, metadata, service, booking and phone links passed.");
}

async function fixedRegionChecks() {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    geolocation: { latitude: 37.4443, longitude: -122.143 },
    permissions: ["geolocation"],
    extraHTTPHeaders: {
      "x-cozy-test-city": "Palo%20Alto", "x-cozy-test-region": "CA",
      "x-vercel-ip-city": "Sunnyvale", "cf-ipcity": "Santa Clara", "x-forwarded-for": "198.51.100.25",
    },
  });
  try {
    await context.addInitScript(() => {
      localStorage.setItem("cozy-house:privacy-v1", "00");
      localStorage.setItem("cozy-house:city", "cupertino");
      window.geolocationCalls = 0;
      const count = () => ++window.geolocationCalls;
      navigator.geolocation.getCurrentPosition = count;
      navigator.geolocation.watchPosition = count;
    });
    const page = await context.newPage();
    const errors = watchErrors(page);
    const lookupRequests = [];
    const geolocationCalls = [];
    page.on("request", request => {
      if (/^\/api\/location\/?$/.test(new URL(request.url()).pathname)) lookupRequests.push(request.url());
    });
    const snapshot = (html = null) => page.evaluate(markup => {
      const doc = markup === null ? document : new DOMParser().parseFromString(markup, "text/html");
      return {
        title: doc.title,
        heading: doc.querySelector("main h1")?.textContent,
        description: doc.querySelector("main .hero-description")?.textContent,
        meta: doc.querySelector('meta[name="description"]')?.content,
        canonical: doc.querySelector('link[rel="canonical"]')?.getAttribute("href"),
        schema: [...doc.querySelectorAll('script[type="application/ld+json"]')].map(script => JSON.parse(script.textContent)),
      };
    }, html);
    const checks = [
      ["/", homeHeading],
      ["/services/", `Heating, Cooling & Electrical Services in ${serviceRegion}`],
      ...servicePaths.map(path => [path, `${serviceHeadings[path]} in ${serviceRegion}`]),
      ["/service-areas/cupertino/", "Heating & Cooling Services in Cupertino, CA"],
      ["/service-areas/palo-alto/", "Heating & Cooling Services in Palo Alto, CA"],
      ["/service-areas/san-jose/", "Heating & Cooling Services in San Jose, CA"],
    ];
    const choose = page.getByRole("button", { name: "Choose a Bay Area service city", exact: true });
    const dialog = page.getByRole("dialog", { name: "Choose your service city", exact: true });
    for (const [path, heading] of checks) {
      const plain = await fetch(target + path);
      assert(plain.ok, path);
      const variant = target + path + "?cozy-city=redwood-city";
      const response = await page.goto(variant);
      assert(response.ok(), path);
      assert.equal(page.url(), variant, `No location-based redirect on ${path}`);
      const baseline = await snapshot(await plain.text());
      assert.equal(baseline.heading, heading, `Server heading on ${path}`);
      assert.equal(baseline.canonical, "https://cozyhouseforever.com" + path);
      assert.deepEqual(await snapshot(await response.text()), baseline, `Server copy with location inputs on ${path}`);
      await choose.click();
      await dialog.waitFor();
      await page.keyboard.press("Escape");
      assert.deepEqual(await snapshot(), baseline, `Hydrated copy with location inputs on ${path}`);
      geolocationCalls.push(await page.evaluate(() => window.geolocationCalls));
      for (const width of [320, 390, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const fits = await page.locator("main h1").evaluate(async element => {
          await document.fonts.ready;
          const lines = Math.round(element.getBoundingClientRect().height / parseFloat(getComputedStyle(element).lineHeight));
          const maxLines = innerWidth <= 320 ? 5 : innerWidth <= 390 ? 4 : 3;
          return element.scrollWidth <= element.clientWidth + 1 && lines <= maxLines;
        });
        assert(fits, `H1 wrapping on ${path} at ${width}px`);
      }
    }
    assert.deepEqual(lookupRequests, []);
    assert(geolocationCalls.every(count => count === 0), "Pages made no browser geolocation calls");
    assert.equal((await context.request.get(target + "/api/location/")).status(), 404);

    await page.setViewportSize({ width: 390, height: 850 });
    await page.goto(target);
    await choose.click();
    const select = dialog.getByLabel("Service city");
    assert.equal(await select.inputValue(), "");
    await select.selectOption("cupertino");
    await dialog.getByRole("button", { name: "View service area", exact: true }).click();
    await page.waitForURL(target + "/service-areas/cupertino/");
    await page.getByRole("heading", { level: 1, name: "Heating & Cooling Services in Cupertino, CA", exact: true }).waitFor();
    await choose.click();
    assert.equal(await select.inputValue(), "cupertino");
    await select.selectOption("");
    await dialog.getByRole("button", { name: "View service area", exact: true }).click();
    await page.waitForURL(target + "/service-areas/");
    assert.equal(await page.locator(".area-links a").count(), 40);
    assert.deepEqual(errors, [], "Regional pages hydrated without errors");
    console.log("Fixed headings, descriptions, SEO, URL-based city pages, city chooser, and desktop/mobile H1 wrapping passed.");
  } finally {
    await context.close();
  }
}

async function fillContact(form, email, phone) {
  await form.getByLabel("Full Name").fill("Sample Homeowner");
  await form.getByLabel("Phone Number").fill(phone);
  await form.getByLabel("Email Address").fill(email);
  await form.getByLabel("ZIP Code").fill("95136");
  await form.getByLabel("Service Requested").selectOption("heat-pump");
}

function inquiryPayload(overrides = {}) {
  return { name: "Sample Homeowner", phone: "4085550140", email: "api@example.test", zip: "95136", service: "heat-pump", source: "contact", requestKey: randomUUID(), website: "", ...overrides };
}

async function postInquiry(body, origin = target, ip = "") {
  return fetch(target + "/api/inquiries/", { method: "POST", headers: { "Content-Type": "application/json", Origin: origin, ...(ip ? { "x-cozy-test-ip": ip } : {}) }, body: JSON.stringify(body) });
}

async function forms(page, database) {
  const success = "Thank you! We've received your request and will contact you shortly.";
  await page.goto(target + "/contact/");
  let form = page.getByRole("form", { name: "Contact Cozy House" });
  await form.getByRole("button", { name: "Send Request" }).click();
  assert.equal(await form.getByLabel("Full Name").getAttribute("aria-invalid"), "true");
  assert.equal(await page.locator(":focus").getAttribute("name"), "name");
  assert.equal(await form.getByRole("checkbox").isChecked(), false);
  await fillContact(form, "declined@example.test", "(408) 555-0136");
  const original = page.waitForResponse(response => response.url().endsWith("/api/inquiries/") && response.request().method() === "POST");
  await form.getByRole("button", { name: "Send Request" }).click();
  const accepted = await original;
  assert.equal(accepted.status(), 201);
  await form.getByText(success).waitFor();
  const body = accepted.request().postDataJSON();
  const repeated = await postInquiry(body);
  assert.equal(repeated.status, 200);
  assert.equal((await repeated.json()).fresh, false);
  assert.equal((await postInquiry({ ...body, zip: "94022" })).status, 409);
  assert.equal(webhookEvents.filter(event => event.body.inquiry.email === body.email).length, 1);

  await page.goto(target + "/");
  form = page.getByRole("form", { name: "Contact Cozy House" });
  await form.getByRole("button", { name: "Send Request" }).click();
  assert.equal(await form.getByLabel("Full Name").getAttribute("aria-invalid"), "true");
  assert.equal(await form.getByRole("checkbox").isChecked(), false);
  assert.equal((await form.locator(".consent-label").innerText()).trim(), smsConsent);
  assert.equal(await form.locator(".consent-label a").getAttribute("href"), "/privacy-policy/");
  await fillContact(form, "home-declined@example.test", "4085550141");
  await form.getByRole("button", { name: "Send Request" }).click();
  await form.getByText(success).waitFor();
  await page.reload();
  await fillContact(form, "consented@example.test", "4085550137");
  await form.getByLabel("Project Details (optional)").fill("A local test project.");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Send Request" }).click();
  await form.getByText(success).waitFor();
  assert.equal(await form.getByRole("checkbox").isChecked(), false);

  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(target + "/water-heater/");
  await page.locator(".header-estimate").click();
  form = page.getByRole("dialog", { name: "Tell Us About Your Project" }).getByRole("form", { name: "Contact Cozy House" });
  await fillContact(form, "modal@example.test", "4085550139");
  await form.getByRole("button", { name: "Send Request" }).click();
  await form.getByText(success).waitFor();
  assert.equal(webhookEvents.filter(event => event.body.inquiry.email === "modal@example.test" && event.accepted).length, 1, "Header modal delivers the inquiry");

  await page.goto(target + "/contact/");
  form = page.getByRole("form", { name: "Contact Cozy House" });
  await fillContact(form, "failure@example.test", "4085550138");
  await form.getByRole("button", { name: "Send Request" }).click();
  await form.getByText(/Your request could not be delivered/).waitFor();
  assert.equal(await form.getByText(success).count(), 0);
  assert.equal(await form.getByLabel("Email Address").inputValue(), "failure@example.test");

  assert.equal((await postInquiry(inquiryPayload(), "https://example.test")).status, 403);
  assert.equal((await postInquiry(inquiryPayload({ website: "spam" }))).status, 400);
  assert.equal((await postInquiry(inquiryPayload({ message: "x".repeat(13_000) }))).status, 413);
  assert.equal((await postInquiry(inquiryPayload({ zip: "000" }))).status, 422);
  const concurrent = inquiryPayload({ email: "repeat@example.test" });
  const duplicateResults = await Promise.all([postInquiry(concurrent), postInquiry(concurrent)]);
  assert(duplicateResults.some(response => response.status === 201));
  assert(duplicateResults.every(response => [200, 201, 409].includes(response.status)));
  assert.equal(webhookEvents.filter(event => event.body.inquiry.email === concurrent.email).length, 1);
  for (let index = 0; index < 5; index++) {
    const response = await postInquiry(inquiryPayload({ phone: "4085550189", email: `rate-${index}@example.test` }));
    assert.equal(response.status, index < 4 ? 201 : 429);
  }

  const consent = new DatabaseSync(database, { readOnly: true });
  const rows = consent.prepare("SELECT * FROM inquiries ORDER BY received_at").all();
  assert(rows.some(row => row.source === "/" && row.sms_consent === 1 && row.state === "accepted"));
  assert(rows.some(row => row.source === "/" && row.sms_consent === 0 && row.state === "accepted"));
  assert(rows.some(row => row.source === "/contact/" && row.sms_consent === 0 && row.state === "accepted"));
  assert(rows.some(row => row.state === "failed" && row.accepted_at === null));
  assert(rows.every(row => row.received_at > 0 && row.sms_version === "2026-12-phone-com-v2" && row.sms_wording.startsWith(smsConsent)));
  assert(!JSON.stringify(rows).includes("@example.test"));
  assert(webhookEvents.every(event => event.key === event.body.id && event.body.notificationTo === "operator@cozyhouseforever.com" && !("sms" in event.body.inquiry)));
  consent.close();
  console.log("Inquiry validation, optional SMS in both states, real server acknowledgment, upstream failure, origin, honeypot, size, duplicate and rate protections passed.");
}

async function privacyChecks() {
  const seen = [];
  const context = await browser.newContext();
  await stubTracking(context, seen);
  try {
    const page = await context.newPage();
    await page.goto(target + "/contact/?service=heat-pump");
    const banner = page.getByRole("complementary", { name: "Optional cookies" });
    await banner.waitFor();
    assert.deepEqual(seen, []);
    await banner.getByRole("button", { name: "Reject optional cookies" }).click();
    await page.reload();
    assert.equal(await banner.count(), 0);
    assert.deepEqual(seen, []);
    await page.goto(target + "/privacy-policy/#privacy-choices");
    await page.getByRole("checkbox", { name: "Allow optional analytics" }).check();
    await page.getByRole("checkbox", { name: "Allow optional advertising measurement" }).check();
    await page.getByRole("button", { name: "Save privacy choices" }).click();
    await page.getByRole("status").filter({ hasText: "Analytics on · Advertising on" }).waitFor();

    await page.goto(target + "/contact/?service=heat-pump#estimate-form");
    await page.waitForFunction(() => window.gtag && window.fbq);
    const form = page.getByRole("form", { name: "Contact Cozy House" });
    await fillContact(form, "tracking@example.test", "4085550166");
    await form.getByRole("button", { name: "Send Request" }).click();
    await form.getByText(/We've received your request/).waitFor();
    const tags = await page.evaluate(() => ({
      google: window.dataLayer.map(item => Array.from(item)),
      meta: window.fbq.queue,
    }));
    assert.equal(tags.google.filter(command => command[0] === "event" && command[1] === "generate_lead").length, 1);
    assert.equal(tags.google.filter(command => command[0] === "event" && command[1] === "conversion").length, 1);
    assert.equal(tags.meta.filter(command => command[0] === "trackSingle" && command[2] === "Lead").length, 1);
    assert.equal(tags.google.filter(command => command[0] === "event" && command[1] === "page_view").length, 1);
    assert(!JSON.stringify(tags).includes("tracking@example.test"));
    assert(!JSON.stringify(tags).includes("4085550166"));
    assert(!JSON.stringify(tags).includes("?service="));

    const beforeUnsafe = seen.length;
    const privacyConfig = page.waitForResponse(response => response.url().endsWith("/api/privacy/"));
    await page.goto(target + "/?email=private%40example.test");
    await privacyConfig;
    assert.equal(seen.length, beforeUnsafe);
    await page.goto(target + "/privacy-policy/#privacy-choices");
    await page.getByRole("checkbox", { name: "Allow optional analytics" }).uncheck();
    await page.getByRole("checkbox", { name: "Allow optional advertising measurement" }).uncheck();
    await page.getByRole("button", { name: "Save privacy choices" }).click();
    await page.getByRole("status").filter({ hasText: "Analytics off · Advertising off" }).waitFor();
    await page.waitForFunction(() => window["ga-disable-G-TEST12345"] === true && window.fbq?.queue?.some(entry => entry[0] === "consent" && entry[1] === "revoke"));
  } finally { await context.close(); }

  const gpc = await browser.newContext({ extraHTTPHeaders: { "Sec-GPC": "1" } });
  const gpcSeen = [];
  await stubTracking(gpc, gpcSeen);
  try {
    await gpc.addInitScript(() => localStorage.setItem("cozy-house:privacy-v1", "11"));
    const page = await gpc.newPage();
    await page.goto(target + "/privacy-policy/#privacy-choices");
    await page.getByText(/Global Privacy Control signal has turned off/).waitFor();
    assert(await page.getByRole("checkbox", { name: "Allow optional advertising measurement" }).isDisabled());
    assert.equal(await page.evaluate(() => localStorage.getItem("cozy-house:privacy-v1")), "10");
    await page.waitForFunction(() => window.gtag);
    assert(!gpcSeen.some(url => url.includes("facebook") || url.includes("AW-")));
    assert(await page.evaluate(() => window.dataLayer.some(item => item[0] === "consent" && item[1] === "update" && item[2].ad_storage === "denied")));
  } finally { await gpc.close(); }
  console.log("Tracking defaults, reject, grant, revoke, GPC, clean URLs and one consented conversion per vendor passed with intercepted vendor scripts.");
}

async function sitemap() {
  const response = await fetch(target + "/sitemap.xml");
  assert(response.ok);
  const paths = [...(await response.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
  assert.equal(paths.length, new Set(paths).size);
  assert.equal(paths.filter(path => /^\/service-areas\/[^/]+\/$/.test(path)).length, 40);
  return paths;
}

async function checkLinkTargets(page) {
  const wrong = await page.locator("a[href]").evaluateAll(links => links.filter(link => {
    const external = ["https:", "http:"].includes(link.protocol) &&
      link.origin !== location.origin && link.origin !== "https://cozyhouseforever.com";
    return external ? link.target !== "_blank" || !link.relList.contains("noopener") : link.target === "_blank";
  }).map(link => link.href));
  assert.deepEqual(wrong, [], `Link targets on ${page.url()}`);
}

// Phone.com's approved script. The live form is reviewed against it, so this is spelled out rather than imported.
const smsConsent = "By checking this box I consent to receive SMS to my cell number provided above for estimate, appointment, scheduling, installation update, and customer support messages from Cozy House. I understand that I can opt-out of receiving text messages at any time by responding with STOP. I can reply with HELP to get help. Message frequency may vary. I understand that message and data rates may apply. See Cozy House's Privacy Policy.";

async function seo(page, paths) {
  const known = new Set(paths);
  const titles = new Set();
  const descriptions = new Set();
  const origin = "https://cozyhouseforever.com";
  for (const path of paths) {
    const response = await page.goto(target + path, { waitUntil: "domcontentloaded" });
    assert(response.ok(), path);
    const title = await page.title();
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    assert(title && !titles.has(title), `Missing or duplicate title at ${path}`);
    assert(description && !descriptions.has(description), `Missing or duplicate description at ${path}`);
    titles.add(title);
    descriptions.add(description);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), origin + path);
    assert.equal(await page.locator('meta[property="og:url"]').getAttribute("content"), origin + path);
    await checkLinkTargets(page);
    const internal = await page.locator("a[href]").evaluateAll(links => links.map(link => link.getAttribute("href")).filter(href => href.startsWith("/")));
    for (const href of internal) {
      const destination = new URL(href, origin);
      assert(known.has(destination.pathname), `Broken or non-canonical internal destination ${href}`);
    }
  }
  assert((await (await fetch(target + "/robots.txt")).text()).includes("Sitemap: " + origin + "/sitemap.xml"));
  assert.equal((await fetch(target + "/unknown-cozy-house-route/")).status, 404);
  // Phone.com requires these statements on the pages its SMS registration links to.
  const smsTerms = ["Cozy House", "Message frequency may vary", "Message and data rates may apply", "opt out at any time by replying STOP", "HELP"];
  for (const [path, phrases] of [["/terms-and-conditions/", smsTerms], ["/privacy-policy/", [...smsTerms, "you consent to receive text messages from Cozy House",
    "No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with third parties."]]]) {
    await page.goto(target + path);
    const text = (await page.locator("main").innerText()).replace(/\s+/g, " ");
    for (const phrase of phrases) assert(text.includes(phrase), `${path} is missing "${phrase}"`);
  }
  // Old WordPress sitemap addresses redirect once to the new sitemap; production pages carry no noindex header.
  for (const legacy of ["/page-sitemap.xml", "/wp-sitemap.xml", "/sitemap_index.xml", "/sitemap.rss"]) {
    const response = await fetch(target + legacy, { redirect: "manual" });
    assert.equal(response.status, 308, legacy);
    assert.equal(new URL(response.headers.get("location"), target).pathname, "/sitemap.xml", legacy);
  }
  const home = await fetch(target + "/");
  assert.equal(home.headers.get("x-robots-tag"), null);
  // www goes to the bare domain in one step with the same page and query; the bare domain itself never redirects.
  const visit = (host, path) => new Promise((resolve, reject) => {
    httpRequest(target + path, { headers: { host } }, response => { response.resume(); resolve([response.statusCode, response.headers.location]); }).on("error", reject).end();
  });
  for (const path of ["/", "/contact/?service=ac-repair", "/service-areas/san-jose/", "/sitemap.xml"]) {
    assert.deepEqual(await visit("www.cozyhouseforever.com", path), [308, origin + path], `www redirect for ${path}`);
    assert.equal((await visit("cozyhouseforever.com", path))[0], 200, `bare domain serves ${path}`);
  }
  // Every sitemap entry carries a real change date, never one in the future.
  const map = await (await fetch(target + "/sitemap.xml")).text();
  const dates = [...map.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map(match => match[1]);
  assert.equal(dates.length, paths.length, "Every sitemap page has a date");
  for (const date of dates) assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && Date.parse(date) <= Date.now(), `Sitemap date ${date}`);
  // llms.txt lists only pages that exist, and the homepage points to it.
  assert.equal(home.headers.get("link"), '</llms.txt>; rel="describedby"; type="text/plain"');
  const guide = await fetch(target + "/llms.txt");
  assert.match(guide.headers.get("content-type"), /^text\/plain/);
  const guideText = await guide.text();
  const guideLinks = [...guideText.matchAll(/\]\(([^)]+)\)/g)].map(match => new URL(match[1]));
  assert(guideText.startsWith("# Cozy House\n") && guideLinks.length >= 50, "llms.txt lists the services and areas");
  for (const url of guideLinks) assert(url.origin === origin && known.has(url.pathname), `llms.txt link ${url}`);
  // City pages list their own completed projects; a city without any shows the nearest ones, each card naming its city.
  for (const [slug, heading, minimum] of [["saratoga", "Our Work in Saratoga", 11], ["san-jose", "Our Work in San Jose", 12], ["belmont", "Our Work in Belmont", 3], ["pacifica", "Projects Near Pacifica", 3]]) {
    const html = await (await fetch(`${target}/service-areas/${slug}/`)).text();
    assert(html.includes(`id="city-projects-heading">${heading}<`), `${slug} project heading`);
    const section = html.slice(html.indexOf('id="city-projects-heading"'));
    const cards = section.slice(0, section.indexOf("</section>")).split('class="project-location"').length - 1;
    assert(cards >= minimum, `${slug} shows ${cards} project cards`);
    for (const src of [...section.matchAll(/src="(\/images\/projects\/[^"]+)"/g)].slice(0, 2).map(match => match[1])) {
      assert.equal((await fetch(target + src)).status, 200, src);
      assert.equal((await fetch(target + src.replace(/-[0-9]+\.webp$/, "-1280.webp"))).status, 200, src);
      const avif = await fetch(target + src.replace(/\.webp$/, ".avif"));
      assert.equal(avif.headers.get("content-type"), "image/avif", src);
      assert.match(avif.headers.get("cache-control") ?? "", /max-age=604800/, src);
    }
    assert(section.includes('type="image/avif"'), `${slug} serves AVIF first`);
  }
  // Another city's projects sit under "Projects Near …", never under "Our Work in …".
  const belmont = await (await fetch(`${target}/service-areas/belmont/`)).text();
  assert(belmont.includes('class="city-projects-nearby">Projects Near Belmont<'), "Belmont lists nearby projects separately");
  const ownPart = belmont.slice(belmont.indexOf('id="city-projects-heading"'), belmont.indexOf("city-projects-nearby"));
  assert(!/Foster City, CA|Redwood City, CA|San Mateo, CA/.test(ownPart.replace(/<[^>]+>/g, "")), "Belmont's own gallery has only Belmont work");
  // City pages carry local facts, the Why Choose section and a visible FAQ that matches its FAQPage markup.
  for (const slug of ["san-jose", "pacifica", "stanford"]) {
    const html = await (await fetch(`${target}/service-areas/${slug}/`)).text();
    assert(html.includes('id="city-local-heading"') && html.includes('id="city-why-heading"'), `${slug} local sections`);
    const graphs = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
    const faq = graphs.flatMap(data => data["@graph"] ?? [data]).find(node => node["@type"] === "FAQPage");
    assert(faq && faq.mainEntity.length >= 5 && faq.mainEntity.length <= 8, `${slug} FAQPage`);
    const visible = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
    for (const item of faq.mainEntity) assert(visible.includes(item.name) && visible.includes(item.acceptedAnswer.text), `${slug} FAQ text: ${item.name}`);
    assert(!/"(price|priceRange|aggregateRating|review)"/.test(html), `${slug} has no price or review markup`);
  }
  // Our Work groups every project by service with jump links; service pages link to their group.
  const work = await (await fetch(target + "/projects/")).text();
  for (const id of ["heat-pump", "mini-split", "water-heater", "furnace", "ductwork", "panel"]) {
    assert(work.includes(`href="#${id}"`) && work.includes(`id="${id}"`), `Our Work group ${id}`);
  }
  assert(work.includes('class="project-more"'), "Our Work hides the extra projects under Show all");
  assert((await (await fetch(target + "/heating-heat-pump-installation/")).text()).match(/href="\/projects\/#heat-pump">View all [0-9]+ projects</), "Heat pump page links to all its projects");
  console.log(`Unique metadata, canonical tags, sitemap, old sitemap redirects, robots and internal destinations passed for ${paths.length} routes.`);
}

async function accessibility(page) {
  // Reduced motion turns color fades off, so axe measures each control's settled colors and not a frame mid-fade.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 375, height: 812 });
  const failures = [];
  for (const path of samples) {
    await page.goto(target + path);
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    const results = await page.evaluate(() => window.axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] } }));
    // Collect every page's violations, then fail once, so a single run reports everything that needs fixing.
    if (results.violations.length) failures.push({ path, violations: results.violations.map(issue => ({ id: issue.id, elements: issue.nodes.map(node => node.target) })) });
  }
  assert.deepEqual(failures, [], `Accessibility violations:\n${JSON.stringify(failures, null, 2)}`);
  console.log(`Automated axe WCAG A/AA checks passed on ${samples.length} primary pages.`);
}

try {
  const database = useFixture ? await startFixture() : null;
  await waitForSite();
  if (report) await mkdir(report, { recursive: true });
  browser = await chromium.launch(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : { channel: process.env.BROWSER_CHANNEL || "msedge" });
  const context = await browser.newContext();
  await stubTracking(context);
  await context.addInitScript(() => { if (!localStorage.getItem("cozy-house:privacy-v1")) localStorage.setItem("cozy-house:privacy-v1", "00"); });
  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const errors = watchErrors(page);
  const paths = await sitemap();
  assert(paths.includes("/repair-hvac-system/"), "Keep the repair guide discoverable");
  const moved = await fetch(target + "/cooling-heat-pump-installation/", { redirect: "manual" });
  assert.equal(moved.status, 308);
  assert.equal(new URL(moved.headers.get("location"), target).pathname, "/heating-heat-pump-installation/");
  await responsive(page, paths);
  await navigation(page);
  await fixedRegionChecks();
  if (database) {
    await forms(page, database);
    await privacyChecks();
  }
  await seo(page, paths);
  await accessibility(page);
  assert.deepEqual(errors, [], "Browser errors or hydration mismatches");
} finally {
  await browser?.close();
  if (child && child.exitCode === null) {
    const exited = once(child, "exit");
    child.kill();
    await exited;
  }
  if (fixture) await new Promise(resolve => fixture.close(resolve));
  if (tempDir) await rm(tempDir, { recursive: true, force: true, maxRetries: 3 });
}
