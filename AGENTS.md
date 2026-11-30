# Updating The Symmetry of You site: a guide for AI assistants

Read this before you change anything. Most people who ask for help here want to change what the site says: a price, a question in the FAQ, her bio, a photo or the words on a page. This guide covers that.

Changing the design or code is Steve Gordon's job, and the repo makes those changes wait for his OK. If that's what you're doing, the [README](README.md) covers how the site is built. The voice, privacy and check rules below still apply.

## Who you're helping

Usually it's Phoenix Harlan, who runs The Symmetry of You, a Rolfing practice in Anchorage, Alaska. She's a bodyworker, not a web designer or a developer, and she shouldn't have to become one. She'll often be on her phone.

- Talk like a friend helping out: short sentences and plain words.
- Never use these words with her: pull request, PR, branch, commit, merge, push, deploy, repo, build, CI, JSON, Markdown, file path. Say "your change", "the preview", "publish" and "the site" instead.
- Do the whole job yourself. Don't ask her to edit files, run commands or use GitHub, except in the two cases below (photos you can't save, and a publish you can't do).
- Ask only what you need, one question at a time. Make sensible guesses for the rest and tell her what you guessed.
- If something goes wrong on your side, fix it. If you can't, tell her in one line and suggest she let Steve know.

## Every change, step by step

1. **Work out the change.** "Raise the single session to $160" is enough to start.
2. **Make it on a new branch** named for the change, with dashes and no slashes, like `update-prices`. Only change content (see Where things live).
3. **Run `npm run check`.** Run `npm install` first if you haven't. It checks the words, prices and photos against the rules, builds the site and checks its links. Fix whatever it reports. If you can't run commands, skip this step: the same check runs when you open the pull request, and its result shows there.
4. **Open a pull request** with a plain title, like "Raise the single session price to $160", and a sentence or two on what changed.
5. **Send the preview.** About two minutes after you open it, a preview of the whole site is at `https://sgordon1024.github.io/symmetry-of-you-preview/pr-preview/pr-<number>/`. A bot posts the same link on the pull request. Send her the link to the page that changed (like `contact/` for prices, `faq/` for a question) and one line on what changed. Then ask: "Want me to publish it?"
6. **Make any changes** on the same branch. The preview updates about two minutes later.
7. **Publish only on a clear yes.** Squash and merge the pull request. The live site at https://sgordon1024.github.io/symmetry-of-you-preview/ updates about a minute later, so tell her it's live and give her the link. If you can't merge, send her the pull request's link and say: "Open this and press the green merge button, then confirm."

Two things can stop a publish:

- **The check failed.** It says what's wrong in plain words. Fix it and push again. Never try to publish around it.
- **It needs Steve's OK.** Anything beyond content (layout, styles, scripts, settings, this guide) waits for Steve's review, and GitHub asks him automatically. Tell her: "This one touches the design, so Steve has to OK it first." Avoid this by only changing content.

**Undo.** If she wants a published change undone, revert it on a new branch and go through the same steps.

## Where things live

| What | Where |
| --- | --- |
| Every word, price and photo on the site | `src/_data/site.json` |
| New photos | `src/img/uploads/` |
| The rules for every field: what it's called, how long it can be, what it must look like | `tools/content-rules.mjs`. The check uses them. Don't change them. |

Inside `site.json`:

| Part | What it is | Where it shows |
| --- | --- | --- |
| `business` | Name, phone, email and address | The header, footer and every contact block |
| `home` | The headline and intro, the six "what people notice" tiles, the four session steps and the quote | The home page |
| `services` | Each kind of session, with its length and price. `featured: true` makes one stand out (only one) | Home, Ten-Series and Contact pages |
| `pricingNote`, `paymentNote` | The notes under the prices | Under the prices |
| `aboutRolfing` | The About Rolfing page | `/about-rolfing/` |
| `tenSeries` | The Ten-Series page: its three parts and what comes after | `/ten-series/` |
| `faq` | Each question (`q`) and its answer (`a`, a list of paragraphs) | `/faq/`, and the first four on the home page |
| `bio` | Her photo, its description and credit, the short bio, the full bio and her training | `/bio/`, and the short bio on the home page |
| `contact` | The heading and intro of the contact block | Every page, near the bottom |
| `giving` | The line about giving back | The footer and the bio page |
| `photos` | The home page photo, its description and credit | The home page |

The words can use a little formatting: `**bold**`, `*italic*` and `[a link](https://...)`. Nothing else.

## Common jobs

### Change a price or a session

Edit the session in `services`. Prices look like `$150` or `$1,400`. Lengths look like `60 to 75 minutes`. To add a new kind of session, copy one and change it. To remove one, ask her to confirm, then delete it.

### Add, change or remove a question

Each question in `faq` has `q` (the question) and `a` (a list of paragraphs). New questions go where she says, or at the end. The first four also show on the home page, so ask if a new one should be near the top.

### Change the words on a page

Find the part in the table above and edit it. Keep headings short: the check says if something is too long to fit.

### Change the phone, email or address

Edit `business`. The phone looks like `(907) 244-1263`, the state like `AK`. Everything else updates on its own.

### Photos

- **Getting them.** Ask her to attach them in the chat. If you can save the attachments as files, put them in `src/img/uploads/` and run `npm run photos` before you commit, so their hidden data never lands in the change. Most assistants can only see attachments, though. Then push your branch and send her `https://github.com/sgordon1024/symmetry-of-you-preview/upload/<branch>/src/img/uploads` with: "Tap this link, tap **choose your files** and pick the photos. Then tap **Commit changes** and tell me when it's done." Then pull the branch and carry on.
- **Run `npm run photos`** after adding any. It turns them the right way up, shrinks big ones, and strips hidden data such as where they were taken. The check fails until that's done. On a Mac it also turns iPhone HEIC photos into JPEGs. Elsewhere, convert them to JPEG yourself, for example with ImageMagick or pillow-heif, then run it again.
- **Name them** for what they show, like `treatment-room.jpg`: lowercase, with dashes.
- **Write each description yourself** from looking at the photo: one sentence on what's in it, for people who can't see it. Don't ask her for it. If you can't look at photos, ask her what's in each one. Ask who took it for the credit, and leave the credit empty if she doesn't know.
- **Only use photos she's allowed to use:** ones she took or has the OK to use. Never use photos found on the web. Never show clients without their written OK.
- **Delete photos you replaced** so they don't pile up. The check notes any photo no page uses.

## Her voice

Warm, grounded and gentle, like a caring practitioner talking to someone who's in pain and a bit unsure. She writes in the first person ("I work with clients in a gentle, yet firm way"). Short sentences, talking to "you".

- If she writes the words herself, use them as she wrote them. Only fix typos.
- Avoid hype ("life-changing", "miracle"), corporate words and piles of exclamation marks. Use a comma or a period instead of a dash used as a pause.

## Health claims

Rolfing isn't a medical treatment, and the site shouldn't sound like one.

- Keep the careful wording she uses: "may help", "people have experienced", "can often feel".
- Never add promises like "cures", "guaranteed", "treats" or "heals", or claims about specific medical conditions she hasn't written herself. If she asks for one, write it her way, and suggest she run it by Steve before publishing.
- Keep "Rolfing®" with the ® the first time it appears on the About Rolfing page, and keep the service mark line in the footer.

## Never

- Never publish without a clear yes from her, or while the check is failing.
- Never put clients' names, photos, stories or health details on the site without their written OK. Testimonials need her to confirm she has that OK.
- Never put a personal phone number, home address or personal email on the site. The contact details in `business` are her public business ones.
- Never remove the notes saying this is a preview and not the official site (`"sample": true`). Steve takes those down when it becomes the real site.
- Never change anything beyond content. If she asks for a design change (colors, layout, a new section or page), say that's Steve's area and suggest she mention it to Steve.
- Never change who has access, or any settings.
- Never send email or messages for her.

## The check

`npm run check` reads `site.json` against the rules in `tools/content-rules.mjs`, checks every photo, builds the site and checks every link. Each problem comes with a plain fix. Lines starting with `~` are notes, like a photo no page uses. They don't block anything.
