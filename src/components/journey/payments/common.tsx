/* Shared bits for the Integrated Clearance success + Payments step screens (Figma SW_Journey-flow, nodes 10:12860 / 10:17997 / 10:17825 / 10:17581 / 10:17687). */
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FONT } from '../shell';
import helpOutlineSrc from '../../../assets/journey/payments/help-outline.svg';
import downloadSrc from '../../../assets/journey/payments/download.svg';
import shareSrc from '../../../assets/journey/payments/share.svg';

/* ── Toast: small non-blocking feedback for prototype-only actions ── */
export function useToast() {
  const [msg, setMsg] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const show = useCallback((m: string) => {
    setMsg(m);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMsg(null), 2400);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const node = msg ? (
    <div role="status" className="fixed left-1/2 -translate-x-1/2 bottom-[112px] z-[400] bg-[#0e1b3d] text-white text-[16px] px-[20px] py-[12px] rounded-[8px] shadow-[0px_8px_24px_rgba(0,0,0,0.18)] flex items-center gap-[10px]" style={{ fontFamily: FONT }}>
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="#4ade80" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10.5l4 4 8-9" /></svg>
      {msg}
    </div>
  ) : null;
  return { show, node };
}

/* ── Page title row (32px Medium #111838) with optional Need Help link ── */
export function NeedHelp({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="inline-flex items-center gap-[4px] text-[16px] font-medium text-[#1360d2] hover:opacity-80 whitespace-nowrap" style={{ fontFamily: FONT }}>
      Need Help
      <img src={helpOutlineSrc} alt="" width={20} height={20} className="size-[20px]" />
    </button>
  );
}
export function PageTitle({ children, help, onHelp }: { children: React.ReactNode; help?: boolean; onHelp?: () => void }) {
  return (
    <div className="flex items-center gap-[24px] flex-wrap" style={{ fontFamily: FONT }}>
      <h1 className="text-[32px] leading-[40px] font-medium text-[#111838]">{children}</h1>
      {help && <NeedHelp onClick={onHelp} />}
    </div>
  );
}

/* ── Download / Share outline buttons used on the success cards (160 × 52) ── */
export function DownloadBtn({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-[160px] h-[52px] rounded-[4px] border border-[#1360d2] bg-white hover:bg-[#f0f5fd] inline-flex items-center justify-center gap-[16px] text-[16px] font-medium text-[#1360d2] transition-colors" style={{ fontFamily: FONT }}>
      Download
      <span className="size-[24px] flex items-center justify-center"><img src={downloadSrc} alt="" width={20} height={20} /></span>
    </button>
  );
}
export function ShareBtn({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="w-[160px] h-[52px] rounded-[5px] border border-[#1360d2] bg-white hover:bg-[#f0f5fd] inline-flex items-center justify-center gap-[10px] text-[16px] font-medium text-[#1360d2] transition-colors" style={{ fontFamily: FONT }}>
      Share
      <img src={shareSrc} alt="" width={20} height={20} />
    </button>
  );
}

/* ── White success card wrapper (full content width, centred content) ── */
export function SuccessCard({ children }: { children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-[8px] shadow-[0px_5px_32px_rgba(143,155,186,0.16)] px-[24px] py-[40px] flex flex-col items-center text-center" style={{ fontFamily: FONT }}>
      {children}
    </section>
  );
}

/* ── Delete confirmation (project rule: every delete confirms first) ── */
export function ConfirmDeleteModal({ message, onNo, onYes }: { message: string; onNo: () => void; onYes: () => void }) {
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/50" onClick={onNo}>
      <div role="dialog" aria-modal="true" onClick={e => e.stopPropagation()} className="bg-white rounded-[10px] flex flex-col items-center gap-[20px] px-[40px] py-[36px] max-w-[460px] mx-[16px] shadow-[0_8px_40px_rgba(0,0,0,0.18)]" style={{ fontFamily: FONT }}>
        <div className="size-[64px] rounded-full flex items-center justify-center bg-[#fff8e6]">
          <svg viewBox="0 0 96 96" fill="none" width="34" height="34">
            <circle cx="48" cy="48" r="42" fill="none" stroke="#FFC020" strokeWidth="7" />
            <rect x="44.5" y="22" width="7" height="32" rx="3.5" fill="#FFC020" />
            <circle cx="48" cy="68" r="4.5" fill="#FFC020" />
          </svg>
        </div>
        <div className="text-center flex flex-col gap-[8px]">
          <p className="text-[20px] font-bold text-[#0e1b3d]">Are you sure to delete?</p>
          <p className="text-[16px] text-[#4f5a78] leading-[1.4]">{message}</p>
        </div>
        <div className="flex gap-[12px]">
          <button type="button" onClick={onNo} className="h-[48px] px-[36px] rounded-[4px] border border-[#1360d2] text-[16px] font-medium text-[#1360d2] bg-white hover:bg-[#f0f5fd]">No</button>
          <button type="button" onClick={onYes} className="h-[48px] px-[36px] rounded-[4px] text-[16px] font-medium text-white bg-[#1360d2] hover:bg-[#0f4fb0]">Yes</button>
        </div>
      </div>
    </div>
  );
}
