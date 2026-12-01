/* Cargo Waves → Orders (Figma 10:23663 "Booking Import Draft Grid") — last step of the classic Import by Sea journey. */
import { useMemo, useState } from 'react';
import { JourneyPage, BottomBar, PrimaryBtn, OutlineBtn, useJourneyNav, FONT } from '../../components/journey/shell';
import { PageTitle, Radio, Select, Toast, useOutsideClose } from '../../components/journey/cargowaves/ui';
import { HeaderActions, OrderCard, OrdersTable, type CardAction } from '../../components/journey/cargowaves/OrdersView';
import { ORDERS, ORDER_STATUSES, CONSIGNEES, TERMINALS, cargoStore, fmtLong, type Order, type OrderStatus } from '../../components/journey/cargowaves/data';
import { DateTimePicker } from '../../components/DatePicker';
import titleUnderlineSrc from '../../assets/journey/cargowaves/title-underline.svg';
import filterListSrc from '../../assets/journey/cargowaves/filter-list.svg';
import chevronDownSrc from '../../assets/journey/cargowaves/chevron-down.svg';
import searchSrc from '../../assets/journey/cargowaves/search.svg';
import dateArrowSrc from '../../assets/journey/cargowaves/date-arrow.svg';
import gridViewSrc from '../../assets/journey/cargowaves/grid-view.svg';
import gridGlyphSrc from '../../assets/journey/cargowaves/grid-view-glyph.svg';
import listViewSrc from '../../assets/journey/cargowaves/list-view.svg';

type SearchBy = 'BOE Number' | 'Consignee';

export default function CargoWavesOrdersPage() {
  const go = useJourneyNav();
  const [movement, setMovement] = useState<'Export' | 'Import'>(cargoStore.movement);
  const [tab, setTab] = useState<OrderStatus>('Draft');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [selected, setSelected] = useState<Set<string>>(() => new Set(cargoStore.orderId ? [cargoStore.orderId] : ['o125']));
  const [searchBy, setSearchBy] = useState<SearchBy>('BOE Number');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('2023-08-03');
  const [dateOpen, setDateOpen] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [draft, setDraft] = useState({ consignee: '', terminal: '', alerts: '' });
  const [applied, setApplied] = useState({ consignee: '', terminal: '', alerts: '' });
  const [toast, setToast] = useState<string | null>(() => {
    if (!cargoStore.draftSaved) return null;
    cargoStore.draftSaved = false;
    return 'Order saved as draft';
  });
  const searchRef = useOutsideClose(searchOpen, () => setSearchOpen(false));
  const dateRef = useOutsideClose(dateOpen, () => setDateOpen(false));

  const counts = useMemo(() => Object.fromEntries(ORDER_STATUSES.map(s => [s, ORDERS.filter(o => o.status === s).length])) as Record<OrderStatus, number>, []);
  const orders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ORDERS.filter(o =>
      o.status === tab
      && (!q || (searchBy === 'BOE Number' ? o.boe : o.consignee).toLowerCase().includes(q))
      && (!applied.consignee || o.consignee === applied.consignee)
      && (!applied.terminal || o.terminal === applied.terminal)
      && (!applied.alerts || (applied.alerts === 'With alerts' ? o.alarm : !o.alarm)));
  }, [tab, query, searchBy, applied]);

  const toggle = (id: string) => setSelected(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const toggleAll = (all: boolean) => setSelected(all ? new Set(orders.map(o => o.id)) : new Set());

  const openOrder = (o?: Order) => {
    const target = o ?? ORDERS.find(x => selected.has(x.id)) ?? orders[0] ?? ORDERS[0];
    cargoStore.orderId = target.id;
    cargoStore.movement = movement;
    go('cargo-waves/create');
  };
  const onAction = (o: Order, _a: CardAction) => openOrder(o);

  const reset = () => {
    setSelected(new Set()); setQuery(''); setSearchBy('BOE Number'); setTab('Draft'); setMovement('Import');
    setDraft({ consignee: '', terminal: '', alerts: '' }); setApplied({ consignee: '', terminal: '', alerts: '' });
    setDate('2023-08-03'); setFiltersOpen(false);
  };
  const activeFilterCount = Object.values(applied).filter(Boolean).length;

  return (
    <JourneyPage
      crumbs={['Home', 'Import By Sea', 'Cargo Waves']}
      step={3}
      bottom={
        <BottomBar
          left={<OutlineBtn onClick={() => go('payments')}>Back To Listing</OutlineBtn>}
          right={<>
            <PrimaryBtn onClick={() => openOrder()}>Next</PrimaryBtn>
            <OutlineBtn onClick={reset}>Reset</OutlineBtn>
          </>}
        />
      }
    >
      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      <div className="max-w-[1252px] mx-auto flex flex-col" style={{ fontFamily: FONT }}>
        {/* Title + header actions */}
        <div className="flex items-center justify-between gap-[16px] flex-wrap">
          <PageTitle underlineSrc={titleUnderlineSrc}>Orders</PageTitle>
          <HeaderActions onAction={what => setToast(`${what} — coming soon in this prototype`)} />
        </div>

        {/* Movement type */}
        <div className="mt-[12px] flex items-center gap-x-[22px] gap-y-[4px] flex-wrap min-h-[60px]" role="radiogroup" aria-label="Movement type">
          <p className="text-[20px] text-[#2d2d2d]">Which type of movement would you like to select?</p>
          <div className="flex items-center gap-[33px]">
            {(['Export', 'Import'] as const).map(m => (
              <label key={m} className="flex items-center gap-[20px] py-[10px] cursor-pointer">
                <Radio checked={movement === m} onChange={() => setMovement(m)} label={m} />
                <span className="text-[16px] leading-[23px] text-[#0e1b3d]" onClick={() => setMovement(m)}>{m}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Toolbar */}
        <div className="mt-[16px] flex items-center justify-between gap-[16px] flex-wrap">
          <div className="flex items-center gap-[10px] flex-wrap">
            <button
              type="button" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(o => !o)}
              className={`h-[48px] w-[210px] bg-white border rounded-[4px] pl-[8px] pr-[12px] flex items-center justify-between ${filtersOpen ? 'border-[#1360d2]' : 'border-[#d4dcfa]'}`}
            >
              <span className="text-[16px] text-[#4f5a78]">Advance Filters{activeFilterCount > 0 && <span className="ml-[6px] inline-flex items-center justify-center min-w-[22px] h-[22px] rounded-full bg-[#1360d2] text-white text-[14px] px-[6px]">{activeFilterCount}</span>}</span>
              <img src={filterListSrc} alt="" width={24} height={24} className="block" />
            </button>
            <div className="h-[48px] bg-white border border-[#d5ddfb] rounded-[4px] flex items-center gap-[4px]">
              <div ref={searchRef} className="relative h-full">
                <button
                  type="button" aria-haspopup="listbox" aria-expanded={searchOpen} onClick={() => setSearchOpen(o => !o)}
                  className="h-full border-r border-[#d5ddfb] rounded-l-[4px] px-[8px] flex items-center gap-[8px] text-[14px] font-medium text-[#1360d2] whitespace-nowrap"
                >
                  Search by
                  <img src={chevronDownSrc} alt="" width={24} height={24} className={`block transition-transform ${searchOpen ? 'rotate-180' : ''}`} />
                </button>
                {searchOpen && (
                  <ul role="listbox" className="absolute z-[40] left-0 mt-[4px] w-[180px] bg-white rounded-[4px] py-[4px] shadow-[0px_4px_20px_rgba(14,27,61,0.16)] border border-[#e6eaf2]">
                    {(['BOE Number', 'Consignee'] as SearchBy[]).map(o => (
                      <li key={o}>
                        <button type="button" role="option" aria-selected={o === searchBy} onClick={() => { setSearchBy(o); setSearchOpen(false); }}
                          className={`w-full text-left px-[16px] py-[8px] text-[16px] hover:bg-[#f0f5fd] ${o === searchBy ? 'text-[#1360d2] font-medium' : 'text-[#0e1b3d]'}`}>{o}</button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="h-full w-[215px] flex items-center justify-between p-[4px]">
                <input
                  value={query} onChange={e => setQuery(e.target.value)} placeholder={searchBy} aria-label={`Search by ${searchBy}`}
                  className="flex-1 min-w-0 h-full bg-transparent outline-none text-[16px] text-[#0e1b3d] placeholder:text-[#4f5a78]"
                />
                <span className="size-[48px] flex-shrink-0 flex items-center justify-center" aria-hidden>
                  <img src={searchSrc} alt="" width={24} height={24} className="block" />
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-[32px]">
            <div ref={dateRef} className="relative">
              <button type="button" aria-haspopup="dialog" aria-expanded={dateOpen} onClick={() => setDateOpen(o => !o)} className="flex items-center gap-[15px] p-[10px] rounded-[4px] hover:bg-white">
                <span className="text-[16px] leading-[20px] font-medium text-[#0e1b3d] whitespace-nowrap">{fmtLong(date)}</span>
                <img src={dateArrowSrc} alt="" width={24} height={24} className={`block transition-transform ${dateOpen ? 'rotate-180' : ''}`} />
              </button>
              {dateOpen && (
                <div role="dialog" aria-label="Choose a date" className="absolute z-[40] right-0 mt-[4px] bg-white rounded-[8px] p-[16px] shadow-[0px_4px_24px_rgba(14,27,61,0.18)] border border-[#e6eaf2]">
                  <DateTimePicker value={date} onConfirm={d => { setDate(d); setDateOpen(false); }} />
                </div>
              )}
            </div>
            <div className="bg-white border border-[#bdbdbd] rounded-[3px] flex" role="group" aria-label="Layout">
              <button type="button" aria-pressed={view === 'grid'} aria-label="Grid view" onClick={() => setView('grid')} className="size-[44px] block">
                <img src={view === 'grid' ? gridViewSrc : gridGlyphSrc} alt="" width={44} height={44} className={`block ${view === 'grid' ? '' : 'opacity-50'}`} />
              </button>
              <button type="button" aria-pressed={view === 'list'} aria-label="List view" onClick={() => setView('list')}
                className={`size-[44px] flex items-center justify-center rounded-[3px] ${view === 'list' ? 'bg-[#1360d2]' : ''}`}>
                <img src={listViewSrc} alt="" width={18} height={17} className={`block ${view === 'list' ? 'brightness-0 invert' : 'opacity-50'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Advance filters — 4 per row, Apply/Reset inline after the last field */}
        {filtersOpen && (
          <div className="mt-[16px] bg-white rounded-[6px] p-[16px] shadow-[0px_5px_16px_rgba(143,155,186,0.16)] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-[16px] items-end">
            <div className="flex flex-col gap-[8px]"><span className="text-[16px] text-[#0e1b3d]">Consignee</span>
              <Select value={draft.consignee} placeholder="All consignees" options={CONSIGNEES} onChange={v => setDraft(d => ({ ...d, consignee: v }))} ariaLabel="Consignee" /></div>
            <div className="flex flex-col gap-[8px]"><span className="text-[16px] text-[#0e1b3d]">Terminal</span>
              <Select value={draft.terminal} placeholder="All terminals" options={TERMINALS} onChange={v => setDraft(d => ({ ...d, terminal: v }))} ariaLabel="Terminal" /></div>
            <div className="flex flex-col gap-[8px]"><span className="text-[16px] text-[#0e1b3d]">Alerts</span>
              <Select value={draft.alerts} placeholder="All orders" options={['With alerts', 'Without alerts']} onChange={v => setDraft(d => ({ ...d, alerts: v }))} ariaLabel="Alerts" /></div>
            <div className="flex items-center gap-[8px]">
              <button type="button" onClick={() => { const e = { consignee: '', terminal: '', alerts: '' }; setDraft(e); setApplied(e); }}
                className="flex-1 h-[40px] rounded-[6px] border border-[#1360d2] text-[#1360d2] text-[14px] font-medium bg-white hover:bg-[#f0f5fd]">Reset</button>
              <button type="button" onClick={() => { setApplied(draft); setFiltersOpen(false); }}
                className="flex-1 h-[40px] rounded-[6px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[14px] font-medium shadow-[0px_0px_8px_0px_rgba(28,72,191,0.16)]">Apply</button>
            </div>
          </div>
        )}

        {/* Status tabs */}
        <div className="mt-[16px] self-start bg-white rounded-[6px] px-[16px] py-[8px] flex items-center gap-[12px] flex-wrap" role="tablist" aria-label="Order status">
          {ORDER_STATUSES.map(s => (
            <button
              key={s} type="button" role="tab" aria-selected={tab === s} onClick={() => setTab(s)}
              className={`h-[40px] rounded-[4px] px-[16px] text-[14px] font-medium whitespace-nowrap ${tab === s ? 'bg-[#1360d2] text-white min-w-[100px]' : 'bg-[#f7faff] border border-[#e5efff] text-[#4f5a78] hover:text-[#1360d2]'}`}
              title={`${counts[s]} order${counts[s] === 1 ? '' : 's'}`}
            >{s}</button>
          ))}
        </div>

        {/* Orders */}
        <div className="mt-[16px]">
          {orders.length === 0 ? (
            <div className="bg-white rounded-[10px] py-[48px] text-center text-[16px] text-[#4f5a78]">No {tab.toLowerCase()} orders match your search.</div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[32px]">
              {orders.map(o => (
                <OrderCard key={o.id} order={o} selected={selected.has(o.id)} onToggle={() => toggle(o.id)} onAction={a => onAction(o, a)} />
              ))}
            </div>
          ) : (
            <OrdersTable orders={orders} selected={selected} onToggle={toggle} onToggleAll={toggleAll} onAction={onAction} />
          )}
        </div>
      </div>
    </JourneyPage>
  );
}
