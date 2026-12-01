// settings.js
// Globale Anzeige-Einstellungen (Abspieltempo, unwichtige Teile ausgrauen),
// gespeichert in localStorage und auf alle <twisty-player> angewendet.

const STORAGE_KEY = 'cfop-trainer-settings-v1';
export const TEMPO_OPTIONS = [0.5, 0.75, 1, 1.5, 2];
const DEFAULTS = Object.freeze({ tempo: 1, focus: true });

const listeners = new Set();
let current = load();

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return {
      tempo: TEMPO_OPTIONS.includes(parsed.tempo) ? parsed.tempo : DEFAULTS.tempo,
      focus: typeof parsed.focus === 'boolean' ? parsed.focus : DEFAULTS.focus,
    };
  } catch {
    return { ...DEFAULTS };
  }
}

export function getSettings() {
  return { ...current };
}

export function updateSettings(patch) {
  current = { ...current, ...patch };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch (err) {
    console.warn('Konnte Einstellungen nicht speichern.', err);
  }
  listeners.forEach((fn) => fn(getSettings()));
}

export function onSettingsChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
