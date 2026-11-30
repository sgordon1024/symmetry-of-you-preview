// The rules for every field in src/_data/site.json. `npm run check` reads the file
// against these, so a change that would break a page is caught before it goes live.
// Each rule has a label in plain words, used in the check's messages.
import { TILE_ICONS } from "./icons.mjs";

const text = (label, opts = {}) => ({ type: "text", label, ...opts });
const list = (label, item, opts = {}) => ({ type: "list", label, item, ...opts });
const group = (label, fields, opts = {}) => ({ type: "group", label, fields, ...opts });
const photo = (label) => ({ type: "photo", label });
const flag = (label) => ({ type: "flag", label, optional: true });
const paragraphs = (label, opts = {}) => list(label, text("Paragraph"), { min: 1, ...opts });

export const RULES = group("The site", {
  sample: flag("Preview note"),
  officialSite: text("Official site link", { pattern: [/^https:\/\//, "It should start with https://"] }),

  business: group("Business details", {
    name: text("Business name", { max: 40 }),
    kind: text("What she does", { max: 60 }),
    practitioner: text("Practitioner's name", { max: 40 }),
    phone: text("Phone number", { pattern: [/^\(\d{3}\) \d{3}-\d{4}$/, "Write it like (907) 244-1263"] }),
    email: text("Email", { pattern: [/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i, "It should look like name@example.com"] }),
    street: text("Street address"),
    city: text("City"),
    state: text("State", { pattern: [/^[A-Z]{2}$/, "Use the two-letter code, like AK"] }),
    zip: text("ZIP code", { pattern: [/^\d{5}$/, "Use the five-digit ZIP, like 99503"] }),
    description: text("Search engine description", { max: 160 }),
  }),

  home: group("Home page", {
    eyebrow: text("Small line above the headline", { max: 40 }),
    headline: text("Headline", { max: 60 }),
    intro: text("Intro", { max: 400 }),
    benefitsTitle: text("Benefits heading", { max: 50 }),
    benefits: list(
      "Benefit",
      group("Benefit", {
        icon: text("Icon", { oneOf: TILE_ICONS }),
        title: text("Title", { max: 28 }),
        text: text("Text", { max: 120 }),
      }),
      { min: 3, max: 9 },
    ),
    sessionTitle: text("Session heading", { max: 50 }),
    sessionIntro: text("Session intro", { max: 200 }),
    steps: list("Session step", group("Step", { title: text("Title", { max: 24 }), text: text("Text", { max: 180 }) }), { min: 3, max: 5 }),
    quote: text("Quote", { max: 260 }),
  }),

  services: list(
    "Service",
    group("Service", {
      name: text("Name", { max: 32 }),
      length: text("Length", { max: 40 }),
      price: text("Price", { pattern: [/^\$\d{1,3}(,\d{3})*(\.\d{2})?$/, "Write it like $150 or $1,400"] }),
      per: text("What the price is for", { max: 30 }),
      text: text("Text", { max: 140 }),
      featured: flag("Highlighted"),
    }),
    { min: 1, max: 6 },
  ),
  pricingNote: text("Pricing note", { max: 200 }),
  paymentNote: text("Payment note", { max: 200 }),

  aboutRolfing: group("About Rolfing page", {
    title: text("Title", { max: 40 }),
    lead: text("Opening paragraph"),
    paragraphs: paragraphs("Paragraphs"),
    benefitsTitle: text("List heading", { max: 50 }),
    benefits: list("List item", text("List item", { max: 120 }), { min: 1 }),
  }),

  tenSeries: group("Ten-Series page", {
    title: text("Title", { max: 40 }),
    lead: text("Opening paragraph"),
    paragraphs: paragraphs("Paragraphs"),
    units: list(
      "Part of the series",
      group("Part", {
        sessions: text("Sessions", { pattern: [/^Sessions? \d+( to \d+)?$/, "Write it like Sessions 1 to 3"] }),
        name: text("Name", { max: 24 }),
        summary: text("Summary", { max: 160 }),
        details: paragraphs("Details"),
      }),
      { min: 1, max: 4 },
    ),
    credit: text("Credit"),
    afterTitle: text("After the series heading", { max: 60 }),
    afterLead: text("After the series intro"),
    after: list("After the series item", text("Item"), { min: 1 }),
  }),

  faq: list("Question", group("Question", { q: text("Question", { max: 90 }), a: paragraphs("Answer") }), { min: 1 }),

  bio: group("Bio page", {
    title: text("Title", { max: 40 }),
    photo: photo("Photo"),
    photoAlt: text("Photo description", { max: 200 }),
    photoCredit: text("Photo credit", { optional: true }),
    short: text("Short bio for the home page", { max: 260 }),
    paragraphs: paragraphs("Paragraphs"),
    training: list("Training", text("Training", { max: 90 }), { min: 1 }),
  }),

  contact: group("Contact", {
    title: text("Heading", { max: 40 }),
    intro: text("Intro", { max: 200 }),
  }),

  giving: text("Giving note", { max: 160 }),

  photos: group("Photos", {
    hero: photo("Home page photo"),
    heroAlt: text("Home page photo description", { max: 200 }),
    heroCredit: text("Home page photo credit", { optional: true }),
  }),
});

// Leftovers from templates and drafts that should never go live.
export const FILLER = [
  [/lorem ipsum|dolor sit amet|aenean|quisque|mauris/i, "placeholder Latin text"],
  [/your custom text here|this block is invalid|add your text|sample text/i, "template filler text"],
  [/\bTODO\b|\bTBD\b|\bTK\b|\[\[|\]\]|XXX/, "a note left in, like TODO or [[ ]]"],
  [/\{\{|\{%|%\}|\}\}/, "{{ or {%, which the site reads as code"],
  [/<\/?[a-z][^>]*>/i, "HTML tags. Use **bold**, *italic* or [a link](https://...) instead"],
];
