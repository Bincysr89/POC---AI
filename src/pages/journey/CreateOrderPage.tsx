/* Cargo Waves → Create Order (Figma 10:23584 "Edit Import Booking Single"):
   container, haulier & token-slot selection with a haulier recommendation panel. */
import { useState } from 'react';
import { JourneyPage, BottomBar, PrimaryBtn, OutlineBtn, useJourneyNav, FONT } from '../../components/journey/shell';
import { Checkbox, PageTitle, type Slot } from '../../components/journey/cargowaves/ui';
import { OrderStepper, FieldSelect, BoeSummary, ContainerBlock, RecommendationPanel, type ContainerSel } from '../../components/journey/cargowaves/CreateOrderParts';
import {
  ORDERS, DESTINATIONS, HAULIERS, INTERVALS, RETURN_TIMES, MARKET_RECS, MY_RECS, recToHaulier,
  cargoStore, fmtLong, SAMPLE_PLACED,
} from '../../components/journey/cargowaves/data';

const DEFAULT_SLOT: Slot = { date: '2025-11-03', time: '02:00-04:00' };
const EMPTY_TOP = { dest: '', haulier: '', interval: '', ret: '' };

export default function CreateOrderPage() {
  const go = useJourneyNav();
  const order = ORDERS.find(o => o.id === cargoStore.orderId) ?? ORDERS[0];
  const freshRows = (): ContainerSel[] => order.containers.map(() => ({ checked: false, dest: '', haulier: '', slot: { ...DEFAULT_SLOT } }));

  const [top, setTop] = useState(EMPTY_TOP);
  const [applyDest, setApplyDest] = useState(false);
  const [applyHaul, setApplyHaul] = useState(false);
  const [rows, setRows] = useState<ContainerSel[]>(freshRows);
  const [open, setOpen] = useState(true);
  const [market, setMarket] = useState<number | null>(null);
  const [mine, setMine] = useState<number | null>(null);

  const patchRow = (i: number, patch: Partial<ContainerSel>) => setRows(rs => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  const allChecked = rows.every(r => r.checked);

  const setDest = (v: string) => { setTop(t => ({ ...t, dest: v })); if (applyDest) setRows(rs => rs.map(r => ({ ...r, dest: v }))); };
  /** Sets the top haulier; copies it to every container when "Apply to All" is on, otherwise fills containers that have none yet. */
  const setHaulier = (v: string) => {
    setTop(t => ({ ...t, haulier: v }));
    setRows(rs => rs.map(r => (applyHaul || !r.haulier ? { ...r, haulier: v } : r)));
  };
  const toggleApplyDest = (on: boolean) => { setApplyDest(on); if (on && top.dest) setRows(rs => rs.map(r => ({ ...r, dest: top.dest }))); };
  const toggleApplyHaul = (on: boolean) => { setApplyHaul(on); if (on && top.haulier) setRows(rs => rs.map(r => ({ ...r, haulier: top.haulier }))); };

  const pickMarket = (i: number) => {
    const r = MARKET_RECS[i];
    setMarket(i);
    const m = MY_RECS.findIndex(x => x.code === r.code);
    setMine(m >= 0 ? m : null);
    setHaulier(recToHaulier(r));
  };
  const pickMine = (i: number) => {
    const r = MY_RECS[i];
    setMine(i);
    const m = MARKET_RECS.findIndex(x => x.code === r.code);
    setMarket(m >= 0 ? m : null);
    setHaulier(recToHaulier(r));
  };

  const reset = () => {
    setTop(EMPTY_TOP); setApplyDest(false); setApplyHaul(false); setRows(freshRows()); setMarket(null); setMine(null); setOpen(true);
  };

  const submit = () => {
    const picked = rows.some(r => r.checked) ? rows.map((r, i) => ({ r, c: order.containers[i] })).filter(x => x.r.checked) : rows.map((r, i) => ({ r, c: order.containers[i] }));
    const fallbackHaulier = top.haulier || HAULIERS[0];
    const hauliers = Array.from(new Set(picked.map(x => x.r.haulier || fallbackHaulier))).map(h => h.replace(' | ', ' '));
    cargoStore.placed = {
      ...SAMPLE_PLACED,
      orderDate: fmtLong(new Date().toISOString().slice(0, 10)),
      movement: `${cargoStore.movement} FCL`,
      hauliers,
      containers: picked.map(x => ({ no: x.c.no, slot: `${fmtLong(x.r.slot.date)} | ${x.r.slot.time.replace('-', ' - ')}` })),
      interval: top.interval || '30',
      yard: `${picked[0]?.c.yard ?? 'Yard 42'}, Dubai`,
      terminal: order.terminal,
      destination: top.dest || picked.find(x => x.r.dest)?.r.dest || DESTINATIONS[0],
    };
    go('cargo-waves/success');
  };

  const saveDraft = () => { cargoStore.draftSaved = true; go('cargo-waves'); };

  return (
    <JourneyPage
      crumbs={['Home', 'Import By Sea', 'Cargo Waves']}
      step={3}
      bottom={
        <BottomBar
          left={<OutlineBtn onClick={() => go('cargo-waves')}>Back To Listing</OutlineBtn>}
          right={<>
            <OutlineBtn onClick={reset}>Reset</OutlineBtn>
            <OutlineBtn onClick={saveDraft}>Save As Draft</OutlineBtn>
            <PrimaryBtn onClick={submit}>Submit</PrimaryBtn>
          </>}
        />
      }
    >
      <div className="max-w-[1360px] mx-auto flex flex-col gap-[20px]" style={{ fontFamily: FONT }}>
        <PageTitle>Create Order</PageTitle>
        <OrderStepper />

        <div className="flex flex-col xl:flex-row gap-[32px] items-start">
          {/* Left: configuration + containers */}
          <div className="flex-1 min-w-0 w-full flex flex-col gap-[16px] pt-[10px]">
            <section className="bg-white px-[20px] shadow-[0px_5px_16px_rgba(143,155,186,0.16)]">
              <p className="h-[52px] flex items-center gap-[10px] text-[#0e1b3d] flex-wrap">
                <span className="text-[18px] font-bold">Instruction:</span>
                <span className="text-[16px]">Select Slot and Destination of the container and assign to a Haulier.</span>
              </p>
              <div className="mt-[16px] py-[24px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_150px_150px] gap-x-[16px] gap-y-[16px]">
                <FieldSelect label="Select Destination*" value={top.dest} placeholder="No destination Selected" options={DESTINATIONS} onChange={setDest} />
                <FieldSelect label="Select Haulier*" value={top.haulier} placeholder="No haulier selected" options={HAULIERS} onChange={setHaulier} />
                <FieldSelect label="Interval Time*" value={top.interval} placeholder="30" options={INTERVALS} onChange={v => setTop(t => ({ ...t, interval: v }))} />
                <FieldSelect label="Avg. Return Time*" value={top.ret} placeholder="8 Hrs" options={RETURN_TIMES} onChange={v => setTop(t => ({ ...t, ret: v }))} />
                <label className="flex items-start gap-[16px] cursor-pointer lg:col-start-1">
                  <Checkbox checked={applyDest} onChange={toggleApplyDest} label="Apply destination to all containers" />
                  <span className="text-[16px] leading-[24px] text-[#0e1b3d] whitespace-nowrap">Apply to All Containers</span>
                </label>
                <label className="flex items-start gap-[16px] cursor-pointer">
                  <Checkbox checked={applyHaul} onChange={toggleApplyHaul} label="Apply haulier to all containers" />
                  <span className="text-[16px] leading-[24px] text-[#0e1b3d] whitespace-nowrap">Apply to All Containers</span>
                </label>
              </div>
            </section>

            <section className="bg-white rounded-[3px] shadow-[0px_5px_16px_rgba(143,155,186,0.16)] flex flex-col gap-[16px] pb-[20px]">
              <BoeSummary order={order} open={open} onToggle={() => setOpen(o => !o)} />
              {open && order.containers.map((c, i) => (
                <ContainerBlock
                  key={c.no} container={c} sel={rows[i]} allChecked={allChecked}
                  onAll={v => setRows(rs => rs.map(r => ({ ...r, checked: v })))}
                  onChange={patch => patchRow(i, patch)}
                />
              ))}
            </section>
          </div>

          {/* Right: recommendations */}
          <div className="w-full xl:w-[439px] flex-shrink-0">
            <RecommendationPanel market={market} mine={mine} onMarket={pickMarket} onMine={pickMine} />
          </div>
        </div>
      </div>
    </JourneyPage>
  );
}
