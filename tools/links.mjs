// The last part of `npm run check`: after the build, makes sure every link and photo
// inside the site points at a page or file that exists.
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const OUT = path.resolve(import.meta.dirname, "../_site");
const PREFIX = (process.env.PATH_PREFIX || "/").replace(/\/?$/, "/");

async function pages(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await pages(full)));
    else if (e.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const exists = async (p) => stat(p).then(() => true, () => false);
const broken = [];

for (const file of await pages(OUT)) {
  const html = await readFile(file, "utf8");
  const page = "/" + path.relative(OUT, file).split(path.sep).join("/").replace(/index\.html$/, "");
  for (const [, url] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (!url.startsWith("/") || url.startsWith("//")) continue;
    if (!url.startsWith(PREFIX)) continue;
    const local = path.join(OUT, decodeURIComponent(url.slice(PREFIX.length)));
    const ok = url.endsWith("/") ? await exists(path.join(local, "index.html")) : await exists(local);
    if (!ok) broken.push(`${page} links to ${url}, which doesn't exist.`);
  }
}

if (broken.length) {
  console.log(`\n✗ ${broken.length} broken link${broken.length === 1 ? "" : "s"}:\n`);
  for (const b of [...new Set(broken)]) console.log(`  • ${b}`);
  console.log("");
  process.exit(1);
}
console.log("✓ The site builds and every link works. Ready for a preview.");
