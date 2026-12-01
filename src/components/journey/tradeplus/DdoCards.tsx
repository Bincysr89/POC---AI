/* Trade + card / grid view (Figma 8:17905 — "Default/Drop down" cards, 3 per row). */
import { useState } from 'react';
import { FONT } from '../shell';
import { TP } from './assets';
import { Check, StatusPill, ActionMenu } from './ui';
import type { DdoRow } from './data';
import type { RowAction } from './DdoTable';

export function DdoCards({ rows, selected, onToggle, onAction }: {
  rows: DdoRow[]; selected: Set<string>; onToggle: (id: string) => void; onAction: (row: DdoRow, a: RowAction) => void;
}) {
  const [menuFor, setMenuFor] = useState<string | null>(null);
  if (rows.length === 0) {
    return <div className="bg-white rounded-[10px] py-[40px] text-center text-[16px] text-[#4f5a78]" style={{ fontFamily: FONT }}>No Delivery Orders match your search.</div>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[20px]" style={{ fontFamily: FONT }}>
      {rows.map((r) => {
        const sel = selected.has(r.id);
        const menuOpen = menuFor === r.id;
        return (
          <article
            key={r.id}
            onClick={() => onToggle(r.id)}
            className={`relative bg-white rounded-[10px] border p-[15px] pt-[15px] cursor-pointer transition-colors drop-shadow-[0px_2.7px_20.3px_rgba(0,0,0,0.04)] ${sel ? 'border-[#1360d2]' : 'border-transparent hover:border-[#d5ddfb]'}`}
          >
            {/* Header: icon, checkbox + title, status pill + main agent */}
            <div className="flex items-start gap-[12px]">
              <span className="relative size-[54px] shrink-0 mt-[2px]" aria-hidden>
                <img src={TP.cardIcon} alt="" className="absolute block max-w-none" style={{ inset: '-40.11%', width: '180.22%', height: '180.22%' }} />
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-[6px] min-h-[28px]">
                  <Check checked={sel} onChange={() => onToggle(r.id)} label={`Select DO ${r.doRef}`} />
                  <h3 className="flex-1 min-w-0 truncate text-[16px] font-medium leading-[27px] text-[#060c28]">DO Reference No. {r.doRef}</h3>
                  <div className="relative" onClick={(e) => e.stopPropagation()}>
                    <button type="button" aria-label={`Actions for DO ${r.doRef}`} aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuFor(menuOpen ? null : r.id)} className="size-[28px] rounded-full flex items-center justify-center hover:bg-[#e2ebf9]">
                      <img src={TP.moreVert} alt="" width={24} height={24} />
                    </button>
                    {menuOpen && (
                      <ActionMenu
                        onClose={() => setMenuFor(null)}
                        className="right-0 top-[32px]"
                        items={[
                          { label: 'View DDO', onClick: () => onAction(r, 'view') },
                          ...(r.status === 'Successful' ? [{ label: 'Initiate Payment', onClick: () => onAction(r, 'pay') }] : []),
                          { label: 'Delete', onClick: () => onAction(r, 'delete'), danger: true },
                        ]}
                      />
                    )}
                  </div>
                </div>
                <div className="mt-[2px] flex items-center gap-[10px]">
                  <StatusPill status={r.status} size="md" />
                  <p className="flex-1 min-w-0 h-[28px] flex items-center bg-[#f8fafd] rounded-[4px] px-[4px] text-[14px] truncate">
                    <span className="text-[#4f4f4f]">Main Agent:</span>&nbsp;<span className="text-[#111838]">{r.mainAgent}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="mt-[10px] bg-[#f8fafd] rounded-[4px] px-[8px] py-[16px] flex items-center justify-between gap-[8px]">
              {[
                ['Manifest Submitted Date', r.manifestDate],
                ['Split NOC Date', r.splitNocDate],
                ['Split NOC Validity', r.splitNocValidity],
              ].map(([l, v]) => (
                <div key={l} className="flex flex-col items-center gap-[4px] min-w-0 text-center">
                  <span className="text-[14px] leading-[18px] text-[#4f5a78]">{l}</span>
                  <span className="text-[14px] font-medium text-[#0e1b3d] whitespace-nowrap">{v}</span>
                </div>
              ))}
            </div>

            {/* Reference numbers */}
            <div className="mt-[8px] flex gap-[5px]">
              {[
                ['Inst. No', r.instNo], ['ACK No', r.ackNo], ['BOL', r.bol], ['MRN', r.mrn], ['Split NOC', r.splitNoc],
              ].map(([l, v]) => (
                <div key={l} className="flex-1 min-w-0 bg-[#f8fafd] rounded-[4px] p-[8px] flex flex-col gap-[4px]">
                  <span className="text-[14px] leading-[18px] text-[#4f5a78] whitespace-nowrap truncate">{l}</span>
                  <span className="text-[14px] font-medium text-[#0e1b3d] truncate">{v}</span>
                </div>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
