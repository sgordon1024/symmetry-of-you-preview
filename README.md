# The Symmetry of You: redesign preview

A redesign preview for The Symmetry of You, Phoenix Harlan's Rolfing practice in Anchorage, Alaska, built so she can update it through any AI assistant. **It isn't the official site yet.** That's [thesymmetryofyou.com](https://thesymmetryofyou.com).

- **Live:** https://sgordon1024.github.io/symmetry-of-you-preview/
- **Updating the site?** Start with [How to update your site](HOW-TO-UPDATE.md). AI assistants read [AGENTS.md](AGENTS.md) first.

## How editing works

Phoenix tells an assistant that can work on GitHub (Claude, Codex, Copilot and the like) what she wants. It follows [AGENTS.md](AGENTS.md): makes the change on a branch, runs `npm run check`, opens a pull request, sends her the preview link and publishes when she says so. `CLAUDE.md` and `GEMINI.md` point those tools at the same guide.

**Who can publish what.** `main` only takes pull requests, and only once the **check** passes. Content (`src/_data/site.json` and photos in `src/img/`) can go live on that alone. Anything else needs Steve's review ([CODEOWNERS](.github/CODEOWNERS)), and GitHub asks him automatically. Steve's own code changes go in with an admin merge (`gh pr merge --admin`).

## What's where

| Path | What it is |
| --- | --- |
| `src/_data/site.json` | Every word, price and photo on the site |
| `src/index.njk` | The home page: hero, what people notice, a session, the quote, prices, Meet Phoenix, questions, contact |
| `src/about-rolfing.njk`, `ten-series.njk`, `faq.njk`, `bio.njk`, `contact.njk` | The other pages |
| `src/redirects.njk` | Sends the old Squarespace addresses (`/welcome`, `/about-rolfing-1`, `/new-page`) to their new pages |
| `src/_includes/` | The page layout and shared blocks (prices, questions, contact) |
| `src/assets/site.css`, `site.js` | The design, and the phone menu |
| `src/img/` | Photos. `phoenix-harlan.jpg` and `eucalyptus.jpg` come from her current site; new ones go in `uploads/` |
| `tools/content-rules.mjs` | The rules for every field in `site.json`, used by the check |
| `tools/check.mjs`, `links.mjs` | `npm run check`: content and photo rules in plain words, then the build, then a link check |
| `tools/photos.mjs`, `photo-rules.mjs` | `npm run photos`: gets new photos ready (upright, at most 2000px and 1 MB, no location data, HEIC to JPEG on a Mac). Same as the LSSQ site |
| `tools/icons.mjs` | The line icons and the mark (two mirrored leaves on a midline) |
| `.github/workflows/` | `deploy.yml` puts `main` live; `preview.yml` builds a preview of every pull request; `check.yml` runs `npm run check` on every pull request |
| `.github/CODEOWNERS` | Which changes need Steve's review (anything beyond content) |

## Design

Birch cream, spruce green and a touch of fireweed pink, in light and dark. Headings in Instrument Serif, text in Figtree. Photos sit in arches, a quiet, symmetrical frame. The words are Phoenix's, from her current site, with typos fixed.

## Run it locally

```bash
npm install
npm start
```

Before opening a pull request:

```bash
npm run check
```

## Going live on her own domain

When Phoenix is ready: set `"sample": false` in `site.json`, point thesymmetryofyou.com at GitHub Pages (a `CNAME` file and her DNS), set `PATH_PREFIX` to `/` in `deploy.yml`, and update the links in AGENTS.md.
