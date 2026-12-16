// Crawls every page in the sitemap of a local server and checks search basics: one H1, a unique title and description,
// a self-referencing canonical, Open Graph tags, valid JSON-LD whose @id references resolve, FAQPage text that matches the
// visible questions, no price/review/rating markup, internal links that answer 200 without redirects, and no staging host.
// Writes a city verification CSV and a JSON summary. Usage: node scripts/seo-audit.mjs [base-url] [output-dir]
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const base = (process.argv[2] ?? "http://127.0.0.1:3000").replace(/\/$/, "");
const outDir = process.argv[3] ?? "docs/seo/launch";
const origin = "https://cozyhouseforever.com";
const staging = /hostingersite\.com|localhost:|127\.0\.0\.1/;
const banned = ["aggregateRating", "review", "price", "priceRange", "priceSpecification", "lowPrice", "highPrice"];

const decode = text => text.replace(/&amp;/g, "&").replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, "\"").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ");
const text = html => decode(html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
const meta = (html, key) => decode(html.match(new RegExp(`<meta (?:name|property)="${key}" content="([^"]*)"`))?.[1] ?? "");

async function get(path, method = "GET") {
  const response = await fetch(base + path, { redirect: "manual", method });
  return { status: response.status, location: response.headers.get("location"), type: response.headers.get("content-type") ?? "", body: method === "GET" ? await response.text() : "" };
}

/** Every value under a key anywhere in a JSON-LD tree. */
function walk(node, visit, key = "") {
  if (Array.isArray(node)) return node.forEach(item => walk(item, visit, key));
  if (node && typeof node === "object") for (const [k, v] of Object.entries(node)) { visit(k, v, node); walk(v, visit, k); }
}

const sitemap = (await get("/sitemap.xml")).body;
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => new URL(match[1]).pathname);
const problems = [];
const pages = [];
const linkTargets = new Map();
const imageUrls = new Set();

for (const path of paths) {
  const page = await get(path);
  const issue = message => problems.push(`${path}: ${message}`);
  if (page.status !== 200) { issue(`HTTP ${page.status}`); continue; }
  const html = page.body;
  const title = decode(html.match(/<title>(.*?)<\/title>/)?.[1] ?? "");
  const description = meta(html, "description");
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1] ?? "";
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(match => text(match[1]).trim());
  const lang = html.match(/<html[^>]* lang="([^"]+)"/)?.[1];
  if (h1.length !== 1) issue(`${h1.length} H1 elements`);
  if (canonical !== `${origin}${path}`) issue(`canonical ${canonical}`);
  if (!title || !description) issue("missing title or description");
  if (!meta(html, "og:title") || !meta(html, "og:url") || !meta(html, "og:image")) issue("missing Open Graph tags");
  if (lang !== "en") issue(`lang ${lang}`);
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) issue("noindex");

  const visible = text(html);
  const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map(match => match[1]);
  const nodes = [];
  const ids = new Set();
  const refs = [];
  for (const block of blocks) {
    let data;
    try { data = JSON.parse(block); } catch { issue("JSON-LD does not parse"); continue; }
    if (data["@context"] !== "https://schema.org") issue("JSON-LD without the schema.org context");
    const top = data["@graph"] ?? [data];
    nodes.push(...top);
    walk(data, (key, value, owner) => {
      if (key === "@id" && Object.keys(owner).length > 1) ids.add(value);
      if (key === "@id" && Object.keys(owner).length === 1) refs.push(value);
      if (banned.includes(key)) issue(`JSON-LD uses ${key}`);
      if (typeof value === "string" && staging.test(value)) issue(`JSON-LD mentions ${value}`);
      if ((key === "contentUrl" || key === "image" || key === "logo" || key === "url") && typeof value === "string" && /\.(webp|png|jpg|avif)$/.test(value)) imageUrls.add(value);
    });
  }
  for (const ref of refs) if (!ids.has(ref)) issue(`unresolved @id ${ref}`);
  const types = nodes.map(node => node["@type"]);
  for (const faq of nodes.filter(node => node["@type"] === "FAQPage")) for (const question of faq.mainEntity) {
    if (!visible.includes(question.name)) issue(`FAQ question not visible: ${question.name}`);
    if (!visible.includes(question.acceptedAnswer.text)) issue(`FAQ answer not visible: ${question.name}`);
  }
  if (!types.includes("HVACBusiness") || !types.includes("WebSite")) issue("business or website entity missing");

  for (const match of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    const href = decode(match[1]);
    if (staging.test(href)) issue(`link to ${href}`);
    if (href.startsWith("/") && !href.startsWith("//")) {
      const target = href.split("#")[0].split("?")[0];
      if (target) linkTargets.set(target, (linkTargets.get(target) ?? new Set()).add(path));
    }
  }
  if (staging.test(html.replace(/<script[\s\S]*?<\/script>/g, ""))) issue("staging or local host in the HTML");

  const headings = [...html.matchAll(/<h([1-6])[^>]*>([\s\S]*?)<\/h\1>/g)].map(match => ({ level: Number(match[1]), text: text(match[2]).trim() }));
  const section = heading => {
    const start = html.indexOf(heading);
    if (start < 0) return "";
    const rest = html.slice(start + heading.length);
    const end = rest.search(/<h2[ >]/);
    return end < 0 ? rest : rest.slice(0, end);
  };
  pages.push({ path, title, description, canonical, h1: h1[0] ?? "", types, headings, html, visible, section });
}

// Titles and descriptions must be unique.
for (const key of ["title", "description"]) {
  const seen = new Map();
  for (const page of pages) seen.set(page[key], [...(seen.get(page[key]) ?? []), page.path]);
  for (const [value, list] of seen) if (list.length > 1) problems.push(`duplicate ${key} on ${list.join(", ")}: ${value}`);
}

// Internal links: every target answers 200 with no redirect; every sitemap page is linked from another page.
for (const [target, from] of linkTargets) {
  const response = await get(target, "HEAD");
  if (response.status !== 200) problems.push(`link ${target} (from ${[...from][0]}) answers ${response.status}${response.location ? ` -> ${response.location}` : ""}`);
}
for (const path of paths) if (path !== "/" && ![...(linkTargets.get(path) ?? [])].some(from => from !== path)) problems.push(`orphan page ${path}`);
for (const url of imageUrls) {
  const response = await get(new URL(url).pathname, "HEAD");
  if (response.status !== 200 || !response.type.startsWith("image/")) problems.push(`image ${url} answers ${response.status} ${response.type}`);
}

// The city verification sheet.
const cityPages = pages.filter(page => page.path.startsWith("/service-areas/") && page.path !== "/service-areas/");
const csvCell = value => `"${String(value).replace(/"/g, "\"\"")}"`;
const rows = [["City", "URL", "Status", "SEO title", "Title length", "Meta description", "Description length", "H1", "H1 count", "Canonical self", "Own project cards", "Nearby project cards", "Photos (incl. extra)", "Gallery heading", "Projects Near heading", "Local facts section", "Why Choose section", "FAQ questions", "FAQPage matches visible text", "Schema types", "Service links", "Nearby city links", "Links to /services/, /projects/, /contact/, /service-areas/", "Issues"]];
const cityTitles = new Map();
for (const page of cityPages) {
  const gallery = page.section("id=\"city-projects-heading\"");
  const cards = part => part.match(/class="project-card /g)?.length ?? 0;
  const nearIndex = gallery.indexOf("city-projects-nearby");
  const hasOwn = page.headings.some(h => h.level === 2 && h.text.startsWith("Our Work in"));
  const ownCards = hasOwn ? cards(nearIndex < 0 ? gallery : gallery.slice(0, nearIndex)) : 0;
  const nearCards = hasOwn ? (nearIndex < 0 ? 0 : cards(gallery.slice(nearIndex))) : cards(gallery);
  const extraPhotos = [...gallery.matchAll(/\((\d+) photos\)/g)].reduce((sum, match) => sum + Number(match[1]) - 1, 0);
  const faq = page.headings.find(h => h.text.startsWith("HVAC Questions in"));
  const faqCount = (page.section("id=\"city-faq-list\"").match(/<details/g) ?? []).length;
  const cityIssues = problems.filter(problem => problem.startsWith(`${page.path}:`)).map(problem => problem.slice(page.path.length + 2));
  const services = new Set([...page.html.matchAll(/href="(\/(?:services\/[^"#]+|[a-z-]+-(?:installation|repair|replacement|upgrades?|heaters?)[^"#]*))"/g)].map(match => match[1]));
  const nearby = page.section(">Nearby communities<");
  cityTitles.set(page.path, page.title);
  rows.push([
    page.h1.replace(/^Heating & Cooling Services in /, ""), `${origin}${page.path}`, 200, page.title, page.title.length, page.description, page.description.length, page.h1,
    page.headings.filter(h => h.level === 1).length, page.canonical === `${origin}${page.path}` ? "yes" : "NO",
    ownCards, nearCards, ownCards + nearCards + extraPhotos,
    page.headings.find(h => h.text.startsWith("Our Work in") || (h.level === 2 && h.text.startsWith("Projects Near")))?.text ?? "MISSING",
    page.headings.find(h => h.text.startsWith("Projects Near"))?.text ?? "",
    page.headings.some(h => /: What to Know$/.test(h.text)) ? "yes" : "NO",
    page.headings.some(h => h.text.startsWith("Why Homeowners in")) ? "yes" : "NO",
    faq ? faqCount : 0, cityIssues.some(issue => issue.startsWith("FAQ")) ? "NO" : "yes",
    [...new Set(page.types)].join(" + "), services.size, (nearby.match(/href="\/service-areas\/[^"]+"/g) ?? []).length,
    ["/services/", "/projects/", "/contact/", "/service-areas/"].every(target => page.html.includes(`href="${target}"`)) ? "yes" : "NO",
    cityIssues.join("; ") || "none",
  ]);
}

// Identical FAQ answers across cities would be duplicate content.
const answers = new Map();
for (const page of cityPages) for (const match of page.section("id=\"city-faq-list\"").matchAll(/<p>([\s\S]*?)<\/p>/g)) {
  const answer = text(match[1]).trim();
  answers.set(answer, [...(answers.get(answer) ?? []), page.path]);
}
for (const [answer, list] of answers) if (list.length > 1) problems.push(`same FAQ answer on ${list.length} city pages: ${answer.slice(0, 80)}`);

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "city-verification.csv"), rows.map(row => row.map(csvCell).join(",")).join("\r\n") + "\r\n");
const summary = {
  base, checked: new Date().toISOString(), pages: pages.length, cityPages: cityPages.length, internalLinkTargets: linkTargets.size, schemaImages: imageUrls.size,
  schemaTypes: Object.fromEntries([...new Set(pages.flatMap(page => page.types))].map(type => [type, pages.filter(page => page.types.includes(type)).length])),
  problems,
};
writeFileSync(join(outDir, "seo-audit.json"), JSON.stringify(summary, null, 2) + "\n");
console.log(`${pages.length} pages, ${cityPages.length} city pages, ${linkTargets.size} internal link targets, ${imageUrls.size} schema images`);
console.log(summary.schemaTypes);
console.log(problems.length ? `${problems.length} problems:\n${problems.join("\n")}` : "No problems found.");
process.exitCode = problems.length ? 1 : 0;
