/* Small shared pieces for the Trade + screens. */
import React, { useEffect, useRef } from 'react';
import { FONT, OutlineBtn, PrimaryBtn } from '../shell';
import { TP } from './assets';
import { STATUS_STYLE, type DdoStatus } from './data';

/** 24px Figma checkbox (check_box_outline_blank / check_box). */
export function Check({ checked, onChange, label, size = 24 }: { checked: boolean; onChange: () => void; label: string; size?: number }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={(e) => { e.stopPropagation(); onChange(); }}
      className="relative shrink-0 rounded-[4px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#1360d2]"
      style={{ width: size, height: size }}
    >
      <img src={checked ? TP.checkboxChecked : TP.checkboxBlank} alt="" width={24} height={24} className="absolute inset-0 m-auto" />
    </button>
  );
}

/** Status pill — Successful / Rejected / Draft / Pending (Figma "Component 108"). */
export function StatusPill({ status, size = 'sm' }: { status: DdoStatus; size?: 'sm' | 'md' }) {
  const s = STATUS_STYLE[status];
  return (
    <span
      className={`inline-flex items-center justify-center rounded-[4px] font-medium whitespace-nowrap text-[14px] ${size === 'sm' ? 'h-[24px] min-w-[85px] px-[12px] leading-[20px]' : 'h-[28px] px-[16px]'}`}
      style={{ background: s.bg, color: s.color, fontFamily: FONT }}
    >
      {status}
    </span>
  );
}

/** Closes a popover when clicking outside of `ref`. */
export function useOutsideClose<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open, close]);
  return ref;
}

/** Delete confirmation — "Are you sure to delete?" No / Yes (project rule). */
export function ConfirmDelete({ open, onNo, onYes }: { open: boolean; onNo: () => void; onYes: () => void }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-[rgba(14,27,61,0.45)] px-4" role="dialog" aria-modal="true" onClick={onNo} style={{ fontFamily: FONT }}>
      <div className="bg-white rounded-[8px] w-full max-w-[400px] p-[24px] shadow-[0px_8px_32px_rgba(0,0,0,0.16)]" onClick={(e) => e.stopPropagation()}>
        <p className="text-[18px] font-medium text-[#0e1b3d]">Are you sure to delete?</p>
        <p className="mt-[6px] text-[14px] text-[#4f5a78]">This Digital Delivery Order request will be removed from the list.</p>
        <div className="mt-[24px] flex justify-end gap-[12px]">
          <OutlineBtn size="md" onClick={onNo}>No</OutlineBtn>
          <PrimaryBtn size="md" onClick={onYes}>Yes</PrimaryBtn>
        </div>
      </div>
    </div>
  );
}

/** Generic menu used by row / card ⋮ actions. */
export function ActionMenu({ items, onClose, className = '' }: { items: { label: string; onClick: () => void; danger?: boolean }[]; onClose: () => void; className?: string }) {
  const ref = useOutsideClose<HTMLDivElement>(true, onClose);
  return (
    <div ref={ref} role="menu" className={`absolute z-[100] bg-white rounded-[8px] py-[4px] w-[190px] shadow-[0px_2px_16px_rgba(0,0,0,0.12)] border border-[#f0f0f5] ${className}`} style={{ fontFamily: FONT }}>
      {items.map((it) => (
        <button
          key={it.label}
          role="menuitem"
          type="button"
          onClick={(e) => { e.stopPropagation(); onClose(); it.onClick(); }}
          className={`group w-full px-[14px] py-[10px] text-left text-[16px] transition-colors hover:bg-[#1360d2] hover:text-white ${it.danger ? 'text-[#dc3545]' : 'text-[#111838]'}`}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}

export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onDone, 2600);
    return () => clearTimeout(t);
  }, [message, onDone]);
  if (!message) return null;
  return (
    <div role="status" className="fixed bottom-[110px] left-1/2 -translate-x-1/2 z-[150] bg-[#0e1b3d] text-white text-[14px] px-[18px] py-[10px] rounded-[6px] shadow-[0px_6px_20px_rgba(0,0,0,0.2)]" style={{ fontFamily: FONT }}>
      {message}
    </div>
  );
}

/** Lightweight dropdown button + list. */
export function Dropdown<T extends string>({ value, options, onChange, render, className = '', menuClassName = '' }: {
  value: T; options: readonly T[]; onChange: (v: T) => void; render: (open: boolean) => React.ReactNode; className?: string; menuClassName?: string;
}) {
  const [open, setOpen] = React.useState(false);
  const ref = useOutsideClose<HTMLDivElement>(open, () => setOpen(false));
  return (
    <div ref={ref} className={`relative ${className}`}>
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="h-full w-full">
        {render(open)}
      </button>
      {open && (
        <ul role="listbox" className={`absolute left-0 top-[calc(100%+4px)] z-[90] min-w-full bg-white rounded-[8px] py-[4px] shadow-[0px_2px_16px_rgba(0,0,0,0.12)] border border-[#f0f0f5] ${menuClassName}`} style={{ fontFamily: FONT }}>
          {options.map((o) => (
            <li
              key={o}
              role="option"
              aria-selected={o === value}
              onClick={() => { onChange(o); setOpen(false); }}
              className={`px-[14px] py-[8px] text-[16px] whitespace-nowrap cursor-pointer transition-colors hover:bg-[#e2ebf9] hover:text-[#1360d2] ${o === value ? 'bg-[#e2ebf9] text-[#1360d2] font-medium' : 'text-[#111838]'}`}
            >
              {o}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
