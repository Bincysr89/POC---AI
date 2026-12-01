/* Small UI primitives for the Cargo Waves screens (Figma "SW_Journey-flow" nodes 10:23663 / 10:23584 / 10:23527). */
import React, { useEffect, useRef, useState } from 'react';
import { FONT } from '../shell';
import { DateTimePicker } from '../../DatePicker';
import { TIME_SLOTS, fmtLong } from './data';
import radioOnSrc from '../../../assets/journey/cargowaves/radio-on.svg';
import radioOffSrc from '../../../assets/journey/cargowaves/radio-off.svg';
import dropdownChevronSrc from '../../../assets/journey/cargowaves/dropdown-chevron.svg';
import calendarSrc from '../../../assets/journey/cargowaves/calendar.svg';

/** Close a popover when the user clicks outside `ref` or presses Escape. */
export function useOutsideClose(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDown); document.removeEventListener('keydown', onKey); };
  }, [open, close]);
  return ref;
}

/* ── Checkbox (Figma "Check Box": 24px, 1.6px border, filled inner square when on) ── */
export function Checkbox({ checked, onChange, label, className = '' }: { checked: boolean; onChange: (v: boolean) => void; label?: string; className?: string }) {
  return (
    <button
      type="button" role="checkbox" aria-checked={checked} aria-label={label}
      onClick={e => { e.stopPropagation(); onChange(!checked); }}
      className={`relative block size-[24px] flex-shrink-0 cursor-pointer ${className}`}
    >
      <span className={`absolute inset-0 bg-white border-[1.6px] rounded-[2px] ${checked ? 'border-[#1360d2]' : 'border-[#bdbdbd]'}`} />
      {checked && <span className="absolute inset-1/4 bg-[#1360d2] rounded-[2px] shadow-[0px_0px_2px_0px_rgba(0,0,0,0.3)]" />}
    </button>
  );
}

/* ── Radio (Figma "Radio Button" on / off assets) ── */
export function Radio({ checked, onChange, label }: { checked: boolean; onChange: () => void; label?: string }) {
  return (
    <button type="button" role="radio" aria-checked={checked} aria-label={label} onClick={onChange} className="relative block size-[24px] flex-shrink-0 cursor-pointer">
      <img src={checked ? radioOnSrc : radioOffSrc} alt="" width={24} height={24} className="block" />
    </button>
  );
}

/* ── Drop-down chevron (Figma "Icons / Drop Down": the ">" stroke rotated to point down) ── */
export function DropChevron({ open = false }: { open?: boolean }) {
  return (
    <span className="relative flex-shrink-0 size-[24px] flex items-center justify-center" aria-hidden>
      <img src={dropdownChevronSrc} alt="" width={9.12} height={15.41} className={`max-w-none transition-transform ${open ? '-rotate-90' : 'rotate-90'}`} />
    </span>
  );
}

/* ── Select: Figma "Input Field" drop-down (40px, #b5b5c3 border) with a real option list ── */
export function Select({ value, placeholder, options, onChange, ariaLabel, className = '' }: {
  value: string; placeholder: string; options: string[]; onChange: (v: string) => void; ariaLabel?: string; className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClose(open, () => setOpen(false));
  return (
    <div ref={ref} className={`relative w-full ${className}`} style={{ fontFamily: FONT }}>
      <button
        type="button" aria-haspopup="listbox" aria-expanded={open} aria-label={ariaLabel}
        onClick={() => setOpen(o => !o)}
        className={`w-full h-[40px] bg-white border rounded-[3px] pl-[16px] pr-[12px] flex items-center justify-between gap-[8px] text-left ${open ? 'border-[#1360d2]' : 'border-[#b5b5c3] hover:border-[#8f94ae]'}`}
      >
        <span className={`flex-1 min-w-0 truncate text-[16px] ${value ? 'text-[#0e1b3d]' : 'text-[#4f5a78]'}`}>{value || placeholder}</span>
        <DropChevron open={open} />
      </button>
      {open && (
        <ul role="listbox" className="absolute z-[40] left-0 right-0 mt-[4px] bg-white rounded-[4px] py-[4px] max-h-[260px] overflow-auto shadow-[0px_4px_20px_rgba(14,27,61,0.16)] border border-[#e6eaf2]">
          {options.map(o => (
            <li key={o}>
              <button
                type="button" role="option" aria-selected={o === value}
                onClick={() => { onChange(o); setOpen(false); }}
                className={`w-full text-left px-[16px] py-[8px] text-[16px] hover:bg-[#f0f5fd] ${o === value ? 'text-[#1360d2] font-medium bg-[#f7faff]' : 'text-[#0e1b3d]'}`}
              >{o}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Preferred slot field: date + 2-hour window, calendar icon (Figma "Input Field" with calendar) ── */
export type Slot = { date: string; time: string };
export const slotLabel = (s: Slot) => `${fmtLong(s.date)} | ${s.time}`;

export function SlotField({ value, onChange }: { value: Slot; onChange: (s: Slot) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClose(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative w-full" style={{ fontFamily: FONT }}>
      <button
        type="button" aria-haspopup="dialog" aria-expanded={open} aria-label="Preferred slot"
        onClick={() => setOpen(o => !o)}
        className={`w-full h-[40px] bg-white border rounded-[3px] pl-[16px] pr-[12px] flex items-center justify-between gap-[8px] text-left ${open ? 'border-[#1360d2]' : 'border-[#b5b5c3] hover:border-[#8f94ae]'}`}
      >
        <span className="flex-1 min-w-0 truncate text-[16px] text-[#0e1b3d]">{slotLabel(value)}</span>
        <span className="relative flex-shrink-0 size-[24px] flex items-center justify-center" aria-hidden>
          <img src={calendarSrc} alt="" width={20} height={19} className="max-w-none" />
        </span>
      </button>
      {open && (
        <div role="dialog" aria-label="Choose a preferred slot" className="absolute z-[40] right-0 mt-[4px] bg-white rounded-[8px] p-[16px] shadow-[0px_4px_24px_rgba(14,27,61,0.18)] border border-[#e6eaf2] flex flex-col sm:flex-row gap-[16px]">
          <DateTimePicker value={value.date} onConfirm={d => onChange({ ...value, date: d })} />
          <div className="flex flex-col gap-[8px] sm:w-[160px]">
            <p className="text-[14px] font-bold text-[#0e1b3d]">Time Slot</p>
            <div className="grid grid-cols-2 sm:grid-cols-1 gap-[6px]">
              {TIME_SLOTS.map(t => (
                <button
                  key={t} type="button" onClick={() => onChange({ ...value, time: t })}
                  className={`h-[34px] rounded-[4px] border text-[14px] ${t === value.time ? 'bg-[#1360d2] border-[#1360d2] text-white' : 'bg-white border-[#d5ddfb] text-[#0e1b3d] hover:bg-[#f0f5fd]'}`}
                >{t}</button>
              ))}
            </div>
            <button type="button" onClick={() => setOpen(false)} className="mt-auto h-[36px] rounded-[4px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[14px] font-medium">Done</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Page title (Figma "Page Title": 32px Medium, optional red underline asset) ── */
export function PageTitle({ children, underlineSrc }: { children: React.ReactNode; underlineSrc?: string }) {
  return (
    <div className="flex flex-col gap-[3px] items-start">
      <h1 className="text-[32px] font-medium text-[#0e1b3d] leading-normal whitespace-nowrap" style={{ fontFamily: FONT }}>{children}</h1>
      {underlineSrc && <img src={underlineSrc} alt="" width={92} height={3} className="block" />}
    </div>
  );
}

/* ── Toast: claims-style success card, auto-dismisses ── */
export function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 3200); return () => clearTimeout(t); }, [onDone]);
  return (
    <div role="status" className="fixed top-[96px] right-[24px] z-[60] bg-white rounded-[8px] border-l-[4px] border-[#1aac72] pl-[16px] pr-[12px] py-[12px] flex items-center gap-[12px] shadow-[0px_6px_24px_rgba(14,27,61,0.18)]" style={{ fontFamily: FONT }}>
      <span className="size-[28px] rounded-full bg-[#1aac72] flex items-center justify-center flex-shrink-0" aria-hidden>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </span>
      <span className="text-[16px] text-[#0e1b3d] font-medium">{message}</span>
      <button type="button" onClick={onDone} aria-label="Dismiss" className="ml-[8px] size-[28px] rounded-full hover:bg-[#f0f4fa] text-[#4f5a78] text-[18px] leading-none">×</button>
    </div>
  );
}
