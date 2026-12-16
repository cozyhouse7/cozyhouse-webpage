// Creates an AVIF copy of every WebP photo in public/images that doesn't have one yet (or all with --force).
// Each copy is encoded from the largest WebP of the same photo (name-640/960/1280.webp) at the same width.
// Pages serve the AVIF first and keep the WebP as the fallback (PhotoFrame, the project viewer, CSS backgrounds).
// Usage: node scripts/make-avif.mjs [--force]
import { readdirSync, statSync, existsSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const root = new URL("../public/images/", import.meta.url).pathname.replace(/^\/([A-Z]:)/, "$1");
const force = process.argv.includes("--force");
const walk = dir => readdirSync(dir).flatMap(name => statSync(join(dir, name)).isDirectory() ? walk(join(dir, name)) : [join(dir, name)]);
const webps = walk(root).filter(file => file.endsWith(".webp"));
const family = file => file.replace(/-[0-9]+\.webp$/, "");
let made = 0, before = 0, after = 0;
for (const file of webps) {
  const target = file.replace(/\.webp$/, ".avif");
  if (!force && existsSync(target)) continue;
  const siblings = webps.filter(other => /-[0-9]+\.webp$/.test(file) && family(other) === family(file) && /-[0-9]+\.webp$/.test(other));
  const source = siblings.sort((a, b) => Number(b.match(/-([0-9]+)\.webp$/)[1]) - Number(a.match(/-([0-9]+)\.webp$/)[1]))[0] ?? file;
  const { width } = await sharp(file).metadata();
  await sharp(source).resize({ width }).avif({ quality: 50, effort: 5 }).toFile(target);
  made++; before += statSync(file).size; after += statSync(target).size;
}
console.log(`${made} AVIF files: ${(before / 1e6).toFixed(1)} MB of WebP → ${(after / 1e6).toFixed(1)} MB of AVIF`);
