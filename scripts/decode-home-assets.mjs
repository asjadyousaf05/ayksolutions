/**
 * Writes public/home/* from the base64 text files in home-assets/.
 *
 * The GitHub snapshot push this project uses accepts UTF-8 text only, so the
 * homepage photos and hero video travel as base64 and get decoded here before
 * Next builds. Running it twice is harmless: every file is rewritten from
 * source. If the real binaries ever land in the repo, delete home-assets/
 * and this script, then drop it from the build command.
 */
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "home-assets");
const target = join(root, "public", "home");

mkdirSync(target, { recursive: true });
const files = readdirSync(source).filter((name) => name.endsWith(".b64"));
for (const name of files) {
  const encoded = readFileSync(join(source, name), "utf8").replace(/\s+/g, "");
  writeFileSync(join(target, name.slice(0, -4)), Buffer.from(encoded, "base64"));
}
console.log(`home assets: decoded ${files.length} files into public/home/`);
