# Notes to reviewer – Pickfox

Paste the section below into "Notes to Reviewer" when uploading a version.

---

**Build from source**

The uploaded package is built from the attached source archive with esbuild (bundled + minified).

- Tested on: Windows 11, Node.js 26.14, npm 11.21 (any OS with Node.js ≥ 20.19 works)
- Commands, run in the root of the source archive:
  1. `npm ci`
  2. `npm run build`
- Output: `dist/` (exactly the content of the uploaded package). `scripts/build.mjs` copies
  `public/` (manifest, locales, icons) and bundles `src/background/main.ts` → `background.js`
  and `src/content/main.ts` → `content.js`.

**Third-party code:** none at runtime (dev dependencies only: esbuild, TypeScript, web-ext, sharp).

**Permissions**

- `activeTab` + `scripting`: when the user clicks the toolbar button or presses the shortcut
  (Alt+Shift+E), `content.js` is injected into the active tab to run the element picker.
  There are no static content scripts and no host permissions.
- `clipboardWrite`: copies the generated Markdown context of the picked element.
- `storage`: local settings and the last generated context (`storage.local`, never sent anywhere).

**Data:** no network requests, no remote code, no data collection (`data_collection_permissions: none`).

**How to test**

1. Open any https page, e.g. https://developer.mozilla.org/
2. Click the toolbar button (or Alt+Shift+E), hover an element, click it
3. A toast says "Context copied ✓"; paste the clipboard into a text editor
