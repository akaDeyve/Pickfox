<p align="center">
  <img src="public/icons/icon.svg" width="120" alt="Pickfox-Logo: ein Browserfenster mit markiertem Element und Mauszeiger">
</p>

<h1 align="center">Pickfox</h1>

<p align="center">
  <b>Element in Firefox anklicken, Kontext ins LLM einfügen.</b><br>
  HTML · Passende CSS-Regeln · Computed Styles · Sichtbarer Text
</p>

<p align="center">
  <img alt="Version 0.3.0 Beta" src="https://img.shields.io/badge/version-0.3.0--beta-orange">
  <img alt="Firefox 142+" src="https://img.shields.io/badge/Firefox-142%2B-FF7139?logo=firefoxbrowser&logoColor=white">
  <img alt="Manifest V3" src="https://img.shields.io/badge/manifest-v3-blue">
  <img alt="Sprachen: Englisch, Deutsch" src="https://img.shields.io/badge/i18n-EN%20%7C%20DE-informational">
  <a href="LICENSE"><img alt="Lizenz: MIT" src="https://img.shields.io/badge/license-MIT-green"></a>
</p>

<p align="center"><a href="README.md">English</a> · <b>Deutsch</b></p>

Wie der Element-Selector in VS Code: Element im Browser anfahren, anklicken – Pickfox
erzeugt daraus einen kompakten Kontext (HTML, passende CSS-Regeln, Computed Styles, Text),
kopiert ihn in die Zwischenablage und ist damit direkt als LLM-Prompt nutzbar. **Kein Popup** –
Steuerung läuft komplett über Toolbar-Icon und Shortcut. Die Texte folgen der Browsersprache
(Englisch oder Deutsch).

**Datenschutz:** keine Netzwerkanfragen, keine Datenerhebung. Pickfox greift erst auf eine
Seite zu, wenn du das Icon klickst oder den Shortcut drückst (`activeTab`), und braucht daher
keinen „Zugriff auf alle Websites“.

> **Beta:** Der Kernablauf funktioniert; Sonderfälle sind bewusst minimal behandelt.

Teil der **-fox**-Familie kleiner Firefox-Entwicklerwerkzeuge:
[Lightfox](https://github.com/akaDeyve/lightfox) (Seiten-Audits) ·
**Pickfox** (DOM-Kontext für LLMs) ·
[Loremfox](https://github.com/akaDeyve/loremfox) (Lorem Ipsum & Testdaten).

## Schnellstart

```bash
npm install
npm run build      # → dist/
npm start          # bauen + Firefox mit der Extension starten (web-ext)
```

Oder manuell laden: `about:debugging` → **Dieser Firefox** → **Temporäres Add-on laden** →
`dist/manifest.json`. Nach jedem Build dort auf **Neu laden** klicken.

| Befehl | Beschreibung |
| --- | --- |
| `npm run dev` | Build im Watch-Modus |
| `npm run check` | Typecheck + Build + `web-ext lint` |
| `npm run icons` | PNG-Icons aus `public/icons/icon.svg` neu erzeugen |
| `npm run release` | Prüfen, dann AMO-Paket und Quellcode-Archiv bauen (siehe [Veröffentlichen](#veröffentlichen-auf-addonsmozillaorg)) |

## Benutzung

- **Toolbar-Icon klicken** oder **Alt+Shift+E** → Picker startet
  (erneut klicken / Shortcut / **Esc** beendet ihn)
- Element anfahren → blaue Markierung mit Tag-/Klassen-Label
- **Klick** übernimmt: Kontext wird erzeugt und in die Zwischenablage kopiert (Toast bestätigt)
- Mit Strg+V in den LLM-Chat einfügen – fertig

## Funktionsweise

```mermaid
sequenceDiagram
    participant B as Background
    participant C as Content-Script
    participant U as Nutzer
    U->>B: Toolbar-Klick / Alt+Shift+E
    B->>C: toggle-picker (beim ersten Mal auf einer Seite: content.js injizieren, dann umschalten)
    U->>C: Hover (Markierung) · Klick
    C->>C: buildContext → Markdown
    C->>U: Zwischenablage + Toast
```

```text
src/
  background/   Event-Page: Toolbar-Klick + Shortcut → bei Bedarf injizieren + toggle-picker
  content/      Content-Script: picker.ts · ui.ts (Overlay, Toasts) · context.ts (Markdown)
                extract.ts (Selector, HTML, CSS-Regeln, Computed Styles) · settings.ts
  shared/       messages.ts · i18n.ts (browser.i18n, typisierte Schlüssel)
public/         manifest.json · _locales/ (en, de) · icons/
scripts/        build.mjs (esbuild → 2 IIFE-Bundles) · build-icons.mjs
store/          AMO-Listing-Texte (EN/DE) · Hinweise für AMO-Reviewer
```

Regel: `content/` und `background/` importieren nur aus `shared/`, nie voneinander.

### Erzeugter Kontext (Markdown)

Siehe [README.md](README.md#generated-context-markdown) – die Ausgabe ist immer Englisch,
damit sie in jedem LLM-Prompt gleich aussieht.

### Optionen (ohne UI)

Standardmäßig ist alles aktiviert. Anpassen lässt es sich in der Konsole des Add-ons
(`about:debugging` → **Untersuchen** → Konsole):

```js
browser.storage.local.set({ settings: {
  includeCssRules: true,   // autorierte CSS-Regeln aus Stylesheets
  includeComputed: true,   // Computed-Styles-Auszug
  includeAncestors: true,  // Ancestor-Kette
  maxHtmlChars: 6000,      // Limit für outerHTML
  maxTextChars: 800,       // Limit für sichtbaren Text
}})
```

Der zuletzt erzeugte Kontext liegt außerdem unter `browser.storage.local.get('lastCapture')`.

## Grenzen

- Fremde Stylesheets ohne CORS (CDN ohne `crossorigin`) sind nicht lesbar – deren Regeln
  fehlen, Computed Styles decken das größtenteils ab.
- Shadow-DOM wird nicht durchdrungen (Picker stoppt am Shadow-Host).
- iframes werden nicht unterstützt (das Content-Script läuft nur im Top-Frame).
- Auf `about:`-Seiten und addons.mozilla.org erlaubt Firefox keine Extensions; dort passiert nichts.

## Veröffentlichen auf addons.mozilla.org

```bash
npm ci
npm run release    # Typecheck + Build + Lint → web-ext-artifacts/pickfox-<version>.zip
                   #                          + web-ext-artifacts/pickfox-source.zip
```

Die Bundles sind minifiziert, deshalb verlangt AMO zusätzlich den Quellcode: `pickfox-<version>.zip`
als Add-on hochladen, `pickfox-source.zip` (ein `git archive` von `HEAD`, also vorher committen)
als Quellcode. Listing-Texte und Hinweise für Reviewer liegen in [`store/`](store/).

Änderungen: [CHANGELOG.md](CHANGELOG.md) · Lizenz: [MIT](LICENSE)
