/* Cargo Waves → Create Order building blocks (Figma 10:23584): order stepper, BOE summary,
   container block, recommendation panel. */
import React from 'react';
import { FONT } from '../shell';
import Dh from '../../Dh';
import { Checkbox, Radio, Select, SlotField, type Slot } from './ui';
import { DESTINATIONS, HAULIERS, MARKET_RECS, MY_RECS, type Container, type Order } from './data';
import stepDoneSrc from '../../../assets/journey/cargowaves/step-done.svg';
import stepActiveSrc from '../../../assets/journey/cargowaves/step-active.svg';
import stepPendingSrc from '../../../assets/journey/cargowaves/step-pending.svg';
import collapseSrc from '../../../assets/journey/cargowaves/accordion-collapse.svg';
import infoSrc from '../../../assets/journey/cargowaves/info.svg';

/* ── Order stepper (Figma "Booking Journey" 10:27037) ── */
export function OrderStepper() {
  const trail = <span aria-hidden className="h-[2px] w-[40px] sm:w-[88px] bg-[#1360d2] flex-shrink-0" />;
  return (
    <div className="bg-white rounded-[8px] p-[20px] shadow-[0px_5px_32px_0px_rgba(143,155,186,0.16)] flex justify-center overflow-x-auto" style={{ fontFamily: FONT }}>
      <ol className="flex items-center gap-[8px] min-w-max" aria-label="Create order steps">
        <li className="flex items-center gap-[4px] py-[4px]">
          <img src={stepDoneSrc} alt="" width={24} height={24} className="block" />
          <span className="text-[14px] font-bold text-[#219653] whitespace-nowrap">Order Selection</span>
        </li>
        {trail}
        <li className="flex items-center gap-[4px] py-[4px]" aria-current="step">
          <img src={stepActiveSrc} alt="" width={24} height={24} className="block" />
          <span className="text-[17px] font-medium text-[#1360d2] whitespace-nowrap">Container, Hauler &amp; Token Slot Selection</span>
        </li>
        {trail}
        <li className="flex items-center gap-[4px] py-[4px]">
          <img src={stepPendingSrc} alt="" width={24} height={24} className="block" />
          <span className="text-[17px] font-medium text-[#455174] whitespace-nowrap">Booking Confirmation</span>
        </li>
      </ol>
    </div>
  );
}

/* ── Labelled drop-down used in the top configuration row ── */
export function FieldSelect({ label, ...rest }: { label: string } & React.ComponentProps<typeof Select>) {
  return (
    <div className="flex flex-col gap-[8px] w-full min-w-0">
      <span className="text-[16px] leading-[25px] text-[#0e1b3d] whitespace-nowrap">{label}</span>
      <Select {...rest} ariaLabel={label.replace('*', '')} />
    </div>
  );
}

/* ── BOE summary header (Figma "Containers For BOE") ── */
export function BoeSummary({ order, open, onToggle }: { order: Order; open: boolean; onToggle: () => void }) {
  const item = (label: string, value: string) => (
    <div className="flex flex-col gap-[6px] pr-[16px]">
      <span className="text-[16px] leading-[24px] text-[#4f5a78] whitespace-nowrap">{label}</span>
      <span className="text-[16px] text-[#0e1b3d] whitespace-nowrap">{value}</span>
    </div>
  );
  return (
    <div className="bg-white px-[18px] py-[16px] flex items-center justify-between gap-[16px] shadow-[0px_5px_10px_rgba(0,0,0,0.05)]">
      <div className="flex flex-col gap-[4px] min-w-0">
        <p className="h-[32px] flex items-center text-[22px] font-bold text-[#0e1b3d]">{order.boe}</p>
        <div className="flex flex-wrap gap-x-[24px] gap-y-[8px]">
          {item('Consignee', order.consignee)}
          {item('Clearing Agents', order.clearingAgent)}
          {item('Point of Delivery', order.pointOfDelivery)}
          {item('Point of Discharge', order.pointOfDischarge)}
        </div>
      </div>
      <button type="button" onClick={onToggle} aria-expanded={open} aria-label={open ? 'Collapse containers' : 'Expand containers'} className="relative size-[24px] flex-shrink-0 rounded hover:bg-[#f0f4fa]">
        <img src={collapseSrc} alt="" width={24} height={24} className="absolute inset-0 block" />
        {!open && <img src={collapseSrc} alt="" width={24} height={24} className="absolute inset-0 block rotate-90" />}
      </button>
    </div>
  );
}

/* ── Container block (Figma "Containers Table" header + "Containers" row) ── */
export type ContainerSel = { checked: boolean; dest: string; haulier: string; slot: Slot };

export function ContainerBlock({ container, sel, allChecked, onAll, onChange }: {
  container: Container; sel: ContainerSel; allChecked: boolean; onAll: (v: boolean) => void; onChange: (patch: Partial<ContainerSel>) => void;
}) {
  const info = (label: string, value: string) => (
    <div className="flex h-[40px] items-center gap-[6px] pr-[16px] text-[16px]">
      <span className="w-[120px] flex-shrink-0 leading-[24px] text-[#4f5a78]">{label}</span>
      <span className="text-[#0e1b3d] whitespace-nowrap">{value}</span>
    </div>
  );
  const selLabel = (t: string) => <span className="w-[99px] flex-shrink-0 h-[40px] flex items-center text-[16px] leading-[24px] text-[#4f5a78] whitespace-nowrap">{t}</span>;
  return (
    <div className="flex flex-col shadow-[0px_5px_16px_rgba(143,155,186,0.16)]">
      <div className="bg-[#e2ebf9] h-[60px] rounded-[3px] flex items-center px-[20px] gap-[16px]">
        <Checkbox checked={allChecked} onChange={onAll} label="Select all containers" />
        <span className="md:w-[306px] flex-shrink-0 text-[18px] font-bold text-[#0e1b3d]">Container Details</span>
        <span className="text-[18px] font-bold text-[#0e1b3d] hidden md:block">Selection</span>
      </div>
      <div className="bg-[#fbfbfb] px-[20px] py-[16px] flex flex-col md:flex-row gap-[16px] md:gap-[32px] items-start">
        <div className="flex gap-[16px] items-start w-full md:w-[330px] flex-shrink-0">
          <div className="h-[44px] flex items-center">
            <Checkbox checked={sel.checked} onChange={v => onChange({ checked: v })} label={`Select ${container.no}`} />
          </div>
          <div className="flex flex-col">
            {info('Container No', container.no)}
            {info('Container Type', container.type)}
            {info('IMCO Details', container.imco)}
            {info('Yard Location', container.yard)}
          </div>
        </div>
        <div className="flex-1 min-w-0 w-full flex flex-col gap-[16px]">
          <div className="flex items-center gap-[16px]">{selLabel('Destination:')}
            <Select value={sel.dest} placeholder="No destination selected" options={DESTINATIONS} onChange={v => onChange({ dest: v })} ariaLabel={`Destination for ${container.no}`} /></div>
          <div className="flex items-center gap-[16px]">{selLabel('Haulier:')}
            <Select value={sel.haulier} placeholder="No haulier selected" options={HAULIERS} onChange={v => onChange({ haulier: v })} ariaLabel={`Haulier for ${container.no}`} /></div>
          <div className="flex items-center gap-[16px]">{selLabel('Preferred Slot:')}
            <SlotField value={sel.slot} onChange={s => onChange({ slot: s })} /></div>
        </div>
      </div>
    </div>
  );
}

/* ── Recommendation panel (Figma 10:23630) ── */
function RecTable({ title, rows, showRate, selected, onPick }: {
  title: string; rows: typeof MARKET_RECS; showRate: boolean; selected: number | null; onPick: (i: number) => void;
}) {
  const cols = showRate ? 'grid-cols-[62px_minmax(0,1fr)_84px_86px]' : 'grid-cols-[62px_minmax(0,1fr)_84px]';
  return (
    <div className="bg-white shadow-[0px_0px_20px_0px_rgba(76,87,125,0.02)]" role="radiogroup" aria-label={title}>
      <p className="h-[54px] flex items-center text-[17px] font-bold text-[#0e1b3d]">{title}</p>
      <div className={`bg-[#e2ebf9] h-[60px] rounded-[3px] grid ${cols} items-center text-[18px] font-bold text-[#0e1b3d]`}>
        <span />
        <span>Haulier</span>
        <span>Rating</span>
        {showRate && (
          <span className="flex items-center gap-[6px]">Rate
            <span className="relative size-[24px] block" title="Indicative rate per container, in AED" aria-label="Indicative rate per container, in AED">
              <img src={infoSrc} alt="" width={20} height={20} className="absolute left-[2px] top-[2px] block" />
            </span>
          </span>
        )}
      </div>
      {rows.map((r, i) => (
        <div
          key={i} onClick={() => onPick(i)}
          className={`h-[90px] grid ${cols} items-start pt-[18px] cursor-pointer text-[16px] leading-[24px] text-[#0e1b3d] ${i % 2 ? 'bg-[#f8f8f8]' : 'bg-white'} hover:bg-[#f0f5fd]`}
        >
          <span className="pl-[16px]"><Radio checked={selected === i} onChange={() => onPick(i)} label={`${r.code} ${r.name}`} /></span>
          <span className="flex flex-col gap-[6px] min-w-0"><span>{r.code}</span><span className="truncate">{r.name}</span></span>
          <span>{r.rating}</span>
          {showRate && r.rate !== undefined && (
            <span className="inline-flex items-baseline gap-[5px] pt-[3px] whitespace-nowrap"><Dh />{r.rate}</span>
          )}
        </div>
      ))}
    </div>
  );
}

export function RecommendationPanel({ market, mine, onMarket, onMine }: {
  market: number | null; mine: number | null; onMarket: (i: number) => void; onMine: (i: number) => void;
}) {
  return (
    <aside className="bg-white rounded-[3px] pl-[16px] pb-[16px] flex flex-col gap-[16px] shadow-[0px_5px_32px_0px_rgba(143,155,186,0.16)]" style={{ fontFamily: FONT }}>
      <h2 className="h-[41px] text-[22px] font-medium text-[#0e1b3d] pt-[4px]">Recommendation</h2>
      <RecTable title="Market Recommendation" rows={MARKET_RECS} showRate selected={market} onPick={onMarket} />
      <RecTable title="My Haulier Recommendations" rows={MY_RECS} showRate={false} selected={mine} onPick={onMine} />
    </aside>
  );
}
