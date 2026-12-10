# AMO listing – Pickfox

Copy these into the fields on addons.mozilla.org (Developer Hub → Edit Product Page).

| Field | Value |
| --- | --- |
| Name | `Pickfox – DOM Context for LLMs` |
| Add-on URL (slug) | `pickfox` |
| Categories | Web Development |
| Homepage | https://github.com/akaDeyve/pickfox |
| Support site | https://github.com/akaDeyve/pickfox/issues |
| License | MIT |
| Privacy policy | not needed: no data is collected or sent (`data_collection_permissions: none`) |
| Source code | required (minified bundles), see [reviewer-notes.md](reviewer-notes.md) |

## English (en-US)

### Summary (max. 250 characters)

Pick any element on a page and copy its HTML, matching CSS rules, computed styles and visible
text as a compact Markdown prompt for your LLM or AI coding assistant.

### Description

Like the element selector in VS Code, but for any web page.

**How to use**
• Click the toolbar button or press Alt+Shift+E
• Hover an element: it gets highlighted with its tag and classes
• Click it: Pickfox builds the context and copies it to the clipboard
• Paste it into your AI chat with Ctrl+V

**What gets copied (Markdown)**
• Page title, URL and a unique CSS selector for the element
• Cleaned HTML of the element (length-limited)
• The authored CSS rules that match it, including @media / @supports / @layer
• An excerpt of the computed styles
• The visible text

**Privacy**
Pickfox makes no network requests and collects no data. It only touches a page after you click
its button or press the shortcut, so it doesn't need access to all websites.

Open source (MIT): https://github.com/akaDeyve/pickfox

## Deutsch (de)

### Zusammenfassung (max. 250 Zeichen)

Element auf einer Webseite anklicken und HTML, passende CSS-Regeln, Computed Styles und
sichtbaren Text als kompakten Markdown-Prompt für dein LLM oder deinen KI-Coding-Assistenten
kopieren.

### Beschreibung

Wie der Element-Selector in VS Code, aber für jede Webseite.

**So geht's**
• Toolbar-Icon klicken oder Alt+Shift+E drücken
• Element anfahren: Es wird mit Tag und Klassen markiert
• Klicken: Pickfox erzeugt den Kontext und kopiert ihn in die Zwischenablage
• Mit Strg+V in den KI-Chat einfügen

**Was kopiert wird (Markdown)**
• Seitentitel, URL und ein eindeutiger CSS-Selektor für das Element
• Bereinigtes HTML des Elements (in der Länge begrenzt)
• Die passenden CSS-Regeln aus den Stylesheets, inkl. @media / @supports / @layer
• Ein Auszug der Computed Styles
• Der sichtbare Text

**Datenschutz**
Pickfox stellt keine Netzwerkanfragen und erhebt keine Daten. Die Extension greift erst auf
eine Seite zu, wenn du das Icon klickst oder den Shortcut drückst, und braucht daher keinen
Zugriff auf alle Websites.

Open Source (MIT): https://github.com/akaDeyve/pickfox

## Screenshots (TODO)

AMO shows screenshots at 1280×800 (min. 1000×750). Suggested:

1. Picker active on a page: highlight box and tag/class label
2. The "Context copied ✓" toast
3. The pasted Markdown context in an AI chat
