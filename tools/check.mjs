// Checks the site's content before it can go live: the first part of `npm run check`.
// It reads src/_data/site.json against the rules in content-rules.mjs, looks for
// leftover filler text, and checks every photo is there, described, small enough and
// not saying where it was taken. `npm run check` then builds the site and checks its
// links. The messages are for whoever is updating the site, in plain words.
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { RULES, FILLER } from "./content-rules.mjs";
import { SRC, allPhotos, photoProblems, rel, PHOTO_TYPES, OTHER_TYPES, HEIC_TYPES } from "./photo-rules.mjs";

const FILE = "src/_data/site.json";
const problems = [];
const notes = [];
const error = (where, msg) => problems.push(where ? `${where}: ${msg}` : msg);
const used = new Map(); // photo path → where it's used

const empty = (v) => v === undefined || v === null || (typeof v === "string" && !v.trim()) || (Array.isArray(v) && !v.length);
const quote = (v) => `"${String(v).length > 50 ? String(v).slice(0, 47) + "..." : v}"`;

// --- Read the file ----------------------------------------------------------

const raw = await readFile(path.join(SRC, "_data/site.json"), "utf8");
let data;
try {
  data = JSON.parse(raw);
} catch (e) {
  const at = Number(e.message.match(/position (\d+)/)?.[1] ?? NaN);
  const line = Number.isNaN(at) ? null : raw.slice(0, at).split("\n").length;
  console.log(`✗ ${FILE} can't be read${line ? ` (around line ${line})` : ""}. Often it's a missing comma between two items, an extra comma after the last one, or a " inside a value. Use “curly quotes” inside the words instead.`);
  process.exit(1);
}

// --- Walk it against the rules -----------------------------------------------

async function checkPhoto(where, value) {
  const v = String(value).trim();
  if (/^https?:/i.test(v)) return error(where, "use a photo saved in the site, not a link to one. New photos go in src/img/uploads/.");
  if (!v.startsWith("/img/")) return error(where, `${quote(v)} should start with /img/, like /img/uploads/studio.jpg.`);
  // Match each part of the path exactly. A Mac doesn't mind capital letters; the live site does.
  let dir = SRC;
  for (const part of v.split("/").filter(Boolean)) {
    const names = await readdir(dir).catch(() => []);
    if (!names.includes(part)) {
      const near = names.find((n) => n.toLowerCase() === part.toLowerCase());
      if (near) return error(where, `the photo is there, but it's called ${near}, not ${part}. Capital letters have to match.`);
      return error(where, `can't find the photo ${v}. Check the name and that it's in src${path.posix.dirname(v)}/.`);
    }
    dir = path.join(dir, part);
  }
  if (!used.has(v)) used.set(v, where);
}

async function check(rule, value, where) {
  if (empty(value)) {
    if (!rule.optional) error(where, "is missing.");
    return;
  }
  switch (rule.type) {
    case "flag":
      if (typeof value !== "boolean") error(where, "should be true or false.");
      return;
    case "photo":
      return checkPhoto(where, value);
    case "text": {
      if (typeof value !== "string") return error(where, "should be words in quotes.");
      if (rule.max && value.length > rule.max) error(where, `is ${value.length} letters long. Keep it under ${rule.max} so it fits.`);
      if (rule.pattern && !rule.pattern[0].test(value)) error(where, `${quote(value)}. ${rule.pattern[1]}.`);
      if (rule.oneOf && !rule.oneOf.includes(value)) error(where, `${quote(value)} isn't one of the choices: ${rule.oneOf.join(", ")}.`);
      for (const [pattern, what] of FILLER) if (pattern.test(value)) error(where, `has ${what}: ${quote(value)}`);
      if (/\s[-–—]{1,2}\s/.test(value)) notes.push(`${where}: has a dash used as a pause. A comma or a period usually reads better.`);
      return;
    }
    case "list": {
      if (!Array.isArray(value)) return error(where, "should be a list, in [square brackets].");
      if (rule.min && value.length < rule.min) error(where, `needs at least ${rule.min}.`);
      if (rule.max && value.length > rule.max) error(where, `can have up to ${rule.max}, not ${value.length}.`);
      for (const [i, item] of value.entries()) await check(rule.item, item, `${where} ${i + 1}`);
      return;
    }
    case "group": {
      if (typeof value !== "object" || Array.isArray(value)) return error(where, "should be a group of fields, in {curly brackets}.");
      for (const [key, r] of Object.entries(rule.fields)) await check(r, value[key], where ? `${where}, ${r.label}` : r.label);
      for (const key of Object.keys(value)) {
        if (!(key in rule.fields)) error(where, `"${key}" isn't a field the site knows, so it won't show. Known fields: ${Object.keys(rule.fields).join(", ")}.`);
      }
      return;
    }
  }
}

await check(RULES, data, "");
if ((data.services || []).filter((s) => s.featured).length > 1) error("Services", "only one can be highlighted (featured: true).");

// --- Photos ---------------------------------------------------------------------

for (const file of await allPhotos()) {
  const name = rel(file);
  const ext = path.extname(file).toLowerCase();
  if (HEIC_TYPES.includes(ext)) {
    error(name, "is an iPhone HEIC photo. Run npm run photos to turn it into a JPEG.");
    continue;
  }
  if (!PHOTO_TYPES.includes(ext) && !OTHER_TYPES.includes(ext)) {
    error(name, "isn't a photo the site can show. Use JPEG, PNG or WebP.");
    continue;
  }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*\.[a-z]+$/.test(path.basename(file))) {
    error(name, "use lowercase letters, numbers and dashes in photo names, like studio-table.jpg.");
  }
  if (PHOTO_TYPES.includes(ext)) {
    const input = await readFile(file);
    const meta = await sharp(input).metadata();
    for (const p of photoProblems(meta, input.length)) error(name, `${p}. Run npm run photos to fix it.`);
  }
  const url = "/" + path.relative(SRC, file).split(path.sep).join("/");
  if (!used.has(url)) notes.push(`${name} isn't used on any page. Delete it if it's not needed.`);
}

// --- Report ---------------------------------------------------------------------

for (const n of notes) console.log(`~ ${n}`);
if (problems.length) {
  console.log(`\n✗ ${problems.length} thing${problems.length === 1 ? "" : "s"} to fix in ${FILE} before this can go live:\n`);
  for (const p of problems) console.log(`  • ${p}`);
  console.log("");
  process.exit(1);
}
console.log(`✓ The words, prices and photos all check out. Building the site...`);
