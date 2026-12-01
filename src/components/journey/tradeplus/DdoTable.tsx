/* Trade + table view (Figma "List" 8:16947) — wired to the master listing behaviours:
   column drag-reorder, column resize, scroll arrows, sticky Status / Status Remark / Actions on the right. */
import React, { useState } from 'react';
import { useTableBehaviors, DragDots, ScrollArrows } from '../../../hooks/useTableBehaviors';
import { FONT } from '../shell';
import { TP } from './assets';
import { Check, StatusPill, ActionMenu } from './ui';
import type { DdoRow } from './data';

type ColKey = 'doRef' | 'bol' | 'requestParty' | 'requestedDate' | 'completedDate' | 'pendingWith' | 'doNoc';
const COLS: Record<ColKey, { label: string; w: number }> = {
  doRef: { label: 'DO Reference No.', w: 140 },
  bol: { label: 'BOL No.', w: 100 },
  requestParty: { label: 'Request Party Name', w: 180 },
  requestedDate: { label: 'Requested Date', w: 150 },
  completedDate: { label: 'Completed Date', w: 150 },
  pendingWith: { label: 'Pending With', w: 170 },
  doNoc: { label: 'DO/NOC Number', w: 145 },
};
const DEFAULT_ORDER = Object.keys(COLS) as ColKey[];

/* Sticky right-hand group (Figma keeps Status, Status Remark, Actions and the expand chevron together on the right). */
const W_STATUS = 112, W_REMARK = 130, W_ACTIONS = 64, W_EXPAND = 52;
const STICKY_W = W_STATUS + W_REMARK + W_ACTIONS + W_EXPAND;
const HEAD_BG = '#e2ebf9';

export type RowAction = 'view' | 'pay' | 'download' | 'delete' | 'edit';

export function DdoTable({ rows, selected, onToggle, onToggleAll, onAction }: {
  rows: DdoRow[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  onToggleAll: (ids: string[], select: boolean) => void;
  onAction: (row: DdoRow, action: RowAction) => void;
}) {
  const tb = useTableBehaviors();
  const {
    tableRef, scrollRef, hoveredColKey, resizeIndicatorLeft, isNearResize, atScrollStart, atScrollEnd,
    handleScroll, scrollToStart, scrollToEnd, handleTableMouseMove, handleTableMouseLeave, handleTableMouseDown,
    onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop, getThStyle, getTdBg, getW,
  } = tb;
  const [order, setOrder] = useState<string[]>(DEFAULT_ORDER);
  const [menuFor, setMenuFor] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState<{ key: ColKey | 'statusRemark'; dir: 1 | -1 } | null>(null);

  const ids = rows.map((r) => r.id);
  const allSel = ids.length > 0 && ids.every((id) => selected.has(id));
  const toggleSort = (key: ColKey | 'statusRemark') =>
    setSort((s) => (s?.key === key ? (s.dir === 1 ? { key, dir: -1 } : null) : { key, dir: 1 }));
  const sorted = sort ? [...rows].sort((a, b) => String(a[sort.key]).localeCompare(String(b[sort.key]), undefined, { numeric: true }) * sort.dir) : rows;
  const toggleExpand = (id: string) => setExpanded((p) => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });

  const th: React.CSSProperties = { padding: '0 12px 0 8px', height: 44, textAlign: 'left', fontWeight: 500, whiteSpace: 'nowrap', background: HEAD_BG };
  const td: React.CSSProperties = { background: '#fff', padding: '0 8px', height: 54, verticalAlign: 'middle', whiteSpace: 'nowrap' };
  const stickyTh = (right: number, w: number, extra?: React.CSSProperties): React.CSSProperties => ({ ...th, position: 'sticky', right, width: w, minWidth: w, zIndex: 3, ...extra });
  const stickyTd = (right: number, w: number, extra?: React.CSSProperties): React.CSSProperties => ({ ...td, position: 'sticky', right, width: w, minWidth: w, zIndex: 1, ...extra });

  const HeadLabel = ({ label, sortKey }: { label: string; sortKey?: ColKey | 'statusRemark' }) => (
    <div className="flex items-center gap-[4px]">
      <span className="text-[14px] font-medium text-[#0e1b3d] tracking-[0.07px] leading-[18px]">{label}</span>
      {sortKey && (
        <button type="button" onClick={() => toggleSort(sortKey)} aria-label={`Sort by ${label}`} className="shrink-0 rounded-[2px] hover:bg-white/60">
          <img src={TP.thFilter} alt="" width={16} height={16} className={sort?.key === sortKey && sort.dir === -1 ? 'rotate-180' : ''} />
        </button>
      )}
    </div>
  );

  return (
    <div className="relative" style={{ fontFamily: FONT }}>
      <ScrollArrows atStart={atScrollStart} atEnd={atScrollEnd} onLeft={scrollToStart} onRight={scrollToEnd} stickyWidth={STICKY_W} />
      <div ref={scrollRef} onScroll={handleScroll} className="overflow-x-auto pb-[4px]" style={{ position: 'relative' }}>
        {resizeIndicatorLeft !== null && (
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: resizeIndicatorLeft, width: 3, background: '#1360d2', borderRadius: 2, pointerEvents: 'none', zIndex: 100 }} />
        )}
        <table
          ref={tableRef}
          onMouseMove={handleTableMouseMove}
          onMouseLeave={handleTableMouseLeave}
          onMouseDown={handleTableMouseDown}
          className="w-full"
          style={{ minWidth: 'max-content', borderCollapse: 'separate', borderSpacing: '0 8px', marginTop: -8, cursor: isNearResize ? 'col-resize' : undefined }}
        >
          <thead>
            <tr>
              <th style={{ ...th, width: 44, minWidth: 44, borderTopLeftRadius: 8, borderBottomLeftRadius: 8 }}>
                <Check checked={allSel} onChange={() => onToggleAll(ids, !allSel)} label="Select all" />
              </th>
              {order.map((k) => {
                const col = COLS[k as ColKey];
                return (
                  <th
                    key={k}
                    data-col-key={k}
                    style={{ ...th, position: 'relative', width: getW(k, col.w), minWidth: getW(k, col.w), ...getThStyle(k, HEAD_BG) }}
                    onDragOver={(e) => onDragOver(k, e)}
                    onDragLeave={onDragLeave}
                    onDrop={(e) => onDrop(k, e, order, setOrder)}
                  >
                    <div
                      draggable
                      onDragStart={(e) => onDragStart(k, e)}
                      onDragEnd={onDragEnd}
                      title="Drag to reorder"
                      style={{ display: hoveredColKey === k ? 'flex' : 'none', position: 'absolute', top: 2, left: '50%', transform: 'translateX(-50%)', cursor: 'grab', zIndex: 4 }}
                    >
                      <DragDots />
                    </div>
                    <HeadLabel label={col.label} sortKey={k as ColKey} />
                  </th>
                );
              })}
              <th style={stickyTh(W_REMARK + W_ACTIONS + W_EXPAND, W_STATUS, { boxShadow: '-3px 0 6px rgba(0,0,0,0.06)', paddingLeft: 4 })}><HeadLabel label="Status" /></th>
              <th style={stickyTh(W_ACTIONS + W_EXPAND, W_REMARK)}><HeadLabel label="Status Remark" sortKey="statusRemark" /></th>
              <th style={stickyTh(W_EXPAND, W_ACTIONS)}><HeadLabel label="Actions" /></th>
              <th style={stickyTh(0, W_EXPAND, { borderTopRightRadius: 8, borderBottomRightRadius: 8 })} aria-label="Expand" />
            </tr>
          </thead>
          <tbody>
            {sorted.length === 0 && (
              <tr>
                <td colSpan={order.length + 5} style={{ ...td, textAlign: 'center', height: 120, borderRadius: 8 }}>
                  <span className="text-[16px] text-[#4f5a78]">No Delivery Orders match your search.</span>
                </td>
              </tr>
            )}
            {sorted.map((r) => {
              const sel = selected.has(r.id);
              const open = expanded.has(r.id);
              const menuOpen = menuFor === r.id;
              const rowBg = sel ? '#f5f9ff' : '#fff';
              const items: { label: string; onClick: () => void; danger?: boolean }[] = [
                { label: 'View DDO', onClick: () => onAction(r, 'view') },
                ...(r.status === 'Draft' ? [{ label: 'Edit Draft', onClick: () => onAction(r, 'edit') }] : []),
                ...(r.status === 'Successful' ? [
                  { label: 'Initiate Payment', onClick: () => onAction(r, 'pay') },
                  { label: 'Download DO', onClick: () => onAction(r, 'download') },
                ] : []),
                { label: 'Delete', onClick: () => onAction(r, 'delete'), danger: true },
              ];
              return (
                <React.Fragment key={r.id}>
                  <tr>
                    <td style={{ ...td, background: rowBg, width: 44, borderTopLeftRadius: 8, borderBottomLeftRadius: open ? 0 : 8 }}>
                      <Check checked={sel} onChange={() => onToggle(r.id)} label={`Select DO ${r.doRef}`} />
                    </td>
                    {order.map((k) => {
                      const v = r[k as ColKey];
                      return (
                        <td key={k} data-col-key={k} style={{ ...td, background: getTdBg(k) ?? rowBg, width: getW(k, COLS[k as ColKey].w), maxWidth: getW(k, COLS[k as ColKey].w) }}>
                          {k === 'doRef' ? (
                            <button type="button" onClick={() => toggleExpand(r.id)} className="text-[14px] leading-[20px] text-[#0e1b3d] underline hover:text-[#1360d2]">{v}</button>
                          ) : (
                            <span className={`block overflow-hidden text-ellipsis text-[14px] leading-[20px] text-[#0e1b3d] ${v === '-' ? 'text-center' : ''}`} title={v}>{v}</span>
                          )}
                        </td>
                      );
                    })}
                    <td style={stickyTd(W_REMARK + W_ACTIONS + W_EXPAND, W_STATUS, { background: rowBg, boxShadow: '-3px 0 6px rgba(0,0,0,0.06)', paddingLeft: 4 })}>
                      <StatusPill status={r.status} />
                    </td>
                    <td style={stickyTd(W_ACTIONS + W_EXPAND, W_REMARK, { background: rowBg })}>
                      <span className="text-[14px] leading-[20px] text-[#0e1b3d]">{r.statusRemark}</span>
                    </td>
                    <td style={stickyTd(W_EXPAND, W_ACTIONS, { background: rowBg, textAlign: 'center', zIndex: menuOpen ? 50 : 1 })}>
                      <div className="relative inline-block">
                        <button type="button" aria-label={`Actions for DO ${r.doRef}`} aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuFor(menuOpen ? null : r.id)} className="size-[32px] rounded-full flex items-center justify-center hover:bg-[#e2ebf9]">
                          <img src={TP.moreVert} alt="" width={24} height={24} />
                        </button>
                        {menuOpen && <ActionMenu items={items} onClose={() => setMenuFor(null)} className="right-0 top-[36px]" />}
                      </div>
                    </td>
                    <td style={stickyTd(0, W_EXPAND, { background: rowBg, textAlign: 'center', borderTopRightRadius: 8, borderBottomRightRadius: open ? 0 : 8 })}>
                      <button type="button" aria-label={open ? 'Collapse details' : 'Expand details'} aria-expanded={open} onClick={() => toggleExpand(r.id)} className="relative inline-block size-[24px] align-middle">
                        <span className={`absolute inset-0 transition-transform ${open ? '-rotate-90' : 'rotate-90'}`}>
                          <img src={TP.angleRight} alt="" width={48} height={48} className="absolute max-w-none" style={{ inset: '-50.77%', width: '201.54%', height: '201.54%' }} />
                        </span>
                      </button>
                    </td>
                  </tr>
                  {open && (
                    <tr>
                      <td colSpan={order.length + 5} style={{ background: '#fff', padding: 0, borderBottomLeftRadius: 8, borderBottomRightRadius: 8, transform: 'translateY(-8px)' }}>
                        <div className="sticky left-0 w-max max-w-full px-[16px] pb-[16px]">
                          <div className="flex flex-wrap gap-[8px] bg-[#f8fafd] rounded-[4px] p-[12px]">
                            {[
                              ['Main Agent', r.mainAgent], ['Manifest Submitted Date', r.manifestDate], ['Split NOC Date', r.splitNocDate],
                              ['Split NOC Validity', r.splitNocValidity], ['Inst. No', r.instNo], ['ACK No', r.ackNo], ['MRN', r.mrn], ['Split NOC', r.splitNoc],
                            ].map(([l, v]) => (
                              <div key={l} className="min-w-[130px] px-[8px]">
                                <p className="text-[14px] text-[#4f5a78]">{l}</p>
                                <p className="text-[14px] font-medium text-[#0e1b3d]">{v}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
