/* Trade + listing toolbar (Figma 8:16901 … 8:16928) and the Advance Filters panel (8:16902). */
import React, { useState } from 'react';
import { FONT } from '../shell';
import { TP } from './assets';
import { Dropdown } from './ui';
import { SEARCH_FIELDS, STATUS_OPTIONS, type SearchField, type StatusFilter } from './data';

export type View = 'list' | 'grid';

export function ListingToolbar({
  filtersOpen, onToggleFilters, searchField, onSearchField, query, onQuery,
  status, onStatus, view, onView, onHelp, onRequest,
}: {
  filtersOpen: boolean; onToggleFilters: () => void;
  searchField: SearchField; onSearchField: (f: SearchField) => void;
  query: string; onQuery: (q: string) => void;
  status: StatusFilter; onStatus: (s: StatusFilter) => void;
  view: View; onView: (v: View) => void;
  onHelp: () => void; onRequest: () => void;
}) {
  return (
    <div className="flex items-center justify-between gap-[16px] flex-wrap" style={{ fontFamily: FONT }}>
      <div className="flex items-center gap-[16px] lg:gap-[24px] flex-wrap">
        {/* Advance Filters */}
        <button
          type="button"
          onClick={onToggleFilters}
          aria-expanded={filtersOpen}
          className={`h-[48px] w-[210px] bg-white border rounded-[4px] pl-[8px] pr-[12px] flex items-center justify-between transition-colors ${filtersOpen ? 'border-[#1360d2]' : 'border-[#d4dcfa] hover:border-[#1360d2]'}`}
        >
          <span className="text-[16px] text-[#4f5a78]">Advance Filters</span>
          <img src={TP.filterList} alt="" width={24} height={24} />
        </button>

        {/* Search bar: field dropdown + input */}
        <div className="h-[48px] w-[316px] max-w-full bg-white border border-[#d5ddfb] rounded-[4px] flex items-center gap-[4px]">
          <Dropdown
            value={searchField}
            options={SEARCH_FIELDS}
            onChange={onSearchField}
            className="h-[48px] -my-px -ml-px shrink-0"
            render={(open) => (
              <span className="h-[48px] border border-[#d5ddfb] rounded-l-[4px] px-[8px] flex items-center gap-[8px] bg-white">
                <span className="text-[14px] font-medium text-[#49454f] whitespace-nowrap">{searchField}</span>
                <img src={TP.arrowDown} alt="" width={24} height={24} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
              </span>
            )}
          />
          <div className="flex-1 min-w-0 flex items-center h-full pl-[4px]">
            <input
              value={query}
              onChange={(e) => onQuery(e.target.value)}
              placeholder="Search"
              aria-label={`Search by ${searchField}`}
              className="flex-1 min-w-0 h-full bg-transparent outline-none text-[16px] text-[#0e1b3d] placeholder:text-[#4f5a78]"
            />
            <span className="size-[48px] flex items-center justify-center shrink-0"><img src={TP.search} alt="" width={24} height={24} /></span>
          </div>
        </div>

        {/* Status */}
        <Dropdown
          value={status}
          options={STATUS_OPTIONS}
          onChange={onStatus}
          className="h-[48px]"
          render={(open) => (
            <span className={`h-[48px] bg-white border rounded-[4px] px-[16px] flex items-center gap-[8px] ${status !== 'All' ? 'border-[#1360d2]' : 'border-[#d5ddfb]'}`}>
              <span className="text-[16px] font-medium text-[#49454f] whitespace-nowrap">{status === 'All' ? 'Status' : status}</span>
              <img src={TP.statusArrowDown} alt="" width={24} height={24} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
            </span>
          )}
        />
      </div>

      <div className="flex items-center gap-[20px] flex-wrap">
        {/* Grid / list view toggle */}
        <div className="relative flex items-center gap-[4px] p-[8px] pl-0 rounded-[8px] bg-[#f4f4f4] shadow-[inset_0px_0px_6px_0px_rgba(0,0,0,0.04)]" role="group" aria-label="Change view">
          {(['grid', 'list'] as View[]).map((v) => {
            const active = view === v;
            const src = v === 'grid' ? (active ? TP.gridViewOn : TP.gridViewOff) : (active ? TP.listViewOn : TP.listViewOff);
            return (
              <button
                key={v}
                type="button"
                aria-pressed={active}
                aria-label={v === 'grid' ? 'Card view' : 'Table view'}
                onClick={() => onView(v)}
                className={`h-[40px] w-[58px] rounded-[6px] flex items-center justify-center transition-colors ${active ? 'bg-white shadow-[0px_0px_12px_0px_rgba(0,0,0,0.12)]' : 'hover:bg-white/60'}`}
              >
                <img src={src} alt="" width={20} height={20} />
              </button>
            );
          })}
        </div>

        <button type="button" onClick={onHelp} className="flex items-center gap-[4px] text-[16px] font-medium text-[#2950e5] hover:underline">
          Need Help <img src={TP.helpOutline} alt="" width={20} height={20} />
        </button>

        <button
          type="button"
          onClick={onRequest}
          className="h-[48px] w-[171px] rounded-[4px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[16px] font-medium shadow-[0px_0px_8px_0px_rgba(28,72,191,0.16)] transition-colors"
        >
          Request DDO
        </button>
      </div>
    </div>
  );
}

/* ── Advance Filters panel ─────────────────────────────────────────── */
export type Filters = {
  vessel: string; rotation: string; inbound: string; outbound: string;
  dischargePort: string; terminal: string; portEta: string; portEtd: string; readReceipt: boolean;
};
export const EMPTY_FILTERS: Filters = { vessel: '', rotation: '', inbound: '', outbound: '', dischargePort: '', terminal: '', portEta: '', portEtd: '', readReceipt: false };

const PORTS = ['Jebel Ali', 'Port Rashid', 'Mina Zayed', 'Khalifa Port'];
const TERMINALS = ['Terminal 1', 'Terminal 2', 'Terminal 3', 'Terminal 4'];

/** Outlined field with the Figma floating label (label sits on the top border). */
function FloatField({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="relative block">
      <span className="absolute left-[12px] -top-[10px] z-[1] bg-white px-[4px] text-[14px] leading-[18px] text-[#1d1b20] whitespace-nowrap">
        {required && <span className="text-[#dc3545]">*</span>}{label}
      </span>
      {children}
    </label>
  );
}

const inputCls = 'w-full h-[48px] rounded-[4px] border border-[#d5ddfb] bg-white px-[16px] text-[16px] text-[#0e1b3d] tracking-[0.5px] outline-none focus:border-[#1360d2] placeholder:text-[#4f5a78]';

export function AdvanceFilters({ value, onChange, onApply, onReset }: {
  value: Filters; onChange: (f: Filters) => void; onApply: () => void; onReset: () => void;
}) {
  const set = <K extends keyof Filters>(k: K, v: Filters[K]) => onChange({ ...value, [k]: v });
  const [focusDate, setFocusDate] = useState<string | null>(null);
  return (
    <div className="bg-white border border-[#d4dcfa] rounded-[8px] p-[20px] pt-[28px] shadow-[0px_5px_32px_0px_rgba(143,155,186,0.10)]" style={{ fontFamily: FONT }}>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[28px] items-end">
        <FloatField label="Vessel"><input className={inputCls} placeholder="Place Holder" value={value.vessel} onChange={(e) => set('vessel', e.target.value)} /></FloatField>
        <FloatField label="Rotation Number"><input className={inputCls} placeholder="Place Holder" value={value.rotation} onChange={(e) => set('rotation', e.target.value)} /></FloatField>
        <FloatField label="Inbound Voyage"><input className={inputCls} placeholder="Place Holder" value={value.inbound} onChange={(e) => set('inbound', e.target.value)} /></FloatField>
        <FloatField label="Outbound Voyage"><input className={inputCls} placeholder="Place Holder" value={value.outbound} onChange={(e) => set('outbound', e.target.value)} /></FloatField>

        {([['dischargePort', 'Discharge Port', PORTS], ['terminal', 'Terminal', TERMINALS]] as const).map(([k, label, opts]) => (
          <FloatField key={k} label={label}>
            <div className="relative">
              <select
                className={`${inputCls} h-[56px] rounded-[8px] appearance-none pr-[44px] ${value[k] ? '' : 'text-[#4f5a78]'}`}
                value={value[k]}
                onChange={(e) => set(k, e.target.value)}
              >
                <option value="">Select</option>
                {opts.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <img src={TP.arrowDown} alt="" width={24} height={24} className="pointer-events-none absolute right-[16px] top-1/2 -translate-y-1/2" />
            </div>
          </FloatField>
        ))}

        {([['portEta', 'Port ETA'], ['portEtd', 'Port ETD']] as const).map(([k, label]) => (
          <FloatField key={k} label={label} required>
            <div className="relative">
              <input
                type={focusDate === k || value[k] ? 'date' : 'text'}
                placeholder="08/17/2023"
                onFocus={() => setFocusDate(k)}
                onBlur={() => setFocusDate(null)}
                className={`${inputCls} h-[56px] rounded-[8px] pr-[48px] [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-[12px] [&::-webkit-calendar-picker-indicator]:w-[24px] [&::-webkit-calendar-picker-indicator]:cursor-pointer`}
                value={value[k]}
                onChange={(e) => set(k, e.target.value)}
              />
              <img src={TP.calendar} alt="" width={24} height={24} className="pointer-events-none absolute right-[12px] top-1/2 -translate-y-1/2" />
            </div>
          </FloatField>
        ))}

        <button
          type="button"
          onClick={() => set('readReceipt', !value.readReceipt)}
          aria-pressed={value.readReceipt}
          className="h-[56px] flex items-center gap-[15px] px-[10px] rounded-[4px] text-left"
        >
          <img src={value.readReceipt ? TP.checkboxChecked : TP.checkboxBlankFilter} alt="" width={24} height={24} />
          <span className="text-[16px] text-[#0e1b3d]">Read Receipt</span>
        </button>

        {/* Reset / Apply — inline, last item of the same grid (project rule) */}
        <div className="flex items-center gap-[12px] h-[56px]">
          <button type="button" onClick={onReset} className="flex-1 h-[48px] rounded-[6px] border border-[#2950e5] text-[#2950e5] text-[16px] font-medium bg-white hover:bg-[#f0f5fd] shadow-[0px_0px_8px_0px_rgba(28,72,191,0.16)]">Reset</button>
          <button type="button" onClick={onApply} className="flex-1 h-[48px] rounded-[6px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[16px] font-medium shadow-[0px_0px_8px_0px_rgba(28,72,191,0.16)]">Apply</button>
        </div>
      </div>
    </div>
  );
}
