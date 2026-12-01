/* Shared chrome for the classic import journey screens (Figma "SW_Journey-flow"):
   header, breadcrumb + company chip, journey stepper, progress banner, sticky bottom bar, buttons. */
import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Header from '../Header';
import importBySeaSrc from '../../assets/importbysea.svg';
// @ts-ignore
import tradePlusSrc from '../../assets/trade+.svg';
import integratedClearanceSrc from '../../assets/integratedclearance.svg';
import paymentsSrc from '../../assets/payments.svg';
import cargoWavesSrc from '../../assets/cargowaves.svg';
import redCurveSrc from '../../assets/journey/red-curve.svg';
import lineWaveSrc from '../../assets/journey/line-wave.svg';
import closeCircleSrc from '../../assets/journey/close-circle.svg';

export const FONT = "'Dubai', 'Inter', sans-serif";
export const COMPANY = 'A180-IMPORTER SONY GULF UAE';

/* ── Routes ─────────────────────────────────────────────────────────── */
export type JourneyRoute =
  | 'home' | 'knowledge-hub'
  | 'trade-plus' | 'trade-plus/request'
  | 'clearance/success'
  | 'payments' | 'payments/make' | 'payments/pay' | 'payments/success'
  | 'cargo-waves' | 'cargo-waves/create' | 'cargo-waves/success';

/** Navigate between journey screens: go('payments/make') → /landing/:agent/payments/make */
export function useJourneyNav() {
  const navigate = useNavigate();
  const { agent = 'trader' } = useParams<{ agent?: string }>();
  return (to: JourneyRoute) => {
    navigate(to === 'home' ? `/landing/${agent}` : `/landing/${agent}/${to}`);
    window.scrollTo(0, 0);
  };
}

/* ── Buttons ────────────────────────────────────────────────────────── */
type BtnProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { size?: 'md' | 'lg' };
export function PrimaryBtn({ className = '', size = 'lg', children, ...rest }: BtnProps) {
  return (
    <button {...rest} className={`${size === 'lg' ? 'h-[48px]' : 'h-[40px]'} px-[24px] rounded-[4px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[16px] font-medium whitespace-nowrap transition-colors disabled:bg-[#8f94ae] disabled:cursor-not-allowed ${className}`} style={{ fontFamily: FONT }}>
      {children}
    </button>
  );
}
export function OutlineBtn({ className = '', size = 'lg', children, ...rest }: BtnProps) {
  return (
    <button {...rest} className={`${size === 'lg' ? 'h-[48px]' : 'h-[40px]'} px-[20px] rounded-[4px] border border-[#1360d2] bg-white hover:bg-[#f0f5fd] text-[#1360d2] text-[16px] font-medium whitespace-nowrap inline-flex items-center justify-center gap-[8px] transition-colors ${className}`} style={{ fontFamily: FONT }}>
      {children}
    </button>
  );
}

/* ── Breadcrumb + company chip ──────────────────────────────────────── */
export function Breadcrumb({ items, onHome }: { items: string[]; onHome?: () => void }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-[4px] flex-wrap" style={{ fontFamily: FONT }}>
      {items.map((t, i) => {
        const last = i === items.length - 1;
        return (
          <React.Fragment key={t + i}>
            {i > 0 && <span className="text-[#dc3545] text-[16px] leading-[24px]">/</span>}
            {i === 0 && onHome
              ? <button onClick={onHome} className="text-[14px] text-[#4f5a78] hover:text-[#1360d2]">{t}</button>
              : <span className={`text-[14px] ${last ? 'text-[#111838] font-medium' : 'text-[#4f5a78]'}`}>{t}</span>}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
export function CompanyChip() {
  return <span className="bg-[#e2ebf9] rounded-[4px] h-[28px] px-[15px] inline-flex items-center text-[14px] text-[#0e1b3d] whitespace-nowrap" style={{ fontFamily: 'Inter, sans-serif' }}>{COMPANY}</span>;
}

/* ── Journey stepper (Import by Sea → Trade + → Integrated Clearance → Payments → Cargo Waves) ── */
const STEPS = [
  { label: 'Trade +', src: tradePlusSrc, route: 'trade-plus' as JourneyRoute },
  { label: 'Integrated Clearance', src: integratedClearanceSrc, route: 'clearance/success' as JourneyRoute },
  { label: 'Payments', src: paymentsSrc, route: 'payments' as JourneyRoute },
  { label: 'Cargo Waves', src: cargoWavesSrc, route: 'cargo-waves' as JourneyRoute },
];

export function JourneyStepper({ active, activeDone, onClose }: { active: number; activeDone?: boolean; onClose?: () => void }) {
  const go = useJourneyNav();
  return (
    <div className="relative bg-white rounded-[8px] pl-[26px] pr-[16px] py-[8px] flex items-center gap-[10px] w-full shadow-[0px_5px_32px_0px_rgba(143,155,186,0.16)]" style={{ fontFamily: FONT }}>
      <div className="flex items-center gap-[10px] flex-shrink-0">
        <img src={importBySeaSrc} alt="" className="h-[28px] w-auto" />
        <span className="text-[14px] font-medium text-black whitespace-nowrap">Import by Sea</span>
      </div>
      <div aria-hidden className="flex-shrink-0 w-[37px] h-[54px] -my-[8px] mx-[8px] flex items-center justify-center"><img src={redCurveSrc} alt="" width={51} height={21} className="max-w-none" style={{ transform: 'rotate(68.3deg)' }} /></div>
      <div className="flex-1 min-w-0 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-center min-w-max">
          {STEPS.map((s, i) => {
            const done = i < active, isActive = i === active;
            return (
              <div key={s.label} className={`flex items-center gap-[4px] ${i < STEPS.length - 1 ? 'flex-1' : ''}`}>
                {isActive ? (
                  <div className="bg-white border-2 border-[#d5ddfb] rounded-[20px] pl-[4px] pr-[10px] py-[4px] flex items-center gap-[6px] flex-shrink-0 drop-shadow-[0px_0px_12px_rgba(0,0,0,0.12)]">
                    <span className={`size-[32px] rounded-full border-[2.2px] flex items-center justify-center shadow-[0px_0px_20px_0px_rgba(40,167,69,0.3)] ${activeDone ? 'border-[#28a745]' : 'border-[#1360d2]'}`}><img src={s.src} alt="" className="size-[18px] object-contain" /></span>
                    <span className="text-[16px] font-medium text-[#0e1b3d] whitespace-nowrap">{s.label}</span>
                  </div>
                ) : (
                  <button onClick={() => (done ? go(s.route) : undefined)} disabled={!done} className="flex items-center gap-[4px] flex-shrink-0 disabled:cursor-default">
                    <span className={`size-[32px] rounded-full border-[2.2px] flex items-center justify-center ${done ? 'border-[#28a745]' : 'border-[#d5ddfb]'}`}><img src={s.src} alt="" className="size-[18px] object-contain" /></span>
                    <span className={`text-[14px] whitespace-nowrap ${done ? 'text-[#007a1c]' : 'text-[#323c64]'}`}>{s.label}</span>
                  </button>
                )}
                {i < STEPS.length - 1 && (
                  i === active
                    ? <img src={lineWaveSrc} alt="" aria-hidden className="flex-1 min-w-[90px] h-[19px] mx-[6px]" />
                    : <span aria-hidden className={`flex-1 min-w-[60px] h-px mx-[8px] ${done ? 'bg-[#007a1c]' : 'bg-[#8f94ae]'}`} />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <button onClick={onClose ?? (() => go('home'))} aria-label="Close the journey" className="flex-shrink-0 size-[32px] flex items-center justify-center rounded-full hover:bg-[#f0f4fa]">
        <span className="block w-[20px] h-[20px] overflow-hidden"><img src={closeCircleSrc} alt="" width={52} height={20} className="max-w-none" /></span>
      </button>
    </div>
  );
}

/* ── Progress banner: ring + title + action ─────────────────────────── */
export function Ring({ percent }: { percent: number }) {
  const r = 27, C = 2 * Math.PI * r, off = C * (1 - percent / 100);
  return (
    <div className="relative flex-shrink-0 size-[64px]">
      <svg viewBox="0 0 64 64" width="64" height="64">
        <circle cx="32" cy="32" r={r} fill="none" stroke="#e6eaf2" strokeWidth="6" />
        <circle cx="32" cy="32" r={r} fill="none" stroke="#1aac72" strokeWidth="6" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={off} transform="rotate(-90 32 32)" />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[16px] text-[#1aac72] font-semibold" style={{ fontFamily: FONT }}>{percent}%</span>
    </div>
  );
}
export function ProgressBanner({ percent, title, subtitle, action }: { percent: number; title: string; subtitle: string; action?: React.ReactNode }) {
  return (
    <div className="bg-white rounded-[8px] px-[24px] py-[16px] flex items-center justify-between gap-[16px] flex-wrap shadow-[0px_5px_32px_rgba(143,155,186,0.10)]" style={{ fontFamily: FONT }}>
      <div className="flex items-center gap-[16px]">
        <Ring percent={percent} />
        <div>
          <p className="text-[20px] text-[#0e1b3d] font-bold">{title}</p>
          <p className="text-[14px] text-[#455174]">{subtitle}</p>
        </div>
      </div>
      {action}
    </div>
  );
}

/* ── Big success tick ───────────────────────────────────────────────── */
export function SuccessTick() {
  return (
    <div className="size-[120px] rounded-full bg-[#c9f0e2] flex items-center justify-center" aria-hidden>
      <div className="size-[80px] rounded-full bg-[#1fa37a] flex items-center justify-center">
        <svg viewBox="0 0 24 24" className="size-[40px]" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
      </div>
    </div>
  );
}

/* ── Sticky bottom action bar ───────────────────────────────────────── */
export function BottomBar({ left, right }: { left?: React.ReactNode; right?: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-[20] bg-white px-4 sm:px-[40px] py-[20px] flex items-center justify-between gap-[12px] flex-wrap drop-shadow-[0px_-4px_12px_rgba(0,0,0,0.08)]" style={{ fontFamily: FONT }}>
      <div className="flex items-center gap-[12px] flex-wrap">{left}</div>
      <div className="flex items-center gap-[12px] flex-wrap">{right}</div>
    </div>
  );
}

/* ── Page frame ─────────────────────────────────────────────────────── */
export function JourneyPage({ crumbs, step, stepDone, showCompany = true, bg = '#f6f8fc', bottom, children }: {
  crumbs: string[]; step?: number; stepDone?: boolean; showCompany?: boolean; bg?: string; bottom?: React.ReactNode; children: React.ReactNode;
}) {
  const go = useJourneyNav();
  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: FONT, background: bg }}>
      <Header />
      <main className="flex-1 w-full px-4 sm:px-[40px] pt-[18px] pb-[32px]">
        <div className="flex items-center justify-between gap-[12px] flex-wrap mb-[18px]">
          <Breadcrumb items={crumbs} onHome={() => go('home')} />
          {showCompany && <CompanyChip />}
        </div>
        {step !== undefined && <div className="mb-[24px] max-w-[1245px] mx-auto"><JourneyStepper active={step} activeDone={stepDone} /></div>}
        {children}
      </main>
      {bottom}
    </div>
  );
}
