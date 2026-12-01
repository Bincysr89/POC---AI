/* Accessibility settings store — applied to the whole document (not just the panel).
   Settings persist per browser in localStorage (best-effort) and are re-applied on load.

   How each control works:
   - Font sizing      → `zoom` on <html> (the app is sized in px, so rem scaling would do nothing)
   - Line height      → injected CSS `line-height` override
   - Text spacing     → injected CSS `letter-spacing` / `word-spacing`
   - Text align       → injected CSS `text-align` override
   - Highlight links  → injected CSS outline + underline on links and buttons
   - Dyslexia font    → injected CSS font-family override with a readable fallback stack
   - Themes / Contrast / Saturation / Color blindness → one combined CSS `filter` on <html>
     (colour-blindness modes use SVG feColorMatrix filters injected into <body>)
   - Screen reader    → reads the clicked / focused element aloud with speechSynthesis */
import { useSyncExternalStore } from 'react';

export type A11ySettings = {
  fontSize: number;     // -2..4
  lineHeight: number;   // 0..3
  textSpacing: number;  // 0..3
  textAlign: number;    // 0..3
  theme: number;        // 0..3
  contrast: number;     // -1..3
  saturation: number;   // -2..2
  highlightLinks: boolean;
  dyslexiaFont: boolean;
  colorBlind: number;   // 0 off, 1 protanopia, 2 deuteranopia, 3 tritanopia
  screenReader: boolean;
};

export const DEFAULTS: A11ySettings = {
  fontSize: 0, lineHeight: 0, textSpacing: 0, textAlign: 0, theme: 0, contrast: 0, saturation: 0,
  highlightLinks: false, dyslexiaFont: false, colorBlind: 0, screenReader: false,
};

/* Stepper definitions: value range + label for each value. */
export const STEPS = {
  fontSize: { min: -2, max: 4, label: (v: number) => (v === 0 ? 'Normal' : `${100 + v * 10}%`) },
  lineHeight: { min: 0, max: 3, label: (v: number) => ['Normal', '1.5×', '1.75×', '2×'][v] },
  textSpacing: { min: 0, max: 3, label: (v: number) => ['Normal', 'Wide', 'Wider', 'Widest'][v] },
  textAlign: { min: 0, max: 3, label: (v: number) => ['Left', 'Center', 'Right', 'Justify'][v] },
  theme: { min: 0, max: 3, label: (v: number) => ['Normal', 'Dark', 'Sepia', 'Grey'][v] },
  contrast: { min: -1, max: 3, label: (v: number) => ['Low', 'Normal', 'High', 'Higher', 'Highest'][v + 1] },
  saturation: { min: -2, max: 2, label: (v: number) => ['None', 'Low', 'Normal', 'High', 'Higher'][v + 2] },
} as const;
export type StepKey = keyof typeof STEPS;

export const COLOR_BLIND_LABELS = ['Off', 'Protanopia', 'Deuteranopia', 'Tritanopia'];

const STORAGE_KEY = 'dt-a11y-settings';
const PANEL_ATTR = 'data-a11y-panel';
const NOT_PANEL = `:not([${PANEL_ATTR}]):not([${PANEL_ATTR}] *)`;

let state: A11ySettings = load();
const listeners = new Set<() => void>();

function load(): A11ySettings {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch { return { ...DEFAULTS }; }
}
function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* storage unavailable */ }
}

export function setA11y(patch: Partial<A11ySettings>) {
  state = { ...state, ...patch };
  save();
  apply();
  listeners.forEach(l => l());
}
export function resetA11y() { setA11y({ ...DEFAULTS }); }

export function useA11y() {
  return useSyncExternalStore(
    l => { listeners.add(l); return () => { listeners.delete(l); }; },
    () => state,
  );
}

export const panelAttr = { [PANEL_ATTR]: '' } as Record<string, string>;

/* ── apply to document ─────────────────────────────────────────────── */
const CB_MATRICES = [
  '',
  // protanopia-friendly (shift reds)
  '0.567 0.433 0 0 0  0.558 0.442 0 0 0  0 0.242 0.758 0 0  0 0 0 1 0',
  // deuteranopia-friendly
  '0.625 0.375 0 0 0  0.7 0.3 0 0 0  0 0.3 0.7 0 0  0 0 0 1 0',
  // tritanopia-friendly
  '0.95 0.05 0 0 0  0 0.433 0.567 0 0  0 0.475 0.525 0 0  0 0 0 1 0',
];

function ensureSvgFilters() {
  if (document.getElementById('dt-a11y-svg')) return;
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('id', 'dt-a11y-svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden');
  CB_MATRICES.forEach((m, i) => {
    if (!m) return;
    const f = document.createElementNS(ns, 'filter');
    f.setAttribute('id', `dt-a11y-cb-${i}`);
    const cm = document.createElementNS(ns, 'feColorMatrix');
    cm.setAttribute('type', 'matrix');
    cm.setAttribute('values', m);
    f.appendChild(cm);
    svg.appendChild(f);
  });
  document.body.appendChild(svg);
}

let speakHandler: ((e: Event) => void) | null = null;
function setScreenReader(on: boolean) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (on && !speakHandler) {
    speakHandler = (e: Event) => {
      const el = e.target as HTMLElement | null;
      if (!el || el.closest(`[${PANEL_ATTR}]`)) return;
      const text = (el.getAttribute('aria-label') || el.getAttribute('alt') || el.innerText || '').trim().slice(0, 240);
      if (!text) return;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    };
    document.addEventListener('click', speakHandler, true);
    document.addEventListener('focusin', speakHandler, true);
  } else if (!on && speakHandler) {
    document.removeEventListener('click', speakHandler, true);
    document.removeEventListener('focusin', speakHandler, true);
    speakHandler = null;
    window.speechSynthesis.cancel();
  }
}

function apply() {
  if (typeof document === 'undefined') return;
  const s = state;
  const html = document.documentElement;

  html.style.zoom = s.fontSize === 0 ? '' : String(1 + s.fontSize * 0.1);

  const filters: string[] = [];
  if (s.theme === 1) filters.push('invert(1) hue-rotate(180deg)');
  if (s.theme === 2) filters.push('sepia(0.6)');
  if (s.theme === 3) filters.push('grayscale(1)');
  if (s.contrast !== 0) filters.push(`contrast(${[0.8, 1, 1.25, 1.5, 1.8][s.contrast + 1]})`);
  if (s.saturation !== 0) filters.push(`saturate(${[0, 0.5, 1, 1.5, 2][s.saturation + 2]})`);
  if (s.colorBlind) { ensureSvgFilters(); filters.push(`url(#dt-a11y-cb-${s.colorBlind})`); }
  html.style.filter = filters.join(' ');

  const css: string[] = [];
  const all = `body *${NOT_PANEL}`;
  if (s.theme === 1) css.push(`img${NOT_PANEL}, video${NOT_PANEL} { filter: invert(1) hue-rotate(180deg); }`);
  if (s.lineHeight) css.push(`${all} { line-height: ${[1, 1.5, 1.75, 2][s.lineHeight]} !important; }`);
  if (s.textSpacing) {
    const ls = [0, 0.05, 0.1, 0.16][s.textSpacing];
    css.push(`${all} { letter-spacing: ${ls}em !important; word-spacing: ${ls * 2}em !important; }`);
  }
  if (s.textAlign) css.push(`${all} { text-align: ${['left', 'center', 'right', 'justify'][s.textAlign]} !important; }`);
  if (s.highlightLinks) {
    css.push(`a${NOT_PANEL}, button${NOT_PANEL}, [role="link"]${NOT_PANEL} { outline: 2px solid #f5a623 !important; outline-offset: 2px !important; }`);
    css.push(`a${NOT_PANEL} { text-decoration: underline !important; }`);
  }
  if (s.dyslexiaFont) {
    css.push(`${all} { font-family: 'OpenDyslexic', 'Lexend', 'Verdana', 'Tahoma', sans-serif !important; }`);
  }

  let tag = document.getElementById('dt-a11y-style') as HTMLStyleElement | null;
  if (!tag) {
    tag = document.createElement('style');
    tag.id = 'dt-a11y-style';
    document.head.appendChild(tag);
  }
  tag.textContent = css.join('\n');

  setScreenReader(s.screenReader);
}

// Re-apply saved settings on first load.
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply, { once: true });
  else apply();
}
