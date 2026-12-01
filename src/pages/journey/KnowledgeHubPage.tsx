/* Knowledge Hub → "Help & Guides" — Figma node 1:19648.
   Left "Services" sidebar (business-unit filter, search, service list) + right tabbed
   content (Information, Tutorials, Common FAQ's, Updates, Downloads). Selecting a service
   or tab swaps the content; accordions expand. `?service=Name` pre-selects a service
   (used by the header's Service Name Search). */
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { JourneyPage } from '../../components/journey/shell';
import { DhAmount } from '../../components/Dh';
import { BUSINESS_UNITS, SERVICES } from '../../components/header/services';
import arrowDownSrc from '../../assets/header/khub/arrow-down.svg';
import searchSrc from '../../assets/header/search/search.svg';
import tabInformationSrc from '../../assets/header/khub/tab-information.svg';
import tabTutorialsSrc from '../../assets/header/khub/tab-tutorials.svg';
import tabFaqSrc from '../../assets/header/khub/tab-faq.svg';
import tabUpdatesSrc from '../../assets/header/khub/tab-updates.svg';
import tabDownloadsSrc from '../../assets/header/khub/tab-downloads.svg';
import connectorSrc from '../../assets/header/khub/connector.svg';
import plusSrc from '../../assets/header/khub/plus.svg';

/* ── sample content per service ────────────────────────────────────── */
type Guide = {
  about: string;
  steps: { title: string; text: string }[];
  details: string[];
  fees: { item: string; amount: string }[];
  docs: string[];
};
const DEFAULT_STEPS = [
  { title: 'Submit Application', text: 'Submit the application through all available channels.' },
  { title: 'Pay Fee', text: 'Make the payment and pay the applicable service fees.' },
  { title: 'Confirmation', text: 'Receive an email with the company registration and the customs code.' },
];
const GUIDES: Record<string, Partial<Guide>> = {
  'Berth Booking': {
    about: 'This service allows customers to register their business with Customs to allow them officially and legally transact with Dubai Customs.',
    details: ['Book a berthing window for a vessel calling at Jebel Ali or Port Rashid.', 'Bookings can be amended up to 24 hours before the vessel ETA.', 'Available 24/7 through Dubai Trade.'],
    fees: [{ item: 'Berth booking request', amount: '150.00' }, { item: 'Amendment fee', amount: '50.00' }],
  },
  'Trade +': {
    about: 'Trade + lets importers view, request and track Delivery Orders (DDO) for their shipments in one place.',
    steps: [
      { title: 'Search Shipment', text: 'Find your bill of lading or container number.' },
      { title: 'Request DDO', text: 'Raise a delivery order request to the shipping line.' },
      { title: 'Receive DDO', text: 'Download the issued DDO and continue to clearance.' },
    ],
  },
  Manifest: { about: 'Submit and amend import / export cargo manifests for vessels calling at DP World terminals.' },
  Payments: { about: 'Pay customs duties, port charges and service fees online using a single secure checkout.' },
  NOC: { about: 'Apply for a No Objection Certificate required for the movement of restricted goods.' },
};
function guideFor(name: string): Guide {
  const g = GUIDES[name] ?? {};
  return {
    about: g.about ?? `This service allows customers to apply for ${name} online and track the request until it is completed.`,
    steps: g.steps ?? DEFAULT_STEPS,
    details: g.details ?? [`${name} is available 24/7 through the Dubai Trade portal.`, 'Average processing time is one working day.', 'Status notifications are sent by email and SMS.'],
    fees: g.fees ?? [{ item: `${name} application`, amount: '100.00' }, { item: 'Knowledge and innovation fee', amount: '20.00' }],
    docs: g.docs ?? ['Valid trade licence', 'Commercial invoice', 'Bill of lading / airway bill', 'Authorisation letter (if applying on behalf of a company)'],
  };
}

const TABS = [
  { key: 'info', label: 'Information', icon: tabInformationSrc },
  { key: 'tutorials', label: 'Tutorials', icon: tabTutorialsSrc },
  { key: 'faq', label: 'Common FAQ’s', icon: tabFaqSrc },
  { key: 'updates', label: 'Updates', icon: tabUpdatesSrc },
  { key: 'downloads', label: 'Downloads', icon: tabDownloadsSrc },
] as const;
type TabKey = (typeof TABS)[number]['key'];

/* ── building blocks ───────────────────────────────────────────────── */
function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-[20px] font-medium leading-[normal] text-[#060c28]">{children}</h2>;
}

function Accordion({ title, children, defaultOpen = false }: { title: string; children: ReactNode; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="bg-[#f9f9f9] rounded-[4px]">
      <button
        onClick={() => setOpen(v => !v)}
        aria-expanded={open}
        className="w-full flex items-center justify-between gap-[12px] px-[22px] py-[16px] text-left"
      >
        <span className="text-[20px] font-medium leading-[normal] text-[#060c28]">{title}</span>
        <span className={`size-[28px] rounded-full bg-[#a6a6a6] border border-[#a6a6a6] flex items-center justify-center flex-shrink-0 transition-transform ${open ? 'rotate-45' : ''}`}>
          <img src={plusSrc} alt="" width={14} height={14} />
        </span>
      </button>
      {open && <div className="px-[22px] pb-[20px] text-[14px] leading-[22px] text-[#060c28]">{children}</div>}
    </div>
  );
}

function InformationTab({ service }: { service: string }) {
  const g = guideFor(service);
  return (
    <div className="flex flex-col gap-[40px]">
      <div className="flex flex-col gap-[24px]">
        <SectionTitle>About This Service</SectionTitle>
        <p className="text-[14px] text-black leading-[normal]">
          {g.about}
          <br />
          View the service manual. <a href="#manual" onClick={e => e.preventDefault()} className="text-[#1360d2] hover:underline">Click here</a>
        </p>
      </div>

      <div className="flex flex-col gap-[24px]">
        <SectionTitle>Service Delivery Procedure</SectionTitle>
        <div className="flex flex-wrap xl:flex-nowrap items-center gap-[14px]">
          {g.steps.map((st, i) => (
            <div key={st.title} className="contents">
              <div className="bg-white rounded-[12px] w-[250px] min-h-[160px] px-[22px] py-[16px] flex flex-col gap-[24px] drop-shadow-[0px_4px_12px_rgba(217,217,217,0.53)] flex-shrink-0">
                <span className="size-[32px] rounded-full bg-[#1aac72] flex items-center justify-center text-[16px] font-medium text-white">{i + 1}</span>
                <div className="flex flex-col gap-[8px]">
                  <p className="text-[16px] font-medium text-[#060c28] leading-[normal]">{st.title}</p>
                  <p className="text-[14px] text-black leading-[normal]">{st.text}</p>
                </div>
              </div>
              {i < g.steps.length - 1 && <img src={connectorSrc} alt="" width={90} height={20} className="hidden xl:block flex-shrink-0" />}
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-[22px]">
        <Accordion title="Services Details">
          <ul className="list-disc pl-[20px] flex flex-col gap-[6px]">{g.details.map(d => <li key={d}>{d}</li>)}</ul>
        </Accordion>
        <Accordion title="Service Fee">
          <table className="w-full max-w-[520px]">
            <tbody>
              {g.fees.map(f => (
                <tr key={f.item} className="border-b border-[#e6eaf2] last:border-b-0">
                  <td className="py-[8px] pr-[16px]">{f.item}</td>
                  <td className="py-[8px] text-right font-medium whitespace-nowrap"><DhAmount value={f.amount} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Accordion>
        <Accordion title="Required Documents">
          <ul className="list-disc pl-[20px] flex flex-col gap-[6px]">{g.docs.map(d => <li key={d}>{d}</li>)}</ul>
        </Accordion>
      </div>
    </div>
  );
}

function TutorialsTab({ service }: { service: string }) {
  const vids = [`Getting started with ${service}`, `How to submit a ${service} request`, `Tracking your ${service} status`];
  return (
    <div className="flex flex-col gap-[24px]">
      <SectionTitle>Tutorials</SectionTitle>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-[20px]">
        {vids.map((v, i) => (
          <div key={v} className="bg-white rounded-[12px] overflow-hidden drop-shadow-[0px_4px_12px_rgba(217,217,217,0.53)]">
            <div className="h-[140px] bg-[#0e1b3d] flex items-center justify-center">
              <span className="size-[48px] rounded-full bg-white/20 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="size-[24px]" fill="#fff"><path d="M8 5v14l11-7z" /></svg>
              </span>
            </div>
            <div className="p-[16px]">
              <p className="text-[16px] font-medium text-[#060c28]">{v}</p>
              <p className="text-[14px] text-[#4f5a78] mt-[4px]">{[3, 5, 2][i]} min video</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FaqTab({ service }: { service: string }) {
  const faqs = [
    { q: `Who can apply for ${service}?`, a: 'Any company registered on Dubai Trade with an active trade licence can apply.' },
    { q: 'How long does processing take?', a: 'Most requests are processed within one working day.' },
    { q: 'Can I amend a submitted request?', a: 'Yes — open the request from your dashboard and choose Amend while it is still pending.' },
    { q: 'How do I pay the service fee?', a: 'Fees can be paid online by card, CDR account or Trade Pay during submission.' },
  ];
  return (
    <div className="flex flex-col gap-[22px]">
      <SectionTitle>Common FAQ’s</SectionTitle>
      {faqs.map((f, i) => <Accordion key={f.q} title={f.q} defaultOpen={i === 0}>{f.a}</Accordion>)}
    </div>
  );
}

function UpdatesTab({ service }: { service: string }) {
  const ups = [
    { date: '12 Nov 2024', title: `${service} — new status notifications`, text: 'You will now receive email and SMS updates at every stage of your request.' },
    { date: '28 Sep 2024', title: 'Improved document upload', text: 'Upload multiple documents at once, up to 10 MB each.' },
    { date: '03 Aug 2024', title: 'Service fee update', text: 'Revised fees apply to requests submitted from 1 September 2024.' },
  ];
  return (
    <div className="flex flex-col gap-[16px]">
      <SectionTitle>Updates</SectionTitle>
      {ups.map(u => (
        <div key={u.title} className="border-l-4 border-[#1360d2] bg-[#f8fafd] rounded-[4px] px-[20px] py-[14px]">
          <p className="text-[14px] text-[#4f5a78]">{u.date}</p>
          <p className="text-[16px] font-medium text-[#060c28] mt-[2px]">{u.title}</p>
          <p className="text-[14px] text-[#060c28] mt-[4px]">{u.text}</p>
        </div>
      ))}
    </div>
  );
}

function DownloadsTab({ service }: { service: string }) {
  const files = [`${service} – User Manual.pdf`, `${service} – Quick Reference Guide.pdf`, 'Required Documents Checklist.pdf'];
  const [done, setDone] = useState<Record<string, boolean>>({});
  return (
    <div className="flex flex-col gap-[16px]">
      <SectionTitle>Downloads</SectionTitle>
      {files.map(f => (
        <div key={f} className="flex items-center justify-between gap-[12px] bg-[#f9f9f9] rounded-[4px] px-[20px] py-[14px]">
          <span className="flex items-center gap-[12px] min-w-0">
            <img src={tabDownloadsSrc} alt="" width={18} height={18} />
            <span className="text-[16px] text-[#060c28] truncate">{f}</span>
          </span>
          <button
            onClick={() => setDone(d => ({ ...d, [f]: true }))}
            className={`h-[36px] px-[16px] rounded-[4px] text-[14px] font-medium whitespace-nowrap ${done[f] ? 'bg-[#e8f6ec] text-[#007a1c]' : 'bg-[#1360d2] text-white hover:bg-[#0f4fb0]'}`}
          >
            {done[f] ? 'Downloaded' : 'Download'}
          </button>
        </div>
      ))}
    </div>
  );
}

/* ── page ──────────────────────────────────────────────────────────── */
export default function KnowledgeHubPage() {
  const [params] = useSearchParams();
  const initial = params.get('service');
  const [unit, setUnit] = useState<string>(BUSINESS_UNITS[0]);
  const [unitOpen, setUnitOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [service, setService] = useState(initial && SERVICES.some(s => s.name === initial) ? initial : 'Berth Booking');
  const [tab, setTab] = useState<TabKey>('info');
  const unitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initial && SERVICES.some(s => s.name === initial)) { setService(initial); setTab('info'); }
  }, [initial]);

  useEffect(() => {
    if (!unitOpen) return;
    const onDoc = (e: MouseEvent) => { if (unitRef.current && !unitRef.current.contains(e.target as Node)) setUnitOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [unitOpen]);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICES.filter(s => (unit === BUSINESS_UNITS[0] || s.unit === unit) && (!q || s.name.toLowerCase().includes(q)));
  }, [unit, query]);

  return (
    <JourneyPage crumbs={['Home', 'Knowledge Management']} showCompany={false} bg="#fff">
      <h1 className="text-[32px] font-medium leading-[normal] text-[#051937] mb-[24px]">Help &amp; Guides</h1>

      <div className="flex flex-col lg:flex-row items-start gap-[24px] lg:gap-0">
        {/* Services sidebar */}
        <aside className="w-full lg:w-[325px] flex-shrink-0 bg-[#f8fafd] rounded-[4px] flex flex-col items-center">
          <div className="w-full px-[22px] py-[18px]">
            <h2 className="text-[20px] font-medium leading-[normal] text-[#0e1b3d]">Services</h2>
          </div>
          <div className="w-[calc(100%-22px)] flex flex-col gap-[10px]">
            <div className="relative" ref={unitRef}>
              <button
                onClick={() => setUnitOpen(v => !v)}
                aria-haspopup="listbox"
                aria-expanded={unitOpen}
                className="w-full h-[48px] bg-white border border-[#d5ddfb] rounded-[4px] px-[16px] flex items-center justify-center gap-[8px]"
              >
                <span className="text-[16px] font-medium text-[#1360d2]">{unit}</span>
                <img src={arrowDownSrc} alt="" width={24} height={24} className={`transition-transform ${unitOpen ? 'rotate-180' : ''}`} />
              </button>
              {unitOpen && (
                <ul role="listbox" className="absolute z-20 left-0 right-0 top-[52px] bg-white border border-[#d5ddfb] rounded-[4px] py-[4px] shadow-[0px_4px_20px_rgba(0,0,0,0.1)]">
                  {BUSINESS_UNITS.map(u => (
                    <li key={u}>
                      <button
                        role="option"
                        aria-selected={u === unit}
                        onClick={() => { setUnit(u); setUnitOpen(false); }}
                        className={`w-full text-left px-[16px] py-[10px] text-[14px] hover:bg-[#f0f5fd] ${u === unit ? 'text-[#1360d2] font-medium' : 'text-[#060c28]'}`}
                      >
                        {u}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="h-[48px] bg-white border border-[#d5ddfb] rounded-[4px] px-[8px] flex items-center">
              <input
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="Search For The Services"
                aria-label="Search for the services"
                className="flex-1 min-w-0 px-[4px] bg-transparent outline-none text-[16px] leading-[24px] text-[#060c28] placeholder:text-[#4f5a78]"
              />
              <span className="size-[40px] flex items-center justify-center flex-shrink-0"><img src={searchSrc} alt="" width={24} height={24} /></span>
            </div>
          </div>
          <ul className="w-full max-h-[688px] overflow-y-auto px-[18px] py-[12px] flex flex-col gap-[8px]">
            {list.length === 0 && <li className="p-[18px] text-[14px] text-[#4f5a78]">No services found.</li>}
            {list.map(s => {
              const active = s.name === service;
              return (
                <li key={s.name}>
                  <button
                    onClick={() => { setService(s.name); setTab('info'); }}
                    aria-current={active ? 'true' : undefined}
                    className={`w-full text-left p-[18px] rounded-[4px] font-medium leading-[normal] ${
                      active ? 'bg-[#1360d2] border-l-4 border-[#1360d2] text-white text-[16px]' : 'text-[#4f5a78] text-[14px] hover:bg-[#eef3fc]'
                    }`}
                  >
                    {s.name}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Tabs + content */}
        <section className="flex-1 min-w-0 w-full">
          <div role="tablist" className="border-b border-[#ddd] flex gap-[8px] xl:gap-[34px] px-0 lg:px-[40px] overflow-x-auto no-scrollbar">
            {TABS.map(t => {
              const on = t.key === tab;
              return (
                <button
                  key={t.key}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(t.key)}
                  className={`flex-shrink-0 xl:w-[172px] px-[6px] pt-[16px] pb-[17px] border-b-[3px] text-left ${on ? 'border-[#1360d2]' : 'border-transparent hover:border-[#d5ddfb]'}`}
                >
                  <span className="flex items-center gap-[12px]">
                    {/* Figma tab icons tinted via alpha mask so the active tab's icon turns blue */}
                    <span
                      aria-hidden
                      className="size-[18px] flex-shrink-0"
                      style={{
                        backgroundColor: on ? '#1360d2' : '#051937',
                        maskImage: `url("${t.icon}")`, WebkitMaskImage: `url("${t.icon}")`,
                        maskSize: '18px 18px', WebkitMaskSize: '18px 18px',
                        maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat',
                      }}
                    />
                    <span className={`text-[14px] font-medium leading-[normal] whitespace-nowrap ${on ? 'text-[#1360d2]' : 'text-[#051937]'}`}>{t.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
          <div className="pt-[32px] lg:pl-[40px]" role="tabpanel">
            {tab === 'info' && <InformationTab key={service} service={service} />}
            {tab === 'tutorials' && <TutorialsTab service={service} />}
            {tab === 'faq' && <FaqTab key={service} service={service} />}
            {tab === 'updates' && <UpdatesTab service={service} />}
            {tab === 'downloads' && <DownloadsTab key={service} service={service} />}
          </div>
        </section>
      </div>
    </JourneyPage>
  );
}
