/* Accessibility side panel — Figma node 1:11920 (panel 1:12160).
   Right-side panel under the header with a navy title bar, a 2-column grid of tiles
   (steppers and toggles) and a "Reset Accessibility" footer. Every control changes the
   real page through the store in ./a11y. Esc, ✕ or a backdrop click closes. */
import type { ReactNode } from 'react';
import accessibilitySrc from '../../assets/header/access/accessibility.svg';
import closeSrc from '../../assets/header/access/close.svg';
import textTtSrc from '../../assets/header/access/text-tt.svg';
import circleSrc from '../../assets/header/access/circle.svg';
import arrowDownSrc from '../../assets/header/access/arrow-1.svg';
import arrowUpSrc from '../../assets/header/access/arrow-2.svg';
import alignFrameSrc from '../../assets/header/access/align-frame.svg';
import alignLeftSrc from '../../assets/header/access/align-left.svg';
import linkSrc from '../../assets/header/access/link.svg';
import dyslexiaSrc from '../../assets/header/access/dyslexia.svg';
import colorBlindSrc from '../../assets/header/access/color-blindness.png';
import sr1 from '../../assets/header/access/sr-1.svg';
import sr2 from '../../assets/header/access/sr-2.svg';
import sr3 from '../../assets/header/access/sr-3.svg';
import sr4 from '../../assets/header/access/sr-4.svg';
import sr5 from '../../assets/header/access/sr-5.svg';
import sr6 from '../../assets/header/access/sr-6.svg';
import sr7 from '../../assets/header/access/sr-7.svg';
import { COLOR_BLIND_LABELS, STEPS, panelAttr, resetA11y, setA11y, useA11y, type StepKey } from './a11y';
import { HEADER_H, useOverlay } from './useOverlay';

const FONT = "'Dubai', 'Inter', sans-serif";
const TILE_SHADOW = 'shadow-[4px_0px_20px_0px_rgba(0,0,0,0.25),-4px_0px_20px_0px_rgba(0,0,0,0.25)]';
const TILE_ACTIVE = 'border-2 border-[#1360d2] shadow-[4px_0px_20px_0px_#cbddf8,-4px_0px_20px_0px_rgba(0,0,0,0.25)]';

/* ── icons (Figma layer geometry) ─────────────────────────────────── */
function TextIcon() {
  return (
    <span className="relative inline-block w-[26px] h-[24px] flex-shrink-0" aria-hidden>
      <img src={textTtSrc} alt="" width={20.58} height={15.4} className="absolute left-[4.33px] top-[5.5px] max-w-none" />
    </span>
  );
}
function AlignIcon() {
  return (
    <span className="relative inline-block size-[20px] flex-shrink-0" aria-hidden>
      <img src={alignFrameSrc} alt="" width={20} height={20} className="absolute inset-0" />
      <img src={alignLeftSrc} alt="" width={17.5} height={13.75} className="absolute left-[1.25px] top-[2.5px] max-w-none" />
    </span>
  );
}
function ScreenReaderIcon() {
  const parts: [string, string][] = [
    [sr1, 'inset-[23.03%_22.92%_15.6%_10.41%]'],
    [sr2, 'inset-[79.34%_60.41%_15.54%_14.59%]'],
    [sr3, 'inset-[64.02%_29.21%_0.15%_43.73%]'],
    [sr4, 'inset-[63.82%_9.21%_-0.95%_80.76%]'],
    [sr5, 'inset-[68.9%_17.13%_4.1%_74.52%]'],
    [sr6, 'inset-[38.39%_37.73%_56.49%_22.91%]'],
    [sr6, 'inset-[48.63%_37.73%_46.25%_22.91%]'],
    [sr7, 'inset-[58.88%_45.84%_36.01%_22.91%]'],
  ];
  return (
    <span className="relative block w-[44px] h-[36px]" aria-hidden>
      {parts.map(([src, cls], i) => (
        <span key={i} className={`absolute ${cls}`}><img src={src} alt="" className="absolute inset-0 block size-full max-w-none" /></span>
      ))}
    </span>
  );
}

/* ── tiles ─────────────────────────────────────────────────────────── */
function StepperTile({ title, k, icon = <TextIcon /> }: { title: string; k: StepKey; icon?: ReactNode }) {
  const s = useA11y();
  const v = s[k] as number;
  const { min, max, label } = STEPS[k];
  const changed = v !== 0;
  return (
    <div className={`bg-white rounded-[4px] h-[142px] flex flex-col items-center pt-[18px] gap-[28px] ${changed ? TILE_ACTIVE : TILE_SHADOW}`}>
      <div className="flex items-center gap-[6px] h-[24px]">
        {icon}
        <span className="text-[18px] text-black leading-[normal]">{title}</span>
      </div>
      <div className="w-[179px] h-[32px] rounded-[22px] bg-[#ebf1ff] flex items-center justify-between px-[5px]" role="group" aria-label={title}>
        <button
          onClick={() => setA11y({ [k]: Math.max(min, v - 1) } as Partial<typeof s>)}
          disabled={v <= min}
          aria-label={`Decrease ${title}`}
          className="relative size-[28px] flex items-center justify-center disabled:opacity-40"
        >
          <img src={circleSrc} alt="" width={28} height={28} className="absolute inset-0" />
          <img src={arrowDownSrc} alt="" width={17} height={21} className="relative rotate-90" />
        </button>
        <span className="text-[16px] text-black leading-[normal]" aria-live="polite">{label(v)}</span>
        <button
          onClick={() => setA11y({ [k]: Math.min(max, v + 1) } as Partial<typeof s>)}
          disabled={v >= max}
          aria-label={`Increase ${title}`}
          className="relative size-[28px] flex items-center justify-center disabled:opacity-40"
        >
          <img src={circleSrc} alt="" width={28} height={28} className="absolute inset-0" />
          <img src={arrowUpSrc} alt="" width={17} height={21} className="relative -rotate-90" />
        </button>
      </div>
    </div>
  );
}

function ToggleTile({ title, on, onClick, icon, sub }: { title: string; on: boolean; onClick: () => void; icon: ReactNode; sub?: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={`bg-white rounded-[4px] h-[142px] flex flex-col items-center justify-center gap-[12px] hover:bg-[#f8fafd] ${on ? TILE_ACTIVE : TILE_SHADOW}`}
    >
      {icon}
      <span className="flex flex-col items-center">
        <span className="text-[18px] text-black leading-[normal]">{title}</span>
        {sub && <span className="text-[14px] text-[#1360d2] leading-[normal] mt-[4px]">{sub}</span>}
      </span>
    </button>
  );
}

export default function AccessibilityPanel({ onClose }: { onClose: () => void }) {
  useOverlay(onClose, false);
  const s = useA11y();

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60]" style={{ top: HEADER_H, fontFamily: FONT }} {...panelAttr}>
      <div className="absolute inset-0 bg-[rgba(14,27,61,0.5)]" onClick={onClose} aria-hidden />

      <aside
        role="dialog"
        aria-label="Accessibility"
        className="absolute right-0 sm:right-[28px] top-[12px] bottom-0 w-full sm:w-[550px] bg-white flex flex-col shadow-[0px_8px_32px_rgba(0,0,0,0.18)]"
      >
        {/* Title bar */}
        <div className="relative h-[66px] bg-[#0e1b3d] flex items-center justify-center gap-[10px] flex-shrink-0">
          <img src={accessibilitySrc} alt="" width={24} height={24} />
          <h2 className="text-[24px] text-white leading-[normal]">Accessibility</h2>
          <button onClick={onClose} aria-label="Close accessibility" className="absolute right-[16px] top-1/2 -translate-y-1/2 size-[36px] flex items-center justify-center rounded-full hover:bg-white/10">
            <img src={closeSrc} alt="" width={18.75} height={19} />
          </button>
        </div>

        {/* Tiles */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          <div className="grid grid-cols-1 min-[480px]:grid-cols-2 gap-x-[20px] gap-y-[40px] px-[20px] sm:px-[31px] py-[34px]">
            <StepperTile title="Font Sizing" k="fontSize" />
            <StepperTile title="Line Height" k="lineHeight" />
            <ToggleTile title="Highlight Links" on={s.highlightLinks} onClick={() => setA11y({ highlightLinks: !s.highlightLinks })}
              icon={<img src={linkSrc} alt="" width={34.5} height={18.2} />} />
            <StepperTile title="Themes" k="theme" />
            <ToggleTile title="Dyslexia Font" on={s.dyslexiaFont} onClick={() => setA11y({ dyslexiaFont: !s.dyslexiaFont })}
              icon={<img src={dyslexiaSrc} alt="" width={56} height={50} />} />
            <StepperTile title="Text Spacing" k="textSpacing" />
            <ToggleTile title="Color Blindness" on={s.colorBlind !== 0} onClick={() => setA11y({ colorBlind: (s.colorBlind + 1) % COLOR_BLIND_LABELS.length })}
              sub={s.colorBlind ? COLOR_BLIND_LABELS[s.colorBlind] : undefined}
              icon={<img src={colorBlindSrc} alt="" width={35} height={35} className="object-cover" />} />
            <StepperTile title="Contrast" k="contrast" />
            <ToggleTile title="Screen Reader" on={s.screenReader} onClick={() => setA11y({ screenReader: !s.screenReader })}
              sub={s.screenReader ? 'Click any text to hear it' : undefined}
              icon={<ScreenReaderIcon />} />
            <StepperTile title="Text Align" k="textAlign" icon={<AlignIcon />} />
            <StepperTile title="Saturation" k="saturation" />
          </div>
        </div>

        {/* Footer */}
        <div className="h-[94px] bg-[#0e1b3d] flex items-center justify-center flex-shrink-0">
          <button onClick={resetA11y} className="h-[47px] w-[190px] rounded-[5px] bg-[#1360d2] hover:bg-[#0f4fb0] text-[18px] text-white">
            Reset Accessibility
          </button>
        </div>
      </aside>
    </div>
  );
}
