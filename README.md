<p align="center">
  <img src="public/icons/icon.svg" width="120" alt="Pickfox logo: a browser window with a selected element and a mouse pointer">
</p>

<h1 align="center">Pickfox</h1>

<p align="center"><b>English</b> · <a href="README.de.md">Deutsch</a></p>

## Tech stack

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Firefox 142+](https://img.shields.io/badge/Firefox-142%2B-FF7139?logo=firefoxbrowser&logoColor=white)
![Manifest V3](https://img.shields.io/badge/manifest-v3-blue)
![esbuild](https://img.shields.io/badge/esbuild-FFCF00?logo=esbuild&logoColor=black)

## Version

**0.3.0** (beta) · [Changelog](CHANGELOG.md)

## Description

Pick an element in Firefox and paste its context into your LLM. Start the picker with the toolbar
button or <kbd>Alt</kbd>+<kbd>Shift</kbd>+<kbd>E</kbd> and click an element: Pickfox copies its HTML,
matching CSS rules, computed styles and visible text to the clipboard as Markdown.

**Privacy:** no network requests, no data collection.

Build and start: `npm install`, then `npm start` opens Firefox with the extension.

License: [MIT](LICENSE)

## Screenshots

<p align="center">
  <img src="docs/screenshot.png" width="640" alt="Pickfox highlighting a product card on a demo page">
  <br><sub>Picker on a demo page</sub>
</p>

## Code structure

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
