/* Sections of "Create Digital Delivery Order" — Figma 8:17398 (before Start Journey) and 8:17114 (after). */
import React, { useState } from 'react';
import { FONT } from '../shell';
import Dh, { DhAmount } from '../../Dh';
import { TP } from './assets';

/* ── Rotation information form (8:17430) ───────────────────────────── */
export type RotationValues = { shippingAgent: string; bol: string; noc: string };

function RotationInput({ label, value, onChange, disabled }: { label: string; value: string; onChange: (v: string) => void; disabled?: boolean }) {
  const [focus, setFocus] = useState(false);
  const floated = focus || value !== '';
  return (
    <label className="relative block h-[56px]">
      <span
        className={`pointer-events-none absolute left-[12px] px-[4px] bg-white transition-all whitespace-nowrap ${floated ? '-top-[10px] text-[14px] leading-[18px] text-[#4f5a78]' : 'top-1/2 -translate-y-1/2 text-[16px] text-[#212121]'}`}
      >
        <span className="text-[#ea2428]">*</span>{label}
      </span>
      <input
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        className="h-full w-full rounded-[4px] border-[1.4px] border-[#d5ddfb] bg-white px-[16px] text-[16px] text-[#0e1b3d] outline-none focus:border-[#1360d2] disabled:bg-[#f8fafd]"
      />
    </label>
  );
}

export function RotationForm({ values, onChange, onStart, loading, started }: {
  values: RotationValues; onChange: (v: RotationValues) => void; onStart: () => void; loading: boolean; started: boolean;
}) {
  return (
    <section className="bg-white rounded-[8px] px-[20px] lg:px-[40px] py-[20px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)]" style={{ fontFamily: FONT }}>
      <h2 className="text-[16px] font-medium text-[#111838]">Enter Rotation Information to Get Started</h2>
      <div className="mt-[22px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-[30px] gap-y-[20px] items-center">
        <RotationInput label="Shipping Agent" value={values.shippingAgent} onChange={(v) => onChange({ ...values, shippingAgent: v })} />
        <RotationInput label="BOL Number" value={values.bol} onChange={(v) => onChange({ ...values, bol: v })} />
        <RotationInput label="NOC Number" value={values.noc} onChange={(v) => onChange({ ...values, noc: v })} />
        <div>
          <button
            type="button"
            onClick={onStart}
            disabled={loading}
            className="h-[56px] w-full lg:w-[172px] rounded-[4px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[16px] font-medium inline-flex items-center justify-center gap-[8px] transition-colors disabled:opacity-80 disabled:cursor-wait"
          >
            {loading && <span className="size-[16px] rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden />}
            {loading ? 'Fetching BOL…' : started ? 'Refresh Details' : 'Start Journey'}
          </button>
        </div>
      </div>
    </section>
  );
}

/* ── Help section (left column of 198:20017) ───────────────────────── */
const HELP_STEPS = [
  'Provide details about vessel and Rotation',
  'Provide details about terminal visits',
  'Provide details about your cargo (General Cargo)',
];

export function HelpSection() {
  return (
    <section style={{ fontFamily: FONT }}>
      <h2 className="text-[20px] font-medium text-[#060c28]">Help Section</h2>
      <div className="mt-[20px] bg-white rounded-[4px] px-[24px] sm:px-[36px] pt-[31px] pb-[32px]">
        {/* Vertical stepper */}
        <ol className="relative pl-0">
          <img src={TP.stepLine} alt="" aria-hidden className="absolute left-[11.5px] top-[20px] w-[3px] h-[calc(100%-40px)]" />
          {HELP_STEPS.map((s, i) => (
            <li key={s} className="relative flex items-start gap-[24px] min-h-[87px]">
              <span className="relative size-[26px] shrink-0">
                <img src={i === 2 ? TP.stepItem : TP.stepIndicator} alt="" width={26} height={26} className="absolute inset-0" />
                <span className="absolute inset-0 flex items-center justify-center text-[14px] text-white">{i + 1}</span>
              </span>
              <span className="pt-[3px] text-[16px] text-[#060c28]">{s}</span>
            </li>
          ))}
          <li className="relative flex items-start gap-[24px]">
            <span className="relative size-[26px] shrink-0">
              <img src={TP.stepDoneCircle} alt="" width={26} height={26} className="absolute inset-0" />
              <img src={TP.stepDoneCheck} alt="" width={12} height={8} className="absolute left-[7px] top-[9px]" />
            </span>
            <span className="pt-[3px] max-w-[392px]">
              <span className="block text-[16px] leading-[24px] text-[#060c28]">The Booking gets approved automatically and rotational number will be generated</span>
              <span className="block mt-[6px] text-[14px] text-[#4f5a78]">(If Requested 8hrs prior to arrival)</span>
            </span>
          </li>
        </ol>

        <div className="mt-[30px] -mx-[4px] bg-[#f8fafd] px-[24px] sm:px-[32px] py-[24px]">
          <h3 className="text-[18px] font-medium text-[#060c28]">To Complete this service you will need</h3>
          <ol className="mt-[20px] list-decimal pl-[24px] text-[16px] text-[#4f5a78] space-y-[4px]">
            <li>To have registered your vessel.</li>
          </ol>
          <button type="button" className="mt-[8px] text-[14px] font-semibold text-[#2f80ed] hover:underline">How to register a Vessel</button>
          <ol start={2} className="mt-[16px] list-decimal pl-[24px] text-[16px] text-[#4f5a78]">
            <li>For containerized vessels you will need to have completed a shipping service schedule.</li>
          </ol>
          <button type="button" className="mt-[8px] text-[14px] font-semibold text-[#2f80ed] hover:underline">How to add a shipping service schedule</button>
        </div>
      </div>
    </section>
  );
}

/* ── Updates / Tutorials / Help-Support + FAQ (right column of 198:20017) ── */
const UPDATES = ['A new version has been released.', 'A new version has been released.', 'A new version released.', 'A new version has been released.'];
const FAQS = [
  { q: 'How many step are there in the berth booking complete process ?', a: 'There are four steps: provide vessel and rotation details, terminal visits, cargo details, then the booking is approved automatically.' },
  { q: 'What all information do I need to complete Berth Booking', a: 'You need a registered vessel and, for containerized vessels, a completed shipping service schedule.' },
  { q: 'How can I track my last Berth Booking ?', a: 'Open Trade + and use the Track DDO tab to follow the status of every request.' },
];
const TABS = ['Updates', 'Tutorials', 'Help/Support'] as const;

export function UpdatesPanel() {
  const [tab, setTab] = useState<(typeof TABS)[number]>('Updates');
  const [spin, setSpin] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <section style={{ fontFamily: FONT }}>
      <div role="tablist" className="inline-flex items-center gap-[30px] bg-white rounded-[4px] h-[48px] px-[21px]">
        {TABS.map((t) => {
          const active = tab === t;
          return (
            <button
              key={t}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setTab(t)}
              className={`h-[32px] rounded-[6px] text-[14px] whitespace-nowrap transition-colors ${active ? 'w-[116px] bg-[#1360d2] text-white font-medium shadow-[0px_0px_8px_0px_rgba(28,72,191,0.16)]' : 'px-[6px] text-[#4f5a78] hover:text-[#1360d2]'}`}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div className="mt-[8px] bg-white rounded-[4px] px-[24px] sm:px-[36px] pt-[24px] pb-[17px]">
        <div className="flex items-center justify-between gap-[12px]">
          <p className="text-[14px] text-[#4f5a78]">Last updated on 12th march 2024&nbsp; at 13:45:00</p>
          <button type="button" aria-label="Refresh updates" onClick={() => { setSpin(true); setTimeout(() => setSpin(false), 700); }} className="shrink-0 p-[2px]">
            <img src={TP.refresh} alt="" width={27} height={20} className={spin ? 'animate-spin' : ''} />
          </button>
        </div>
        <ul className="mt-[18px] flex flex-col gap-[10px]">
          {(tab === 'Updates' ? UPDATES : tab === 'Tutorials' ? ['How to request a Digital Delivery Order', 'Tracking your DDO status'] : ['Contact Dubai Trade support', 'Raise a service ticket']).map((t, i) => (
            <li key={t + i} className="relative bg-white rounded-[4px] h-[87px] pl-[72px] pr-[16px] pt-[14px] drop-shadow-[0px_4px_5px_rgba(0,0,0,0.06)] shadow-[0px_0px_1px_rgba(0,0,0,0.08)]">
              <span className="absolute left-[16px] top-[16px] size-[40px] rounded-[10px] border border-[#7681ab] flex items-center justify-center" aria-hidden>
                <img src={TP.news} alt="" width={24} height={21} />
              </span>
              <p className="text-[16px] font-medium text-[#060c28] truncate">{t}</p>
              <button type="button" className="text-[14px] font-semibold text-[#2950e5] hover:underline">{tab === 'Updates' ? 'See what’s new' : 'Open'}</button>
              <span className="absolute right-[16px] bottom-[10px] text-[14px] text-[#4f5a78]">Jan 20, 2023</span>
            </li>
          ))}
        </ul>
      </div>

      <h2 className="mt-[28px] text-[20px] font-medium text-[#060c28]">FAQ</h2>
      <div className="mt-[14px] bg-white rounded-[8px] px-[21px] py-[18px]">
        <p className="text-[16px] text-[#4f5a78]">Recently Asked Question</p>
        <ul className="mt-[8px] divide-y divide-[#eef1f8]">
          {FAQS.map((f, i) => {
            const open = openFaq === i;
            return (
              <li key={f.q}>
                <button type="button" aria-expanded={open} onClick={() => setOpenFaq(open ? null : i)} className="w-full flex items-start justify-between gap-[16px] py-[12px] text-left">
                  <span className="text-[18px] text-[#060c28]">{f.q}</span>
                  <img src={TP.faqChevron} alt="" width={18} height={11} className={`mt-[9px] shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && <p className="pb-[14px] text-[16px] text-[#4f5a78]">{f.a}</p>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ── BOL details strip (8:17190) ───────────────────────────────────── */
export function BolDetails({ rotation }: { rotation: RotationValues }) {
  const items: [string, string][] = [
    ['B/L Type', 'EBL'],
    ['Vessel Name', 'Vessel Name'],
    ['Consignee Name', 'Landmark LLC'],
    ['Vessel ETA', '24/11/2025'],
    ['Vessel ATA', '24/11/2025'],
    ['Voyage Number', '132456488'],
    ['Container Count', '02'],
    ['Importer Code', '12124325'],
    ['Rotation Number', '823228'],
  ];
  return (
    <section style={{ fontFamily: FONT }}>
      <div className="flex items-center justify-between gap-[12px] flex-wrap">
        <h2 className="text-[20px] font-medium text-[#060c28]">BOL Details</h2>
        <p className="text-[14px] text-[#4f5a78]">
          Shipping Agent <span className="font-medium text-[#0e1b3d]">{rotation.shippingAgent}</span> · BOL <span className="font-medium text-[#0e1b3d]">{rotation.bol}</span> · NOC <span className="font-medium text-[#0e1b3d]">{rotation.noc}</span>
        </p>
      </div>
      <div className="mt-[21px] bg-white rounded-[8px] p-[30px] shadow-[0px_4px_16px_0px_rgba(0,0,0,0.08)] flex flex-wrap gap-x-[40px] gap-y-[29px]">
        {items.map(([l, v]) => (
          <div key={l} className="flex flex-col gap-[8px] min-w-[84px]">
            <span className="text-[14px] text-[#0e1b3d]">{l}</span>
            <span className="text-[16px] font-medium text-[#0e1b3d] whitespace-nowrap">{v}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Party detail cards (426:19692) ────────────────────────────────── */
const PARTIES = [
  { title: 'Requesting Party Details *', party: 'Landmark LLC', person: 'rashid', email: 'trader@gmail.com', mobile: '+971 -55-44-55465' },
  { title: 'B/L Party Details *', party: 'F7100-SONY GULF FZE', person: 'agent1', email: 'agent@gmail.com', mobile: '+971 -55-65-89879' },
  { title: 'DO Party Details *', party: 'Landmark LLC', person: 'rashid', email: 'trader@gmail.com', mobile: '+971 -55-58-12564' },
];

function ReadField({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[14px] leading-[20px] text-[#0e1b3d]">{label}</p>
      <p className="mt-[6px] h-[40px] rounded-[4px] border border-[#d5ddfb] bg-[#efefef] px-[12px] flex items-center text-[16px] font-medium text-[#0e1b3d] truncate" title={value}>{value}</p>
    </div>
  );
}

function Panel({ title, children, className = '' }: { title: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={`bg-white border border-[#cee2ff] ${className}`} style={{ fontFamily: FONT }}>
      <header className="h-[48px] px-[17px] flex items-center border-b border-[#cee2ff] text-[14px] text-[#0e1b3d]">{title}</header>
      {children}
    </section>
  );
}

export function PartyCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-[20px]">
      {PARTIES.map((p) => (
        <Panel key={p.title} title={p.title}>
          <div className="grid grid-cols-2 gap-x-[30px] gap-y-[22px] px-[17px] pt-[12px] pb-[28px]">
            <ReadField label="Requesting" value={p.party} />
            <ReadField label="Representative Person" value={p.person} />
            <ReadField label="Email" value={p.email} />
            <ReadField label="Mobile Number" value={p.mobile} />
          </div>
        </Panel>
      ))}
    </div>
  );
}

/* ── Invoice details (426:19400) ───────────────────────────────────── */
export function InvoiceDetails() {
  const [checked, setChecked] = useState(false);
  const head = ['Invoice No', 'Invoice Type', 'Invoice Currency', 'Invoice Value', 'Payment Status', 'Payment Status', 'Actions'];
  return (
    <Panel title={<span className="text-[16px]">Invoice Details</span>} className="border-[#b8d5ff]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[960px]" style={{ borderCollapse: 'collapse' }}>
          <thead>
            <tr className="bg-[#e2ebf9] h-[38px]">
              <th className="w-[64px]" aria-label="Select" />
              {head.map((h, i) => <th key={h + i} className="text-left px-[12px] text-[14px] font-normal text-[#0e1b3d] whitespace-nowrap">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr className="h-[66px]">
              <td className="pl-[25px]">
                <button type="button" role="checkbox" aria-checked={checked} aria-label="Select invoice 878789489" onClick={() => setChecked((c) => !c)} className="relative size-[26px] block">
                  <img src={checked ? TP.checkboxChecked : TP.checkbox26} alt="" width={checked ? 24 : 26} height={checked ? 24 : 26} className="absolute inset-0 m-auto" />
                </button>
              </td>
              <td className="px-[12px] text-[14px] font-bold text-[#0e1b3d]">878789489</td>
              <td className="px-[12px] text-[14px] font-bold text-[#0e1b3d]">Other</td>
              <td className="px-[12px] text-[14px] font-bold text-[#0e1b3d]"><Dh /></td>
              <td className="px-[12px] text-[14px] font-bold text-[#0e1b3d]"><DhAmount value="11.50" /></td>
              <td className="px-[12px] text-[14px] font-bold text-[#0e1b3d] whitespace-nowrap">Payment Not Initiated</td>
              <td className="px-[12px] text-[14px] font-bold text-[#0e1b3d] whitespace-nowrap">Payment Not Initiated</td>
              <td className="px-[12px]">
                <img src={TP.moreVert} alt="" width={24} height={24} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>
  );
}

/* ── Payment details + DO details (426:19693) ──────────────────────── */
const PAYMENT_OPTIONS = ['Credit Customer', 'Online Payment', 'Advance Deposit'];

export function PaymentAndDo() {
  const [option, setOption] = useState('');
  const [validity, setValidity] = useState('2024-06-30');
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
      <Panel title="Payment Details" className="border-[#b8d5ff]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[24px] px-[27px] pt-[20px] pb-[26px]">
          <div>
            <p className="text-[14px] text-[#0e1b3d]">To be Paid</p>
            <p className="mt-[8px] h-[40px] rounded-[4px] border border-[#d5ddfb] px-[24px] flex items-center text-[16px] font-medium text-[#0e1b3d]">-</p>
          </div>
          <label className="block">
            <span className="text-[14px] text-[#0e1b3d]">Payment Option</span>
            <span className="relative mt-[8px] block">
              <select
                value={option}
                onChange={(e) => setOption(e.target.value)}
                className={`h-[40px] w-full appearance-none rounded-[4px] border border-[#d5ddfb] bg-[#fafafa] pl-[12px] pr-[44px] text-[16px] font-medium outline-none focus:border-[#1360d2] ${option ? 'text-[#0e1b3d]' : 'text-[#4f5a78]'}`}
              >
                <option value="">Credit Customer</option>
                {PAYMENT_OPTIONS.slice(1).map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <img src={TP.selectChevron} alt="" width={27} height={24} className="pointer-events-none absolute right-[11px] top-1/2 -translate-y-1/2" />
            </span>
          </label>
        </div>
      </Panel>
      <Panel title="DO Details" className="border-[#b8d5ff]">
        <div className="px-[26px] pt-[25px] pb-[21px]">
          <label className="block max-w-[260px]">
            <span className="text-[14px] text-[#0e1b3d]">DO Validity Date</span>
            <input type="date" value={validity} onChange={(e) => setValidity(e.target.value)} className="mt-[8px] h-[40px] w-full rounded-[4px] border border-[#d5ddfb] bg-white px-[12px] text-[16px] font-medium text-[#0e1b3d] outline-none focus:border-[#1360d2]" />
          </label>
        </div>
      </Panel>
    </div>
  );
}

/* ── Remarks (8:17340) ─────────────────────────────────────────────── */
export function Remarks() {
  const [v, setV] = useState('A180');
  return (
    <Panel title="Remarks" className="border-[#b8d5ff]">
      <div className="px-[26px] pt-[22px] pb-[18px]">
        <textarea value={v} onChange={(e) => setV(e.target.value)} aria-label="Remarks" rows={3} className="w-full min-h-[76px] rounded-[4px] border border-[#d5ddfb] px-[14px] py-[6px] text-[16px] font-medium leading-[24px] text-[#0e1b3d] outline-none focus:border-[#1360d2] resize-y" />
      </div>
    </Panel>
  );
}
