# UUM Ranger — Phase 3 E-Portfolio

Living project reference for the Phase 3 usability-testing e-portfolio.

## Purpose

A simple static e-portfolio that presents:

1. **Usability Testing** — objectives, participants, tasks/scenarios, procedure,
   screenshots/photos, and observation notes.
2. **UX Findings & Analysis** — key observations, usability problems, supporting
   evidence, severity/priority, and UX implications.
3. **Prototype Iteration** — before → finding → design change → after, revised
   screenshots, rationale/design principles, and a user-reflection block with the
   five-user testing photo.
4. **Phase 3 Endpoint** — the tested and iterated prototype, with a reserved
   embedded Figma prototype area.

The site is published through GitHub Pages. There is no database, login, server
code, or installer.

## Stack and structure

- Plain HTML, CSS and JavaScript — no build step and no external dependencies.
- `index.html` — semantic page shell and `noscript` fallback.
- `assets/js/content.js` — the single editable content layer (copy, figures,
  severity values, image paths, Figma URL and design settings).
- `assets/js/app.js` — renders the content, handles the design switch, active
  navigation and the Figma embed conversion.
- `assets/css/styles.css` — shared components plus three layout modes.
- `assets/images/` — replaceable SVG placeholder artwork (plus `favicon.svg`).

## Design directions

| Id | Name | Character |
|---|---|---|
| `signal` | **Signal** (default, selected by user) | Dark research-dashboard hero, crisp cards, evidence-first scanning |
| `field-notes` | Field Notes | Editorial paper layout, serif type, sticky side index |
| `storyboard` | Storyboard | Warm rounded cards, playful evidence flow, narrative feel |

Layouts are selected with `?layout=signal`, `?layout=field-notes` or
`?layout=storyboard`, or from the header design picker. Change `defaultLayout`
and `showDesignSwitcher` in `content.js` to lock the final design.

## Milestones

| Milestone | Scope | Status |
|---|---|---|
| M0 | Intake, plan and approval | Done — approved with Signal as the chosen design |
| M1 | Build static e-portfolio, content layer, three layouts, placeholders | Done |
| M2 | Local verification: syntax, links, content checks, screenshots at desktop and mobile widths | Done |
| M3 | Commit baseline, tag `v0.1.0`, push and publish via GitHub Pages | Done — published at https://blackbutcher04.github.io/UUMRangerPhase3ePortfolio-dsh/ |

## Decisions

- No database, login, admin panel or installer because the site is static and public.
- All visitor-facing copy and graphic paths live in `assets/js/content.js`; the
  "backend" editing surface for this no-server project is that file.
- Signal is the default and final design; Field Notes and Storyboard remain
  available as previews so the three suggested layouts can still be compared.
- Missing research evidence, photos and the Figma URL ship as clearly labeled demo
  copy/placeholders. No real participants, observations or findings are invented.
- Figma embed URLs are validated and converted into an embed URL; an empty or
  invalid value shows a clear placeholder instead of a broken iframe.
- The Phase 3 endpoint embeds the myPlanner prototype from its `/proto/` share
  URL. Direct `embed.figma.com` URLs are passed through unchanged; other Figma
  share URLs are converted to the standard embed URL.
- GitHub Pages is enabled from the `main` branch root with `.nojekyll`. No Actions
  workflow file is added because the current GitHub token lacks `workflow` scope.
- The site is self-contained: no external font, script, stylesheet or analytics
  dependency.

## Open questions / content to replace before submission

- Team/author names, course code, semester and date.
- Real testing objectives, participants (anonymised), tasks, procedure notes and
  observation notes.
- Real usability problems, supporting evidence, severity/priority values and UX
  implications.
- Five-user testing photo, testing session photos/screenshots, before/after
  prototype screenshots.
- Set `meta.showTemplateNotice` to `false` after replacing the demo content.

## Verification

- `node --check assets/js/content.js` and `node --check assets/js/app.js`.
- Local HTTP smoke check of the home page, all three layout queries, the CSS/JS
  files and all eight SVG assets — 15 URLs returned HTTP 200.
- Headless Chrome/CDP render checks at 1440px desktop and 390px/360px mobile:
  all layouts render, required sections and fields are present, no page-level
  horizontal overflow, and no console or page errors.
- Rendered DOM check: required section headings present, no `undefined`, `NaN`
  or `[object Object]` values, and all images loaded after becoming visible.
- Git tag `v0.1.1` points at the pushed commit; the live GitHub Pages endpoint
  returns HTTP 200 and renders the embedded Figma prototype.

## Progress log

| Date | Change | Files | Verification | Notes |
|---|---|---|---|---|
| 2026-12-18 | Kickoff plan created and approved; Signal selected as the design | — | Plan approved by user | Repository was empty; GitHub Pages not yet enabled |
| 2026-12-18 | Built the static e-portfolio, editable content layer, three layouts and placeholder artwork | `index.html`, `assets/**`, `README.md` | `node --check` passes for both scripts; browser render succeeds | All demo research content and placeholders are clearly labelled |
| 2026-12-18 | Completed local cross-layout and responsive verification | `assets/css/styles.css` | Desktop/mobile checks pass; 15 HTTP 200 responses; no page-level overflow; no console errors | Fixed low-contrast Storyboard reflection caption found during visual review |
| 2026-12-18 | Prepared the `v0.1.0` release baseline | Project files | Working tree ready for `git add`, commit and annotated tag | Push and branch-based GitHub Pages enablement are next under the approved plan |
| 2026-12-19 | Embedded the myPlanner prototype in the Phase 3 endpoint; made direct `embed.figma.com` links pass through unchanged | `assets/js/content.js`, `assets/js/app.js` | Local iframe, CTA and URL-resolver checks pass; `v0.1.1` release prepared | The Figma file itself was not modified |
