# UUM Ranger — Phase 3 Usability E-Portfolio

A simple static e-portfolio for the UUM Ranger Phase 3 usability-testing project. It presents the full study story — usability testing, UX findings, prototype iteration and the tested prototype — and is published with GitHub Pages.

**Live site:** <https://blackbutcher04.github.io/UUMRangerPhase3ePortfolio-dsh/>

No database, login, server, or build step is required.

## What is inside

| Section | What it shows |
|---|---|
| **01 Usability Testing** | Testing objectives, participants/users, tasks/scenarios, testing procedure, screenshots/photos, and observation notes |
| **02 UX Findings & Analysis** | Key observations, usability problems, supporting evidence, severity/priority, and UX implications |
| **03 Prototype Iteration** | Before → Finding → Design change → After, before/after screenshots, rationale with a design principle, and a reflection block with the five-user testing photo |
| **04 Phase 3 Endpoint** | The tested and iterated prototype, with a reserved embedded Figma prototype area |

## Three design directions

The same content can be shown in three layouts:

| Layout | Character | How to preview |
|---|---|---|
| **Signal** (default) | Dark research-dashboard hero, crisp evidence cards, strong scanning | `?layout=signal` |
| **Field Notes** | Warm paper, editorial serif type, sticky side index | `?layout=field-notes` |
| **Storyboard** | Bold rounded cards, playful evidence storytelling | `?layout=storyboard` |

Use the **Design** picker in the header, or add the query parameter above to any URL.

## Local preview

Because the scripts load local files with `fetch`-free JavaScript, opening `index.html` directly should work. A tiny local server gives the closest match to GitHub Pages:

```powershell
# from the repository root (any static server works)
python -m http.server 8080
# then open http://localhost:8080/
```

## How to update the content

Everything editable lives in **[assets/js/content.js](assets/js/content.js)**. That file is the content layer ("backend") for this no-server project.

1. Open `assets/js/content.js`.
2. Replace the bracketed demo copy `[like this]` with your real study details.
3. Keep the same field names; arrays can have more or fewer items.
4. Save and refresh the page.

Key places to edit:

| What you want to change | Field in `content.js` |
|---|---|
| Author, course, semester, date | `meta.author`, `meta.course`, `meta.date` |
| Portfolio title and hero copy | `hero` |
| Testing objectives | `usabilityTesting.objectives` |
| Participant cards | `usabilityTesting.participants` |
| Tasks / scenarios | `usabilityTesting.tasks` |
| Testing steps | `usabilityTesting.procedure` |
| Testing screenshots/photos | `usabilityTesting.media` |
| Observation notes | `usabilityTesting.observations` |
| Key observations | `findings.keyObservations` |
| Usability problems, evidence, severity/priority, implications | `findings.problems` |
| UX implications summary | `findings.implications` |
| Before/finding/change/after text, screenshots, rationale, design principle | `iteration.changes` |
| Reflection and five-user testing photo | `iteration.reflection*` |
| Phase 3 endpoint copy and Figma link | `endpoint` |
| Footer note / credit | `footer` |

### Severity and priority

Each problem in `findings.problems` has `severity` and `priority` values. The demo uses `"High"`, `"Medium"` and `"Low"` plus `"P1"`, `"P2"` and `"P3"`. High/Medium/Low values get matching colour accents automatically — keep those three labels (any capitalisation works).

### Images

Put your own screenshots and photos in `assets/images/` and update the matching paths in `content.js`, for example:

```js
beforeImage: "assets/images/my-before-screenshot.png",
afterImage: "assets/images/my-after-screenshot.png",
```

The demo images are labelled SVG placeholders so the layout can be previewed without real research data. Replace them before submitting. The five-user testing photo is used in the hero and in the reflection block; update `hero.image` and `iteration.reflectionImage` (and their alt/caption text).

### Figma prototype embed

1. Open your prototype in Figma and use **Share → Copy link**.
2. Paste the URL into `endpoint.figmaUrl` in `content.js`.
3. Refresh. The site validates the link and converts it into a Figma embed iframe.

When the field is empty (or not a Figma URL), the page shows a clearly labelled placeholder instead of a broken iframe. Only `https://` links on `figma.com`, `www.figma.com` or `embed.figma.com` are accepted.

### Lock the final design

You selected **Signal** as the final design. Other layouts remain available for comparison.

To publish the site with Signal only:

```js
defaultLayout: "signal",
showDesignSwitcher: false,
```

Set `showTemplateNotice: false` once all demo copy and placeholder images have been replaced.

## Files

```text
index.html
assets/
  css/styles.css       shared styling + Signal / Field Notes / Storyboard layouts
  js/content.js        editable content, figures, severity, Figma URL, design settings
  js/app.js            renderer, layout switch, active navigation, Figma embed
  images/              replaceable SVG placeholder artwork + favicon
PROJECT.md             living project reference and progress log
.nojekyll              tells GitHub Pages to publish the files as-is
```

## Publishing

GitHub Pages is configured to serve the `main` branch root. A push to `main` updates the live site.

```powershell
git add .
git commit -m "Update e-portfolio content"
git push
```

This repository follows the project's Git rule: one annotated version tag per commit. The initial baseline is `v0.1.0`. For later changes, push a new commit and tag together:

```powershell
git tag -a v0.1.1 -m "Update e-portfolio content"
git push --follow-tags
```
