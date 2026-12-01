/* Payments — CT e-Payment listing (Figma 10:17997). Reuses the master listing behaviour:
   column drag-reorder + resize, scroll arrows, sticky Status + Actions on the right, shared Pagination. */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { JourneyPage, useJourneyNav, FONT } from '../../components/journey/shell';
import { NeedHelp, useToast } from '../../components/journey/payments/common';
import PaymentsAdvanceFilters, { type PaymentFilters } from '../../components/journey/payments/PaymentsAdvanceFilters';
import Pagination from '../../components/Pagination';
import { useTableBehaviors, DragDots, ScrollArrows } from '../../hooks/useTableBehaviors';
import filterIconSrc from '../../assets/journey/payments/filter-icon.svg';
import filterListSrc from '../../assets/journey/payments/filter-list.svg';
import arrowDownSrc from '../../assets/journey/payments/arrow-down.svg';
import arrowDownBlueSrc from '../../assets/journey/payments/arrow-down-blue.svg';
import searchSrc from '../../assets/journey/payments/search.svg';
import moreVertSrc from '../../assets/journey/payments/more-vert.svg';
import toggleSrc from '../../assets/journey/payments/toggle-on.svg';

type Status = 'Successful' | 'Payment Pending' | 'Declined' | 'VAT Payment Pending' | 'Cancelled';
type Row = {
  id: string; docType: string; declNo: string; docDate: string; cargoChannel: string; carrierRef: string;
  docNo: string; bol: string; clientRef: string; owner: string; broker: string; status: Status;
};
type ColKey = Exclude<keyof Row, 'id' | 'status'>;

const COLUMNS: { key: ColKey; label: string; w: number; size?: number; ellipsis?: boolean }[] = [
  { key: 'docType', label: 'Document Type', w: 135 },
  { key: 'declNo', label: 'Declaration No.', w: 150 },
  { key: 'docDate', label: 'Document Type', w: 140, size: 15 },
  { key: 'cargoChannel', label: 'Cargo Channel', w: 136, ellipsis: true },
  { key: 'carrierRef', label: 'Carrier Ref. No.', w: 150 },
  { key: 'docNo', label: 'Doc No.', w: 116 },
  { key: 'bol', label: 'BOL MAWB No.', w: 140 },
  { key: 'clientRef', label: 'Client Ref. No.', w: 146 },
  { key: 'owner', label: 'Declaration Owner', w: 179 },
  { key: 'broker', label: 'Broker Business Owner Code', w: 230 },
];
const STATUS_W = 170;
const ACTIONS_W = 66;

const STATUS_STYLE: Record<Status, { bg: string; color: string }> = {
  'Successful': { bg: 'rgba(40,167,69,0.08)', color: '#28a745' },
  'Payment Pending': { bg: 'rgba(255,169,26,0.16)', color: '#fbb500' },
  'VAT Payment Pending': { bg: 'rgba(255,169,26,0.16)', color: '#fbb500' },
  'Declined': { bg: 'rgba(220,53,69,0.08)', color: '#dc3545' },
  'Cancelled': { bg: 'rgba(220,53,69,0.08)', color: '#dc3545' },
};

const BASE: Omit<Row, 'id' | 'docType' | 'docDate' | 'cargoChannel' | 'owner' | 'broker'>[] = [
  { declNo: '101-1214235', carrierRef: 'JOB213354578', docNo: 'NIL', bol: 'INLA2949041', clientRef: 'JOB213354578', status: 'Successful' },
  { declNo: '101-5436576', carrierRef: 'PGH658916794', docNo: 'DO-123456', bol: 'INLA2949040', clientRef: 'PGH658916794', status: 'Payment Pending' },
  { declNo: '101-4837476', carrierRef: 'GJF4589789487', docNo: 'DO-123456', bol: 'INLA2949039', clientRef: 'GJF4589789487', status: 'Payment Pending' },
  { declNo: '101-6564574', carrierRef: 'VNF215648748', docNo: 'DO-123456', bol: 'INLA2949038', clientRef: 'VNF215648748', status: 'Declined' },
  { declNo: '101-8764434', carrierRef: 'TYT4897879487', docNo: 'DO-123456', bol: 'INLA2949037', clientRef: 'TYT4897879487', status: 'VAT Payment Pending' },
  { declNo: '101-5764965', carrierRef: 'TYT4897879487', docNo: 'DO-123456', bol: 'INLA2949036', clientRef: 'TYT4897879487', status: 'Declined' },
  { declNo: '101-3864986', carrierRef: '24/02/24, 09:30', docNo: 'DO-123456', bol: 'MANJ3228003', clientRef: '24/02/24, 09:30', status: 'Cancelled' },
  { declNo: '101-3947343', carrierRef: '24/02/24, 09:30', docNo: 'DO-123456', bol: 'MANJ3228003', clientRef: '24/02/24, 09:30', status: 'Successful' },
];

function buildRows(tab: 'import' | 'export'): Row[] {
  const rows: Row[] = [];
  const pages = tab === 'import' ? 7 : 2;
  for (let p = 0; p < pages; p++) {
    BASE.forEach((b, i) => {
      const n = Number(b.declNo.slice(4)) + p * 1371 + (tab === 'export' ? 500000 : 0);
      rows.push({
        ...b,
        id: `${tab}-${p}-${i}`,
        declNo: p === 0 && tab === 'import' ? b.declNo : `101-${String(n).padStart(7, '0')}`,
        docType: '12345788',
        docDate: '5/21/2024',
        cargoChannel: tab === 'import' ? 'Import to Local Market' : 'Export from Local Market',
        owner: 'MX-918277',
        broker: 'AX-918277',
      });
    });
  }
  return rows;
}

const SEARCH_FIELDS: { key: ColKey; label: string; placeholder: string }[] = [
  { key: 'declNo', label: 'Declaration', placeholder: 'Declaration no.' },
  { key: 'docNo', label: 'Doc No.', placeholder: 'Doc no.' },
  { key: 'bol', label: 'BOL MAWB No.', placeholder: 'BOL MAWB no.' },
  { key: 'carrierRef', label: 'Carrier Ref. No.', placeholder: 'Carrier ref. no.' },
];
const REPORTS = ['Payment Summary Report', 'VAT Payment Report', 'Declined Payments Report'];

/* Small click-outside dropdown helper */
function useClickOutside<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null);
  useEffect(() => {
    if (!open) return;
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, [open, close]);
  return ref;
}

export default function PaymentsListPage() {
  const go = useJourneyNav();
  const toast = useToast();

  const [tab, setTab] = useState<'import' | 'export'>('import');
  const [drafts, setDrafts] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [searchField, setSearchField] = useState(SEARCH_FIELDS[0]);
  const [search, setSearch] = useState('');
  const [fieldOpen, setFieldOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);
  const [afOpen, setAfOpen] = useState(false);
  const [afValues, setAfValues] = useState<PaymentFilters>({});
  const [menuRow, setMenuRow] = useState<string | null>(null);

  const fieldRef = useClickOutside<HTMLDivElement>(fieldOpen, () => setFieldOpen(false));
  const reportsRef = useClickOutside<HTMLDivElement>(reportsOpen, () => setReportsOpen(false));
  const menuRef = useClickOutside<HTMLDivElement>(menuRow !== null, () => setMenuRow(null));

  const allRows = useMemo(() => buildRows(tab), [tab]);
  const filtered = useMemo(() => {
    if (drafts) return [];
    const q = search.trim().toLowerCase();
    return q ? allRows.filter(r => String(r[searchField.key]).toLowerCase().includes(q)) : allRows;
  }, [allRows, drafts, search, searchField]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  /* Master listing behaviours */
  const {
    tableRef, scrollRef, hoveredColKey, resizeIndicatorLeft, isNearResize,
    atScrollStart, atScrollEnd, handleScroll, scrollToStart, scrollToEnd,
    handleTableMouseMove, handleTableMouseLeave, handleTableMouseDown,
    onDragStart, onDragEnd, onDragOver, onDragLeave, onDrop,
    getThStyle, getTdBg, getW,
  } = useTableBehaviors();
  const [colOrder, setColOrder] = useState<string[]>(() => COLUMNS.map(c => c.key));
  const ordered = colOrder.map(k => COLUMNS.find(c => c.key === k)!).filter(Boolean);
  const stickyWidth = STATUS_W + ACTIONS_W;

  const thBase: React.CSSProperties = { height: 44, padding: '0 12px 0 8px', textAlign: 'left', fontWeight: 500, whiteSpace: 'nowrap' };
  const tdBase: React.CSSProperties = { height: 54, padding: '0 8px', verticalAlign: 'middle', background: '#fff' };
  const stickyShadow = '-4px 0 6px -2px rgba(0,0,0,0.08)';

  const rowActions = (r: Row) => {
    const items: { label: string; run: () => void }[] = [{ label: 'View Details', run: () => toast.show(`Opening ${r.declNo}`) }];
    if (r.status === 'Payment Pending' || r.status === 'VAT Payment Pending') items.push({ label: 'Pay', run: () => go('payments/make') });
    if (r.status === 'Successful') items.push({ label: 'Download Receipt', run: () => toast.show(`Receipt for ${r.declNo} downloaded`) });
    if (r.status === 'Declined') items.push({ label: 'Retry Payment', run: () => go('payments/make') });
    return items;
  };

  return (
    <JourneyPage crumbs={['Home', 'Service Catalog', 'CT e-Payment']} step={2}>
      <div style={{ fontFamily: FONT }}>
        {/* Toolbar row 1 */}
        <div className="flex items-center gap-[20px] flex-wrap">
          <button type="button" onClick={() => setAfOpen(o => !o)} aria-expanded={afOpen}
            className={`h-[48px] w-[210px] rounded-[4px] border bg-white pl-[8px] pr-[12px] flex items-center justify-between text-[16px] transition-colors ${afOpen ? 'border-[#1360d2] text-[#1360d2] bg-[#f7faff]' : 'border-[#d4dcfa] text-[#4f5a78] hover:bg-[#f7faff]'}`}>
            Advance Filters
            <img src={filterIconSrc} alt="" width={24} height={24} />
          </button>

          {/* Search bar: field selector + input */}
          <div className="h-[48px] w-[334px] max-w-full rounded-[4px] border border-[#d5ddfb] bg-white flex items-center gap-[4px] relative">
            <div ref={fieldRef} className="relative h-full flex-shrink-0">
              <button type="button" onClick={() => setFieldOpen(o => !o)} aria-haspopup="listbox" aria-expanded={fieldOpen}
                className="h-[48px] -my-px -ml-px px-[8px] rounded-l-[4px] border border-[#d5ddfb] flex items-center gap-[8px] text-[14px] font-medium text-[#1360d2] whitespace-nowrap">
                {searchField.label}
                <img src={arrowDownSrc} alt="" width={24} height={24} className={`transition-transform ${fieldOpen ? 'rotate-180' : ''}`} />
              </button>
              {fieldOpen && (
                <ul role="listbox" className="absolute left-0 top-[52px] z-[60] min-w-[200px] bg-white rounded-[8px] py-[4px] shadow-[0px_2px_16px_rgba(0,0,0,0.12)] border border-[#f0f0f5]">
                  {SEARCH_FIELDS.map(f => (
                    <li key={f.key} role="option" aria-selected={f.key === searchField.key} onClick={() => { setSearchField(f); setSearch(''); setFieldOpen(false); }}
                      className={`px-[14px] py-[10px] text-[16px] cursor-pointer hover:bg-[#e2ebf9] hover:text-[#1360d2] ${f.key === searchField.key ? 'bg-[#e2ebf9] text-[#1360d2] font-medium' : 'text-[#111838]'}`}>{f.label}</li>
                  ))}
                </ul>
              )}
            </div>
            <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder={searchField.placeholder} aria-label={`Search by ${searchField.label}`}
              className="flex-1 min-w-0 h-full px-[4px] text-[16px] text-[#0e1b3d] placeholder:text-[#4f5a78] bg-transparent focus:outline-none" />
            <button type="button" aria-label="Search" className="size-[48px] flex-shrink-0 flex items-center justify-center rounded-full hover:bg-[#f0f4ff]">
              <img src={searchSrc} alt="" width={24} height={24} />
            </button>
          </div>

          <div className="flex-1" />

          <NeedHelp onClick={() => toast.show('Help centre opened')} />

          <div ref={reportsRef} className="relative">
            <button type="button" onClick={() => setReportsOpen(o => !o)} aria-haspopup="menu" aria-expanded={reportsOpen}
              className="h-[48px] px-[16px] rounded-[4px] border border-[#d5ddfb] bg-white flex items-center gap-[8px] text-[16px] font-medium text-[#1360d2] hover:bg-[#f7faff]">
              Reports
              <img src={arrowDownBlueSrc} alt="" width={24} height={24} className={`transition-transform ${reportsOpen ? 'rotate-180' : ''}`} />
            </button>
            {reportsOpen && (
              <div role="menu" className="absolute right-0 top-[52px] z-[60] w-[240px] bg-white rounded-[8px] py-[4px] shadow-[0px_2px_16px_rgba(0,0,0,0.12)] border border-[#f0f0f5]">
                {REPORTS.map(r => (
                  <button key={r} type="button" role="menuitem" onClick={() => { setReportsOpen(false); toast.show(`${r} downloaded`); }}
                    className="w-full px-[14px] py-[10px] text-left text-[16px] text-[#111838] hover:bg-[#1360d2] hover:text-white">{r}</button>
                ))}
              </div>
            )}
          </div>

          <button type="button" onClick={() => go('payments/make')}
            className="h-[48px] w-[171px] rounded-[4px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[16px] font-medium shadow-[0px_0px_8px_rgba(28,72,191,0.16)]">
            Make Payment
          </button>
        </div>

        {afOpen && (
          <div className="mt-[16px]">
            <PaymentsAdvanceFilters
              values={afValues}
              onChange={(k, v) => setAfValues(prev => ({ ...prev, [k]: v }))}
              onReset={() => setAfValues({})}
              onApply={() => { setAfOpen(false); setPage(1); toast.show('Filters applied'); }}
              onClose={() => setAfOpen(false)}
            />
          </div>
        )}

        {/* Toolbar row 2: Import / Export tabs + Drafts toggle */}
        <div className="mt-[20px] flex items-center justify-between gap-[12px] flex-wrap">
          <div role="tablist" className="bg-white rounded-[6px] px-[16px] py-[8px] flex items-center gap-[12px]">
            {(['import', 'export'] as const).map(t => {
              const active = tab === t;
              return (
                <button key={t} type="button" role="tab" aria-selected={active} onClick={() => { setTab(t); setPage(1); }}
                  className={`h-[40px] px-[16px] min-w-[72px] rounded-[4px] text-[14px] font-medium transition-colors ${active ? 'w-[100px] bg-[#1360d2] text-white' : 'bg-[#f7faff] border border-[#e5efff] text-[#4f5a78] hover:text-[#1360d2]'}`}>
                  {t === 'import' ? 'Import' : 'Export'}
                </button>
              );
            })}
          </div>
          <button type="button" role="switch" aria-checked={drafts} onClick={() => { setDrafts(d => !d); setPage(1); }} className="flex items-center gap-[4px]">
            <span className="text-[16px] font-medium text-[#0e1b3d]">Drafts</span>
            <img src={toggleSrc} alt="" width={48} height={48} className={`transition-transform ${drafts ? '' : 'rotate-180'}`} />
          </button>
        </div>

        {/* Table */}
        <div className="mt-[12px] relative">
          <ScrollArrows atStart={atScrollStart} atEnd={atScrollEnd} onLeft={scrollToStart} onRight={scrollToEnd} stickyWidth={stickyWidth} />
          <div ref={scrollRef} onScroll={handleScroll} className="overflow-x-auto relative">
            {resizeIndicatorLeft !== null && (
              <div style={{ position: 'absolute', top: 0, bottom: 0, left: resizeIndicatorLeft, width: 3, background: '#1360d2', borderRadius: 2, pointerEvents: 'none', zIndex: 100 }} />
            )}
            <table
              ref={tableRef}
              onMouseMove={handleTableMouseMove}
              onMouseLeave={handleTableMouseLeave}
              onMouseDown={handleTableMouseDown}
              style={{ width: 'max-content', minWidth: '100%', borderCollapse: 'separate', borderSpacing: '0 8px', marginTop: -8, cursor: isNearResize ? 'col-resize' : undefined }}
            >
              <thead>
                <tr>
                  {ordered.map(col => (
                    <th key={col.key} data-col-key={col.key}
                      style={{ ...thBase, width: getW(col.key, col.w), minWidth: getW(col.key, col.w), position: 'relative', ...getThStyle(col.key, '#e2ebf9') }}
                      onDragOver={e => onDragOver(col.key, e)} onDragLeave={onDragLeave} onDrop={e => onDrop(col.key, e, colOrder, setColOrder)}>
                      <div draggable onDragStart={e => onDragStart(col.key, e)} onDragEnd={onDragEnd}
                        style={{ display: hoveredColKey === col.key ? 'flex' : 'none', position: 'absolute', top: 2, left: '50%', transform: 'translateX(-50%)', cursor: 'grab', zIndex: 4 }}>
                        <DragDots />
                      </div>
                      <span className="inline-flex items-center gap-[4px] text-[14px] leading-[18px] tracking-[0.07px] text-[#455174]">
                        {col.label}
                        <img src={filterListSrc} alt="" width={16} height={16} />
                      </span>
                    </th>
                  ))}
                  <th style={{ ...thBase, paddingLeft: 12, width: STATUS_W, minWidth: STATUS_W, background: '#e2ebf9', position: 'sticky', right: ACTIONS_W, zIndex: 3, boxShadow: stickyShadow }}>
                    <span className="inline-flex items-center gap-[4px] text-[14px] leading-[18px] tracking-[0.07px] text-[#455174]">
                      Status
                      <img src={filterListSrc} alt="" width={16} height={16} />
                    </span>
                  </th>
                  <th style={{ ...thBase, width: ACTIONS_W, minWidth: ACTIONS_W, background: '#e2ebf9', position: 'sticky', right: 0, zIndex: 3, borderTopRightRadius: 8, borderBottomRightRadius: 8 }}>
                    <span className="text-[14px] leading-[18px] tracking-[0.07px] text-[#455174]">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {paged.length === 0 ? (
                  <tr>
                    <td colSpan={ordered.length + 2} style={{ ...tdBase, height: 96, textAlign: 'center' }}>
                      <span className="text-[16px] text-[#4f5a78]">{drafts ? 'No draft payments found.' : 'No payments match your search.'}</span>
                    </td>
                  </tr>
                ) : paged.map((r, idx) => {
                  const st = STATUS_STYLE[r.status];
                  const menuUp = paged.length > 3 && idx >= paged.length - 3;
                  return (
                    <tr key={r.id}>
                      {ordered.map(col => (
                        <td key={col.key} data-col-key={col.key} style={{ ...tdBase, background: getTdBg(col.key) ?? '#fff', width: getW(col.key, col.w), maxWidth: getW(col.key, col.w) }}>
                          <span title={col.ellipsis ? r[col.key] : undefined}
                            className="block overflow-hidden text-ellipsis whitespace-nowrap leading-[20px] text-[#0e1b3d]"
                            style={{ fontSize: col.size ?? 14 }}>
                            {r[col.key]}
                          </span>
                        </td>
                      ))}
                      <td style={{ ...tdBase, paddingLeft: 8, width: STATUS_W, minWidth: STATUS_W, position: 'sticky', right: ACTIONS_W, zIndex: menuRow === r.id ? 49 : 1, boxShadow: stickyShadow, borderBottom: '1px solid #f8f8f8' }}>
                        <span className="inline-flex items-center h-[24px] px-[12px] rounded-[4px] text-[14px] leading-[20px] font-medium whitespace-nowrap" style={{ background: st.bg, color: st.color }}>
                          {r.status}
                        </span>
                      </td>
                      <td style={{ ...tdBase, padding: '0 12px', width: ACTIONS_W, minWidth: ACTIONS_W, textAlign: 'center', position: 'sticky', right: 0, zIndex: menuRow === r.id ? 50 : 1, borderBottom: '1px solid #f8f8f8' }}>
                        <div ref={menuRow === r.id ? menuRef : undefined} className="relative inline-block">
                          <button type="button" aria-label={`Actions for ${r.declNo}`} aria-haspopup="menu" aria-expanded={menuRow === r.id}
                            onClick={() => setMenuRow(m => (m === r.id ? null : r.id))}
                            className="size-[32px] rounded-full flex items-center justify-center hover:bg-[#e2ebf9]">
                            <img src={moreVertSrc} alt="" width={24} height={24} />
                          </button>
                          {menuRow === r.id && (
                            <div role="menu" className={`absolute right-0 ${menuUp ? 'bottom-[36px]' : 'top-[36px]'} z-[100] w-[184px] bg-white rounded-[8px] py-[4px] shadow-[0px_2px_16px_rgba(0,0,0,0.12)] border border-[#f0f0f5] text-left`}>
                              {rowActions(r).map(a => (
                                <button key={a.label} type="button" role="menuitem" onClick={() => { setMenuRow(null); a.run(); }}
                                  className="w-full px-[14px] py-[10px] text-left text-[16px] text-[#111838] hover:bg-[#1360d2] hover:text-white">{a.label}</button>
                              ))}
                            </div>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-[12px]">
          <Pagination
            page={safePage}
            totalPages={totalPages}
            pageSize={pageSize}
            pageSizeOptions={[8, 16, 24]}
            totalItems={filtered.length}
            onPageChange={setPage}
            onPageSizeChange={n => { setPageSize(n); setPage(1); }}
          />
        </div>
      </div>
      {toast.node}
    </JourneyPage>
  );
}
