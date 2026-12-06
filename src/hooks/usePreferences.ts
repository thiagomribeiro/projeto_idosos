import { useCallback, useEffect, useSyncExternalStore } from 'react';

const FONT_KEY = 'pref-font-scale';
const THEME_KEY = 'pref-theme';
const SCALES = [1, 1.125, 1.25, 1.375, 1.5];

type Prefs = { fontScale: number; dark: boolean };

function readPrefs(): Prefs {
  const storedScale = Number(localStorage.getItem(FONT_KEY));
  const storedTheme = localStorage.getItem(THEME_KEY);
  return {
    fontScale: SCALES.includes(storedScale) ? storedScale : 1,
    dark: storedTheme ? storedTheme === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches,
  };
}

// A tiny shared store so every component sees the same preferences.
let state: Prefs = readPrefs();
const listeners = new Set<() => void>();

function apply(prefs: Prefs) {
  document.documentElement.style.fontSize = `${prefs.fontScale * 100}%`;
  document.documentElement.classList.toggle('dark', prefs.dark);
}

function setState(next: Prefs) {
  state = next;
  localStorage.setItem(FONT_KEY, String(next.fontScale));
  localStorage.setItem(THEME_KEY, next.dark ? 'dark' : 'light');
  apply(next);
  listeners.forEach((l) => l());
}

apply(state);

/** Accessibility preferences (text size and dark theme), persisted in localStorage. */
export function usePreferences() {
  const prefs = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );

  useEffect(() => apply(prefs), [prefs]);

  const i = SCALES.indexOf(prefs.fontScale);
  const increaseFont = useCallback(() => setState({ ...state, fontScale: SCALES[Math.min(i + 1, SCALES.length - 1)] }), [i]);
  const decreaseFont = useCallback(() => setState({ ...state, fontScale: SCALES[Math.max(i - 1, 0)] }), [i]);
  const toggleDark = useCallback(() => setState({ ...state, dark: !state.dark }), []);

  return {
    fontScale: prefs.fontScale,
    dark: prefs.dark,
    canIncrease: i < SCALES.length - 1,
    canDecrease: i > 0,
    increaseFont,
    decreaseFont,
    toggleDark,
  };
}
