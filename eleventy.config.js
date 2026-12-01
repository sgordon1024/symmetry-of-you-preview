// Builds the site from one content file, src/_data/site.json, which holds every word,
// price and photo on it. Phoenix edits it through an AI assistant (see AGENTS.md).
// The pages in src/ lay that content out.
import { EleventyHtmlBasePlugin } from "@11ty/eleventy";
import markdownIt from "markdown-it";
import { icon, MARK } from "./tools/icons.mjs";

// Words in site.json can use a little Markdown: **bold**, *italic* and [links](https://...).
// Raw HTML is turned off, so a stray < can't break a page.
const md = markdownIt({ html: false, linkify: false, typographer: false });

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(EleventyHtmlBasePlugin);
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets", "src/img": "img" });

  eleventyConfig.addFilter("md", (text) => md.renderInline(String(text ?? "")));
  // "(907) 244-1263" → "tel:+19072441263"
  eleventyConfig.addFilter("tel", (phone) => `tel:+1${String(phone).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "")}`);
  eleventyConfig.addFilter("mapLink", (b) =>
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${b.street}, ${b.city}, ${b.state} ${b.zip}`)}`);
  eleventyConfig.addFilter("pad", (n) => String(n).padStart(2, "0"));
  // Keeps words like "pain-free" on one line in big headings. Returns safe HTML.
  const keepTogether = (text) =>
    String(text ?? "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/[\p{L}\d’']+(?:-[\p{L}\d’']+)+/gu, (w) => `<span class="nowrap">${w}</span>`);
  eleventyConfig.addFilter("keepTogether", keepTogether);
  // A headline with one line per sentence, the last one set in clay italics:
  // "Release tension. Know pain-free movement." Returns safe HTML.
  eleventyConfig.addFilter("headline", (text) => {
    const lines = String(text ?? "").trim().split(/(?<=[.!?])\s+/).filter(Boolean);
    return lines
      .map((line, i) => (i === lines.length - 1 && lines.length > 1 ? `<em>${keepTogether(line)}</em>` : keepTogether(line)))
      .map((line) => `<span class="line">${line}</span>`)
      .join(" ");
  });
  // "Sessions 4 to 7" → "04–07"
  eleventyConfig.addFilter("sessionRange", (text) => {
    const nums = String(text).match(/\d+/g) || [];
    return nums.map((n) => n.padStart(2, "0")).join("–");
  });
  // "Sessions 4 to 7" → [4, 5, 6, 7]
  eleventyConfig.addFilter("sessionNumbers", (text) => {
    const [from, to = from] = String(text).match(/\d+/g)?.map(Number) || [];
    return from ? Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => from + i) : [];
  });

  eleventyConfig.addShortcode("icon", icon);
  eleventyConfig.addShortcode("mark", () => MARK);
  eleventyConfig.addShortcode("year", () => String(new Date().getFullYear()));

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    htmlTemplateEngine: "njk",
    pathPrefix: process.env.PATH_PREFIX || "/",
  };
}
