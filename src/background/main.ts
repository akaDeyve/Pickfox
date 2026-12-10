/**
 * Background (MV3 Event-Page): Toolbar-Klick und Shortcut (Alt+Shift+E)
 * schalten den Picker im aktiven Tab an/aus.
 *
 * Das Content-Script wird erst bei Bedarf injiziert (activeTab + scripting), nicht auf jeder
 * Seite: Antwortet der Tab nicht auf TOGGLE_PICKER, läuft dort noch kein Content-Script.
 * So braucht die Extension keine Host-Berechtigung für alle Websites.
 */

import { TOGGLE_PICKER } from '../shared/messages';

async function togglePicker(tab?: browser.tabs.Tab): Promise<void> {
  const tabId = tab?.id ?? (await browser.tabs.query({ active: true, currentWindow: true }))[0]?.id;
  if (tabId === undefined) return;
  try {
    await browser.tabs.sendMessage(tabId, TOGGLE_PICKER);
  } catch {
    // Noch nicht injiziert → jetzt injizieren. Auf about:-Seiten, addons.mozilla.org usw.
    // ist das nicht erlaubt – Fehler ignorieren.
    try {
      await browser.scripting.executeScript({ target: { tabId }, files: ['content.js'] });
      await browser.tabs.sendMessage(tabId, TOGGLE_PICKER);
    } catch {
      /* Seite erlaubt keine Content-Scripts */
    }
  }
}

browser.action.onClicked.addListener((tab) => togglePicker(tab));
browser.commands.onCommand.addListener((command) => {
  if (command === 'pick-element') togglePicker();
});
