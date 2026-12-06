// Test-only module hook: lets Node load the app's TypeScript server modules directly (with Node's built-in type
// stripping) by resolving the "@/…" path alias and extensionless relative imports to files under src/.
import { existsSync, statSync } from "node:fs";
import { dirname, resolve as resolvePath } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const source = resolvePath(dirname(fileURLToPath(import.meta.url)), "../../src");
const file = path => [path, `${path}.ts`, `${path}.tsx`].find(candidate => existsSync(candidate) && statSync(candidate).isFile());

export async function resolve(specifier, context, next) {
  const base = specifier.startsWith("@/") ? resolvePath(source, specifier.slice(2))
    : /^\.\.?\//.test(specifier) && context.parentURL?.startsWith("file:") ? resolvePath(dirname(fileURLToPath(context.parentURL)), specifier) : null;
  const match = base && file(base);
  return match ? { url: pathToFileURL(match).href, shortCircuit: true } : next(specifier, context);
}
