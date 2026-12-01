/* Cargo Waves → Orders: header icons, order card (grid view) and order table (list view). */
import React, { useState } from 'react';
import { FONT } from '../shell';
import { Checkbox } from './ui';
import type { Order, OrderStatus } from './data';
import { useTableBehaviors, DragDots, ScrollArrows } from '../../../hooks/useTableBehaviors';
import locationPinSrc from '../../../assets/journey/cargowaves/location-pin.svg';
import settingsSrc from '../../../assets/journey/cargowaves/settings.svg';
import truck1 from '../../../assets/journey/cargowaves/truck-1.svg';
import truck2 from '../../../assets/journey/cargowaves/truck-2.svg';
import truck3 from '../../../assets/journey/cargowaves/truck-3.svg';
import truck4 from '../../../assets/journey/cargowaves/truck-4.svg';
import truck5 from '../../../assets/journey/cargowaves/truck-5.svg';
import truck6 from '../../../assets/journey/cargowaves/truck-6.svg';
import truck7 from '../../../assets/journey/cargowaves/truck-7.svg';
import truck8 from '../../../assets/journey/cargowaves/truck-8.svg';
import truck9 from '../../../assets/journey/cargowaves/truck-9.svg';
import alarmSrc from '../../../assets/journey/cargowaves/alarm.svg';
import slotSrc from '../../../assets/journey/cargowaves/icon-slot.svg';
import locationSrc from '../../../assets/journey/cargowaves/icon-location.svg';
import editSrc from '../../../assets/journey/cargowaves/icon-edit.svg';
import viewSrc from '../../../assets/journey/cargowaves/icon-view.svg';

/* ── Header action icons (Figma "Actions" 10:23216: location / truck / settings, 36px) ── */
const TRUCK_PARTS: { src: string; inset: string }[] = [
  { src: truck1, inset: '59.11% 16.12% 18.22% 61.44%' },
  { src: truck2, inset: '59.11% 54.45% 18.22% 23.12%' },
  { src: truck3, inset: '23.89% 11.37% 55.11% 62.94%' },
  { src: truck4, inset: '67.72% 35.75% 26.61% 43.03%' },
  { src: truck5, inset: '67.72% 71.16% 26.61% 13.5%' },
  { src: truck6, inset: '18.22% 5.56% 26.62% 13.44%' },
  { src: truck7, inset: '52.88% 71.57% 41.45% 9.92%' },
  { src: truck8, inset: '41.48% 65.12% 52.85% 5.56%' },
  { src: truck9, inset: '30.09% 60.31% 64.23% 9.92%' },
];
function TruckIcon() {
  return (
    <span className="relative block size-[36px] overflow-hidden" aria-hidden>
      {TRUCK_PARTS.map((p, i) => (
        <span key={i} className="absolute" style={{ inset: p.inset }}>
          <img src={p.src} alt="" className="absolute inset-0 block size-full max-w-none" />
        </span>
      ))}
    </span>
  );
}

export function HeaderActions({ onAction }: { onAction: (what: string) => void }) {
  const btn = 'flex-1 flex flex-col items-center rounded-[3px] hover:bg-[#eef3fb] py-[2px] transition-colors';
  return (
    <div className="flex h-[60px] items-start justify-between px-[16px] py-[12px] w-[300px] flex-shrink-0">
      <button type="button" className={btn} title="Locations" aria-label="Locations" onClick={() => onAction('Locations')}>
        <img src={locationPinSrc} alt="" width={36} height={36} className="block" />
      </button>
      <button type="button" className={btn} title="Hauliers" aria-label="Hauliers" onClick={() => onAction('Hauliers')}>
        <TruckIcon />
      </button>
      <button type="button" className={btn} title="Settings" aria-label="Settings" onClick={() => onAction('Settings')}>
        <img src={settingsSrc} alt="" width={36} height={36} className="block" />
      </button>
    </div>
  );
}

/* ── Card action icons (Figma "Card Icons", "edit", "Show") ── */
export type CardAction = 'Slot' | 'Destination' | 'Edit' | 'View';
function ActionIcon({ kind, size = 24 }: { kind: CardAction; size?: number }) {
  const s = size / 24;
  return (
    <span className="relative block flex-shrink-0 overflow-hidden" style={{ width: size, height: size }} aria-hidden>
      {kind === 'Slot' && <img src={slotSrc} alt="" className="absolute inset-0 block size-full max-w-none" />}
      {kind === 'Destination' && <img src={locationSrc} alt="" className="absolute inset-0 block size-full max-w-none" />}
      {kind === 'Edit' && <img src={editSrc} alt="" className="absolute block max-w-none" style={{ left: 3.12 * s, top: 2.24 * s, width: 18.56 * s, height: 18.56 * s }} />}
      {kind === 'View' && <img src={viewSrc} alt="" className="absolute block max-w-none" style={{ left: 2 * s, top: 5 * s, width: 20 * s, height: 14 * s }} />}
    </span>
  );
}
const ACTIONS: CardAction[] = ['Slot', 'Destination', 'Edit', 'View'];

/* ── Order card (Figma "Import Booking Card" 350:18571 / 10:23701) ── */
export function OrderCard({ order, selected, onToggle, onAction }: {
  order: Order; selected: boolean; onToggle: () => void; onAction: (a: CardAction) => void;
}) {
  const row = (label: string, value: string) => (
    <div className="flex items-start justify-between gap-[12px] text-[14px] leading-[2]">
      <span className="text-[#4f5a78] whitespace-nowrap">{label}</span>
      <span className="text-[#0e1b3d] text-right">{value}</span>
    </div>
  );
  return (
    <div
      role="group" aria-label={order.boe} onClick={onToggle}
      className={`bg-white border rounded-[10px] p-[20px] shadow-[0px_2px_40.62px_0px_rgba(0,0,0,0.04)] cursor-pointer transition-colors ${selected ? 'border-[#1360d2]' : 'border-[#c0daff] hover:border-[#8fb8f0]'}`}
      style={{ fontFamily: FONT }}
    >
      <div className="flex flex-col gap-[6px]">
        <div className="flex items-center gap-[16px]">
          <div className="flex flex-1 min-w-0 items-center gap-[16px]">
            <p className="text-[16px] font-bold text-[#0e1b3d] w-[100px]">{order.boe}</p>
            {order.alarm && <img src={alarmSrc} alt="Alert" title="Storage validity expiring soon" width={20} height={20} className="block" />}
          </div>
          <Checkbox checked={selected} onChange={onToggle} label={`Select ${order.boe}`} />
        </div>
        {row('Consignee', order.consignee)}
        {row('Storage Validity Date', order.validity)}
        {row('Containers', `00/${String(order.containers.length).padStart(2, '0')}`)}
        <div className="flex flex-wrap items-center gap-x-[20px] gap-y-[4px] py-[4px]">
          {ACTIONS.map(a => (
            <button
              key={a} type="button"
              onClick={e => { e.stopPropagation(); onAction(a); }}
              className="flex h-[30px] items-center gap-[8px] rounded-[3px] text-[16px] text-[#1360d2] hover:underline"
            >
              <ActionIcon kind={a} />
              {a}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── List view: same orders as a master-template table (drag / resize / scroll arrows / sticky Status + Actions) ── */
const COLS = [
  { key: 'boe', label: 'BOE Number', w: 160 },
  { key: 'consignee', label: 'Consignee', w: 260 },
  { key: 'agent', label: 'Clearing Agent', w: 220 },
  { key: 'validity', label: 'Storage Validity Date', w: 200 },
  { key: 'containers', label: 'Containers', w: 120 },
  { key: 'delivery', label: 'Point of Delivery', w: 200 },
  { key: 'terminal', label: 'Terminal', w: 100 },
];
const STATUS_STYLE: Record<OrderStatus, { bg: string; color: string }> = {
  Draft: { bg: '#eef3fb', color: '#1360d2' },
  Pending: { bg: '#fff4e0', color: '#a05a00' },
  Accepted: { bg: '#e3f5ec', color: '#0b7a3e' },
  Completed: { bg: '#e3f5ec', color: '#0b7a3e' },
  Cancelled: { bg: '#fdecec', color: '#b42318' },
};
const STATUS_W = 140, ACTIONS_W = 176;

export function OrdersTable({ orders, selected, onToggle, onToggleAll, onAction }: {
  orders: Order[]; selected: Set<string>; onToggle: (id: string) => void; onToggleAll: (all: boolean) => void; onAction: (o: Order, a: CardAction) => void;
}) {
  const [visibleCols, setVisibleCols] = useState<string[]>(COLS.map(c => c.key));
  const headers = visibleCols.map(k => COLS.find(c => c.key === k)!).filter(Boolean);
  const {
    tableRef, scrollRef, hoveredColKey, resizeIndicatorLeft, isNearResize,
    atScrollStart, atScrollEnd, handleScroll, scrollToStart, scrollToEnd,
    handleTableMouseMove, handleTableMouseLeave, handleTableMouseDown,
    onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop, getThStyle, getTdBg, getW,
  } = useTableBehaviors();
  const allChecked = orders.length > 0 && orders.every(o => selected.has(o.id));
  const minWidth = headers.reduce((s, c) => s + getW(c.key, c.w), 0) + 56 + STATUS_W + ACTIONS_W;

  const value = (o: Order, key: string): React.ReactNode => {
    switch (key) {
      case 'boe': return (
        <span className="inline-flex items-center gap-[8px] text-[16px] font-bold text-[#0e1b3d] whitespace-nowrap">
          {o.boe}{o.alarm && <img src={alarmSrc} alt="Alert" width={20} height={20} className="block" />}
        </span>
      );
      case 'consignee': return o.consignee;
      case 'agent': return o.clearingAgent;
      case 'validity': return o.validity;
      case 'containers': return `00/${String(o.containers.length).padStart(2, '0')}`;
      case 'delivery': return o.pointOfDelivery;
      case 'terminal': return o.terminal;
      default: return '';
    }
  };

  return (
    <div className="relative" style={{ fontFamily: FONT }}>
      <ScrollArrows atStart={atScrollStart} atEnd={atScrollEnd} onLeft={scrollToStart} onRight={scrollToEnd} stickyWidth={STATUS_W + ACTIONS_W} />
      <div ref={scrollRef} onScroll={handleScroll} className="overflow-x-auto pb-[12px] relative">
        {resizeIndicatorLeft !== null && (
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: resizeIndicatorLeft, width: 3, background: '#1360D2', borderRadius: 2, pointerEvents: 'none', zIndex: 100 }} />
        )}
        <table
          ref={tableRef} onMouseMove={handleTableMouseMove} onMouseLeave={handleTableMouseLeave} onMouseDown={handleTableMouseDown}
          className="w-full" style={{ minWidth, borderCollapse: 'separate', borderSpacing: '0 8px', cursor: isNearResize ? 'col-resize' : undefined }}
        >
          <thead>
            <tr>
              <th style={{ width: 56, minWidth: 56, background: '#a6c2e9', padding: '10px 12px 10px 16px', borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>
                <Checkbox checked={allChecked} onChange={onToggleAll} label="Select all orders" />
              </th>
              {headers.map(col => (
                <th
                  key={col.key} data-col-key={col.key}
                  style={{ position: 'relative', width: getW(col.key, col.w), minWidth: getW(col.key, col.w), padding: '18px 12px 10px', textAlign: 'left', ...getThStyle(col.key) }}
                  onDragOver={e => onDragOver(col.key, e)} onDragLeave={onDragLeave}
                  onDrop={e => onDrop(col.key, e, visibleCols, setVisibleCols)}
                >
                  <div
                    draggable onDragStart={e => onDragStart(col.key, e)} onDragEnd={onDragEnd}
                    style={{ display: hoveredColKey === col.key ? 'flex' : 'none', position: 'absolute', top: 3, left: '50%', transform: 'translateX(-50%)', cursor: 'grab', zIndex: 4 }}
                  >
                    <DragDots />
                  </div>
                  <span className="text-[16px] font-medium text-[#0e1b3d] whitespace-nowrap">{col.label}</span>
                </th>
              ))}
              <th style={{ position: 'sticky', right: ACTIONS_W, width: STATUS_W, minWidth: STATUS_W, background: '#a6c2e9', padding: '10px 12px', textAlign: 'left', boxShadow: '-3px 0 6px rgba(0,0,0,0.06)', zIndex: 2 }}>
                <span className="text-[16px] font-medium text-[#0e1b3d]">Status</span>
              </th>
              <th style={{ position: 'sticky', right: 0, width: ACTIONS_W, minWidth: ACTIONS_W, background: '#a6c2e9', padding: '10px 12px', textAlign: 'left', zIndex: 2, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>
                <span className="text-[16px] font-medium text-[#0e1b3d]">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => {
              const sel = selected.has(o.id);
              const bg = sel ? '#f0f5fd' : '#fff';
              const st = STATUS_STYLE[o.status];
              return (
                <tr key={o.id}>
                  <td style={{ background: bg, padding: '0 12px 0 16px', height: 60, verticalAlign: 'middle', borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>
                    <Checkbox checked={sel} onChange={() => onToggle(o.id)} label={`Select ${o.boe}`} />
                  </td>
                  {headers.map(col => (
                    <td key={col.key} data-col-key={col.key} style={{ background: getTdBg(col.key) ?? bg, padding: '0 12px', height: 60, verticalAlign: 'middle' }}>
                      <span className="text-[16px] text-[#0e1b3d] whitespace-nowrap">{value(o, col.key)}</span>
                    </td>
                  ))}
                  <td style={{ position: 'sticky', right: ACTIONS_W, background: bg, padding: '0 12px', height: 60, verticalAlign: 'middle', boxShadow: '-3px 0 6px rgba(0,0,0,0.06)', zIndex: 1 }}>
                    <span className="text-[14px] font-medium whitespace-nowrap inline-flex items-center rounded-[4px] px-[12px] py-[4px]" style={{ background: st.bg, color: st.color }}>{o.status}</span>
                  </td>
                  <td style={{ position: 'sticky', right: 0, background: bg, padding: '0 12px', height: 60, verticalAlign: 'middle', zIndex: 1, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>
                    <div className="flex items-center gap-[8px]">
                      {ACTIONS.map(a => (
                        <button key={a} type="button" title={a} aria-label={`${a} ${o.boe}`} onClick={() => onAction(o, a)} className="size-[32px] inline-flex items-center justify-center rounded-[4px] hover:bg-[#eef3fb]">
                          <ActionIcon kind={a} />
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
