# Changelog

All notable changes to Pickfox (formerly *DOM Picker für LLM*) are documented in this file.
Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) ·
Versioning: [Semantic Versioning](https://semver.org/).

## [0.3.0-beta] – 2026-12-10

Renamed to **Pickfox** and prepared for publishing on addons.mozilla.org.

### Changed

- **Renamed** from *DOM Picker für LLM* to **Pickfox** (repository `akaDeyve/pickfox`, npm
  package `pickfox`), part of the -fox family next to Lightfox and Loremfox.
- **Add-on ID** is now `pickfox@akadeyve.github.io` (was `dom-picker-llm@dave.dev`).
- **No more access to all websites:** the content script is injected on demand via
  `activeTab` + `scripting` when you click the toolbar button or press the shortcut, instead
  of running on every page. `host_permissions` and `content_scripts` were removed.
- `npm run check` = typecheck + build + `web-ext lint`.
- **Minimum Firefox version is now 142** (was 121): the first version that supports
  `data_collection_permissions` on desktop and Android, so AMO validates without warnings.

### Added

- `data_collection_permissions: none` and `homepage_url` in the manifest.
- `npm run package` (clean build → `web-ext-artifacts/pickfox-<version>.zip`),
  `npm run source` (source archive for AMO) and `npm run release` (check + both).
- `store/`: AMO listing texts (EN/DE) and notes for reviewers.

### Removed

- `npm test`, the `tests/` references and the `jsdom` dev dependency (the tests were deleted).
- `npm run sign` (publishing goes through the AMO upload, see README).

## [0.2.0-beta] – 2026-11-06

Rewrite in TypeScript with a simpler code base and the project layout of Lightfox.
The generated Markdown context is unchanged, except where noted under *Changed*.

### Added

- TypeScript sources (`src/background/`, `src/content/`, `src/shared/`), bundled by esbuild
  (`scripts/build.mjs`) into `dist/background.js` and `dist/content.js`.
- `npm` scripts: `build`, `dev`, `typecheck`, `test`, `lint`, `check`, `start`, `sign`, `icons`
  (`web-ext` for lint/run/sign).
- Smoke test of the context pipeline in jsdom (`tests/content-smoke.mjs`).
- English UI (default) next to German via `public/_locales/` (`browser.i18n`); typed keys in
  `src/shared/i18n.ts`.
- Icon generation script (`npm run icons`, sharp); icons now 16/32/48/64/128/512 px.
- `README.md` (English) and `README.de.md` (German), `CHANGELOG.md`, `LICENSE` (MIT).

### Changed

- Version set to `0.2.0` (beta); the manifest only allows numbers, so “beta” appears only in
  the README and this changelog.
- Generated HTML truncation comments are English (`svg (truncated)`, `HTML truncated`), like the
  rest of the Markdown context.
- Layout: `manifest.json` and `icons/` moved to `public/`; load `dist/manifest.json` in Firefox.
- The 10 classic scripts sharing `window.__domPickerLLM` are now ES modules bundled into one
  content script; `markdown.js` merged into `context.ts`, `dom.js` into `extract.ts`,
  `clipboard.js` into `picker.ts`.
- CSS rules are collected from every nested grouping rule (also `@layer`, `@container`), not
  only `@media`/`@supports`.
- The content script stores `lastCapture` in `browser.storage.local` itself (no message to the
  background any more).
- Toasts are translated (English or German, following the browser language).

### Removed

- Messages `start-picker`, `stop-picker`, `ping` and the double-load guard; only
  `toggle-picker` remains.
- Clipboard fallback via `document.execCommand('copy')`.
- Duplicate-rule detection, per-rule `try/catch` and the "(leer / nur Browser-Präfix)"
  placeholder for empty rules.
- Defensive checks that could not trigger (`instanceof Element`, `document.body` null checks,
  `isActive` checks inside listeners, storage error fallback).

## [0.1.0]

First version (shipped with manifest version `2.0.0`).

### Added

- Firefox MV3 extension: element picker (toolbar button, Alt+Shift+E), Markdown context with
  HTML, matching CSS rules, computed styles and visible text, copied to the clipboard.
