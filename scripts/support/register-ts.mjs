import { register } from "node:module";

if (!process.features.typescript) {
  console.error("This check loads TypeScript directly. Use Node.js 22.18 or later (or 24+).");
  process.exit(1);
}
register("./ts-alias-hook.mjs", import.meta.url);
