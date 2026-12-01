/* Advance Filters panel for the CT e-Payment listing (Figma 10:18000).
   Fields in a 4-up grid; Apply / Reset sit inline as the last grid item (project rule). */
import { useState } from 'react';
import { FONT } from '../shell';
import { DateInput } from '../../DatePicker';
import arrowDownSrc from '../../../assets/journey/payments/arrow-down.svg';
import checkBlankSrc from '../../../assets/journey/payments/check-blank.svg';

export type PaymentFilters = Record<string, string>;

const TEXT_FIELDS = [
  { key: 'vessel', label: 'Vessel' },
  { key: 'rotation', label: 'Rotation Number' },
  { key: 'inbound', label: 'Inbound Voyage' },
  { key: 'outbound', label: 'Outbound Voyage' },
];
const SELECT_FIELDS = [
  { key: 'dischargePort', label: 'Discharge Port', options: ['Jebel Ali', 'Mina Rashid', 'Port Khalid'] },
  { key: 'terminal', label: 'Terminal', options: ['Terminal 1', 'Terminal 2', 'Terminal 3'] },
];

function FieldLabel({ children }: { children: string }) {
  return <span className="absolute left-[12px] -top-[10px] px-[4px] bg-white text-[14px] leading-[18px] text-[#1d1b20] pointer-events-none whitespace-nowrap">{children}</span>;
}

export default function PaymentsAdvanceFilters({ values, onChange, onApply, onReset, onClose }: {
  values: PaymentFilters;
  onChange: (key: string, value: string) => void;
  onApply: () => void;
  onReset: () => void;
  onClose: () => void;
}) {
  const [readReceipt, setReadReceipt] = useState(values.readReceipt === 'yes');
  return (
    <div className="relative bg-white rounded-[8px] border border-[#d5ddfb] px-[20px] pt-[28px] pb-[20px] shadow-[4px_4px_30px_rgba(0,0,0,0.12)]" style={{ fontFamily: FONT }}>
      <button type="button" onClick={onClose} aria-label="Close advance filters"
        className="absolute top-[8px] right-[8px] size-[28px] flex items-center justify-center rounded-full text-[#4f5a78] hover:bg-[#f0f4ff] hover:text-[#0e1b3d]">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-[16px] gap-y-[20px] pt-[6px]">
        {TEXT_FIELDS.map(f => (
          <label key={f.key} className="relative block">
            <input value={values[f.key] ?? ''} onChange={e => onChange(f.key, e.target.value)} placeholder="Place holder"
              className="h-[56px] w-full rounded-[4px] border border-[#d5ddfb] bg-white px-[16px] text-[16px] tracking-[0.5px] text-[#0e1b3d] placeholder:text-[#4f5a78] focus:outline-none focus:border-[#1360d2]" />
            <FieldLabel>{f.label}</FieldLabel>
          </label>
        ))}
        {SELECT_FIELDS.map(f => (
          <label key={f.key} className="relative block">
            <select value={values[f.key] ?? ''} onChange={e => onChange(f.key, e.target.value)}
              className={`h-[56px] w-full appearance-none rounded-[8px] border border-[#d5ddfb] bg-white pl-[16px] pr-[44px] text-[16px] tracking-[0.5px] focus:outline-none focus:border-[#1360d2] ${values[f.key] ? 'text-[#0e1b3d]' : 'text-[#4f5a78]'}`}>
              <option value="">Select</option>
              {f.options.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            <img src={arrowDownSrc} alt="" width={24} height={24} className="absolute right-[14px] top-1/2 -translate-y-1/2 pointer-events-none" />
            <FieldLabel>{f.label}</FieldLabel>
          </label>
        ))}
        <DateInput label="Port ETA" value={values.portEta ?? ''} onChange={v => onChange('portEta', v)} />
        <DateInput label="Port ETD" value={values.portEtd ?? ''} onChange={v => onChange('portEtd', v)} />
        <button type="button" role="checkbox" aria-checked={readReceipt}
          onClick={() => { const next = !readReceipt; setReadReceipt(next); onChange('readReceipt', next ? 'yes' : ''); }}
          className="h-[56px] flex items-center gap-[15px] px-[10px] rounded-[3px] text-left hover:bg-[#f7faff]">
          {readReceipt ? (
            <span aria-hidden className="size-[24px] flex items-center justify-center">
              <span className="size-[18px] rounded-[2px] bg-[#1360d2] flex items-center justify-center">
                <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3 7-7" /></svg>
              </span>
            </span>
          ) : <img src={checkBlankSrc} alt="" width={24} height={24} />}
          <span className="text-[16px] leading-[24px] text-[#0e1b3d]">Read Receipt</span>
        </button>

        {/* Apply / Reset — inline, right after the last field */}
        <div className="flex items-center gap-[8px] self-end">
          <button type="button" onClick={() => { setReadReceipt(false); onReset(); }}
            className="h-[48px] w-[146px] rounded-[6px] border border-[#1360d2] bg-white text-[14px] font-medium text-[#1360d2] shadow-[0px_0px_8px_rgba(28,72,191,0.16)] hover:bg-[#f0f5fd]">Reset</button>
          <button type="button" onClick={onApply}
            className="h-[48px] w-[146px] rounded-[6px] bg-[#1360d2] text-[14px] font-medium text-white shadow-[0px_0px_8px_rgba(28,72,191,0.16)] hover:bg-[#0f4fb0]">Apply</button>
        </div>
      </div>
    </div>
  );
}
