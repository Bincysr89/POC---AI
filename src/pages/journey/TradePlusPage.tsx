/* Trade + listing — Figma "Manifest List View" (8:16634, table) and card view (8:17591). */
import { useCallback, useMemo, useState } from 'react';
import { JourneyPage, useJourneyNav, FONT } from '../../components/journey/shell';
import { ListingToolbar, AdvanceFilters, EMPTY_FILTERS, type Filters, type View } from '../../components/journey/tradeplus/Toolbar';
import { DdoTable, type RowAction } from '../../components/journey/tradeplus/DdoTable';
import { DdoCards } from '../../components/journey/tradeplus/DdoCards';
import { TradePagination } from '../../components/journey/tradeplus/TradePagination';
import { ConfirmDelete, Toast } from '../../components/journey/tradeplus/ui';
import { DDO_ROWS, type DdoRow, type SearchField, type StatusFilter } from '../../components/journey/tradeplus/data';

type Tab = 'track' | 'pay';

export default function TradePlusPage() {
  const go = useJourneyNav();
  const [rows, setRows] = useState<DdoRow[]>(DDO_ROWS);
  const [view, setView] = useState<View>('list');
  const [tab, setTab] = useState<Tab>('track');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<Filters>(EMPTY_FILTERS);
  const [searchField, setSearchField] = useState<SearchField>('BOL No.');
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState<StatusFilter>('All');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [toDelete, setToDelete] = useState<DdoRow | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const clearToast = useCallback(() => setToast(null), []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      if (tab === 'pay' && r.status !== 'Successful') return false;
      if (status !== 'All' && r.status !== status) return false;
      if (q) {
        const v = searchField === 'BOL No.' ? r.bol : searchField === 'DO Reference No.' ? r.doRef : r.doNoc;
        if (!v.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [rows, tab, status, query, searchField]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const curPage = Math.min(page, totalPages);
  const paged = filtered.slice((curPage - 1) * pageSize, curPage * pageSize);
  const resetPage = <T,>(fn: (v: T) => void) => (v: T) => { fn(v); setPage(1); };

  const toggle = (id: string) => setSelected((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const toggleAll = (ids: string[], sel: boolean) => setSelected((p) => { const n = new Set(p); ids.forEach((id) => (sel ? n.add(id) : n.delete(id))); return n; });

  const onAction = (r: DdoRow, a: RowAction) => {
    if (a === 'delete') setToDelete(r);
    else if (a === 'pay') go('payments');
    else if (a === 'download') setToast(`Delivery Order ${r.doNoc} downloaded`);
    else go('trade-plus/request');
  };

  return (
    <JourneyPage crumbs={['Home', 'Import By Sea', 'Trade +']} step={0}>
      <div className="flex flex-col gap-[20px]" style={{ fontFamily: FONT }}>
        <ListingToolbar
          filtersOpen={filtersOpen}
          onToggleFilters={() => setFiltersOpen((o) => !o)}
          searchField={searchField}
          onSearchField={resetPage(setSearchField)}
          query={query}
          onQuery={resetPage(setQuery)}
          status={status}
          onStatus={resetPage(setStatus)}
          view={view}
          onView={setView}
          onHelp={() => go('knowledge-hub')}
          onRequest={() => go('trade-plus/request')}
        />

        {filtersOpen && (
          <AdvanceFilters
            value={draftFilters}
            onChange={setDraftFilters}
            onReset={() => setDraftFilters(EMPTY_FILTERS)}
            onApply={() => { setFiltersOpen(false); setPage(1); setToast('Filters applied'); }}
          />
        )}

        {/* Tabs: Track DDO / Initiate Payment */}
        <div role="tablist" aria-label="Trade + sections" className="self-start bg-white rounded-[6px] px-[16px] py-[8px] flex items-center gap-[12px] -ml-[16px]">
          {([['track', 'Track DDO'], ['pay', 'Initiate Payment']] as [Tab, string][]).map(([t, label]) => {
            const active = tab === t;
            return (
              <button
                key={t}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => { setTab(t); setPage(1); }}
                className={`h-[40px] min-w-[100px] px-[12px] rounded-[4px] text-[14px] font-medium whitespace-nowrap transition-colors ${active ? 'bg-[#1360d2] text-white' : 'bg-[#f8fafd] border border-[#e5efff] text-[#4f5a78] hover:text-[#1360d2]'}`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className={view === 'grid' ? 'mt-[4px]' : '-mt-[6px]'}>
          {view === 'list'
            ? <DdoTable rows={paged} selected={selected} onToggle={toggle} onToggleAll={toggleAll} onAction={onAction} />
            : <DdoCards rows={paged} selected={selected} onToggle={toggle} onAction={onAction} />}
        </div>

        <div className="mt-[16px]">
          <TradePagination page={curPage} pageSize={pageSize} total={filtered.length} onPage={setPage} onPageSize={(n) => { setPageSize(n); setPage(1); }} />
        </div>
      </div>

      <ConfirmDelete
        open={!!toDelete}
        onNo={() => setToDelete(null)}
        onYes={() => {
          if (toDelete) {
            setRows((p) => p.filter((r) => r.id !== toDelete.id));
            setSelected((p) => { const n = new Set(p); n.delete(toDelete.id); return n; });
            setToast(`DO Reference No. ${toDelete.doRef} deleted`);
          }
          setToDelete(null);
        }}
      />
      <Toast message={toast} onDone={clearToast} />
    </JourneyPage>
  );
}
