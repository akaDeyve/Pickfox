<p align="center">
  <img src="public/icons/icon.svg" width="120" alt="Pickfox-Logo: ein Browserfenster mit ausgewähltem Element und Mauszeiger">
</p>

<h1 align="center">Pickfox</h1>

<p align="center"><a href="README.md">English</a> · <b>Deutsch</b></p>

## Techstack

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Firefox 142+](https://img.shields.io/badge/Firefox-142%2B-FF7139?logo=firefoxbrowser&logoColor=white)
![Manifest V3](https://img.shields.io/badge/manifest-v3-blue)
![esbuild](https://img.shields.io/badge/esbuild-FFCF00?logo=esbuild&logoColor=black)

## Version

**0.3.0** (beta) · [Changelog](CHANGELOG.md)

## Beschreibung

Element in Firefox anklicken und den Kontext ins LLM einfügen. Starte den Picker über das Toolbar-Icon
oder <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> und klick ein Element an: Pickfox kopiert HTML,
passende CSS-Regeln, Computed Styles und sichtbaren Text als Markdown in die Zwischenablage.

**Datenschutz:** keine Netzwerkanfragen, keine Datenerhebung.

Lizenz: [MIT](LICENSE)

## Screenshots

<p align="center">
  <img src="docs/screenshot.png" width="640" alt="Pickfox hebt eine Produktkarte auf einer Demoseite hervor">
  <br><sub>Picker auf einer Demoseite (englische Ansicht)</sub>
</p>

## Schnellstart

```bash
npm install
npm start          # bauen + Firefox mit der Extension starten
```

Oder nach `npm run build` manuell laden: `about:debugging` → **Dieser Firefox** → **Temporäres Add-on laden** →
`dist/manifest.json`. Nach jedem Build dort auf **Neu laden** klicken.

| Befehl | Beschreibung |
| --- | --- |
| `npm run dev` | Build im Watch-Modus |
| `npm run check` | Typecheck + Build + `web-ext lint` |
| `npm run icons` | PNG-Icons aus `public/icons/icon.svg` neu erzeugen |
| `npm run release` | Prüfen, dann AMO-Paket und Quellcode-Archiv bauen |

## Benutzung

1. Klick auf das Toolbar-Icon oder drück <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> (<kbd>Esc</kbd> beendet den Picker).
2. Klick ein Element an und füg den Kontext in deinen LLM-Chat ein.

## Optionen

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

## Codestruktur

```mermaid
flowchart LR
    bg["src/background/main.ts<br/>toolbar click, shortcut"] -->|inject + toggle-picker| main["src/content/main.ts"]
    main --> picker["picker.ts<br/>hover + click"]
    picker --> ui["ui.ts<br/>overlay, toasts"]
    picker --> context["context.ts<br/>builds Markdown"]
    context --> extract["extract.ts<br/>HTML, CSS, styles"]
    context --> settings["settings.ts"]
    ui --> extract
    shared["src/shared/<br/>messages · i18n"] -.-> bg
    shared -.-> main
    shared -.-> picker
```
