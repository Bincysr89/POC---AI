/* Cargo Waves → order created (Figma 10:23527 "Booking Payment 01"). */
import type { ReactNode } from 'react';
import { JourneyPage, useJourneyNav, FONT } from '../../components/journey/shell';
import { PageTitle } from '../../components/journey/cargowaves/ui';
import { cargoStore, SAMPLE_PLACED } from '../../components/journey/cargowaves/data';
import progressRingSrc from '../../assets/journey/cargowaves/progress-ring-100.svg';
import tickMarkSrc from '../../assets/journey/cargowaves/tick-mark.svg';

export default function OrderSuccessPage() {
  const go = useJourneyNav();
  const p = cargoStore.placed ?? SAMPLE_PLACED;

  const kv = (label: string, value: ReactNode) => (
    <div className="flex flex-col justify-between gap-[8px] min-h-[55px] pr-[16px]">
      <span>{label}</span>
      <span className="leading-[24px]">{value}</span>
    </div>
  );
  const row = (label: string, value: ReactNode, align: 'center' | 'start' = 'center') => (
    <div className={`flex gap-[6px] ${align === 'center' ? 'min-h-[40px] items-center' : 'items-start py-[8px]'}`}>
      <span className="w-[150px] flex-shrink-0 text-[#4f5a78]">{label}</span>
      <span className="text-[#0e1b3d]">{value}</span>
    </div>
  );

  return (
    <JourneyPage crumbs={['Home', 'Import By Sea', 'Cargo Waves']} step={3} stepDone>
      <div className="max-w-[1309px] mx-auto flex flex-col" style={{ fontFamily: FONT }}>
        <PageTitle>Cargo Waves</PageTitle>

        {/* Progress banner (Figma 999:18049) — local variant of the shell ProgressBanner using the Figma ring asset */}
        <div className="mt-[20px] bg-white rounded-[8px] px-[24px] lg:px-[40px] py-[16px] shadow-[0px_5px_32px_0px_rgba(143,155,186,0.16)] flex items-center justify-between gap-[16px] flex-wrap min-h-[106px]">
          <div className="flex items-start gap-[16px]">
            <div className="relative size-[63px] flex-shrink-0">
              <img src={progressRingSrc} alt="" width={67} height={67} className="absolute left-[-2px] top-[-2px] block max-w-none" />
              <span className="absolute inset-0 flex items-center justify-center text-[16px] font-medium text-[#1aac72]">100 %</span>
            </div>
            <div className="flex flex-col justify-center">
              <p className="text-[20px] font-bold text-[#0e1b3d]">Cargo Waves Completed</p>
              <p className="text-[14px] text-[#455174]">Click on ‘Continue’ to move to the next step</p>
            </div>
          </div>
          <button type="button" onClick={() => go('home')} className="h-[40px] w-[208px] rounded-[4px] bg-[#1360d2] hover:bg-[#0f4fb0] text-white text-[14px] font-bold">Back To Home</button>
        </div>

        {/* Confirmation block (Figma 10:27547) */}
        <section className="mt-[32px] bg-white rounded-[3px] p-[20px] pt-[98px] flex flex-col items-center gap-[40px]">
          <div className="relative size-[80px]" aria-hidden>
            <img src={tickMarkSrc} alt="" width={120} height={120} className="absolute left-[-20px] top-[-20px] block max-w-none [clip-path:circle(50%)]" />
          </div>
          <h2 className="text-[26px] font-bold text-[#0e1b3d] text-center">Your Order {p.orderNo} Is Created Successfully.</h2>
          <div className="p-[10px] flex items-center justify-center gap-[24px] sm:gap-[50px] flex-wrap">
            <button type="button" onClick={() => go('home')} className="rounded-[3px] border border-[#1360d2] bg-white hover:bg-[#f0f5fd] px-[20px] py-[15px] text-[16px] font-bold text-[#1360d2] whitespace-nowrap">Back To Home</button>
            <button type="button" onClick={() => go('cargo-waves')} className="rounded-[3px] bg-[#1360d2] hover:bg-[#0f4fb0] px-[20px] py-[15px] text-[16px] font-bold text-white whitespace-nowrap">View Orders</button>
          </div>
        </section>

        {/* Booking details (Figma 10:23582) */}
        <section className="mt-[32px] bg-white flex flex-col gap-[16px] shadow-[0px_0px_10px_rgba(76,87,125,0.02)]">
          <h2 className="h-[41px] text-[22px] font-medium text-[#0e1b3d]">Booking Details</h2>
          <div className="flex flex-col lg:flex-row gap-[32px] items-start text-[16px]">
            <div className="w-full lg:w-[441px] flex-shrink-0 rounded-[3px]">
              <div className="bg-[#ebf1ff] rounded-[3px] px-[16px] py-[18px] grid grid-cols-2 gap-x-[16px] gap-y-[32px] text-[#0e1b3d]">
                {kv('Order No', p.orderNo)}
                {kv('Order Date', p.orderDate)}
                {kv('DPW Ref No', p.dpwRef)}
                {kv('Movement Type', p.movement)}
              </div>
              <div className="px-[16px] leading-[24px]">
                {row('Nomination ID', p.nominationId)}
                {row('Haulier', <>{p.hauliers.map(h => <span key={h} className="block">{h}</span>)}</>, 'start')}
              </div>
            </div>
            <div className="w-full lg:flex-1 min-w-0 bg-[#f8f8f8] self-stretch overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-[#e2ebf9] h-[60px] text-left text-[18px] font-bold text-[#0e1b3d]">
                    <th className="pl-[20px] pr-[12px] w-[183px] font-bold rounded-l-[3px]">Container No</th>
                    <th className="pr-[20px] font-bold rounded-r-[3px]">Slot</th>
                  </tr>
                </thead>
                <tbody className="text-[16px] leading-[24px] text-[#0e1b3d]">
                  {p.containers.map((c, i) => (
                    <tr key={c.no} className={`h-[60px] ${i % 2 ? 'bg-[#fbfbfb]' : 'bg-white'}`}>
                      <td className="pl-[20px] pr-[12px] whitespace-nowrap">{c.no}</td>
                      <td className="pr-[20px] whitespace-nowrap">{c.slot}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="w-full lg:flex-1 min-w-0 leading-[24px] pr-[16px]">
              {row('Interval Time', p.interval)}
              {row('Yard Location', p.yard)}
              {row('Terminal', p.terminal)}
              {row('Destination', p.destination)}
            </div>
          </div>
        </section>
      </div>
    </JourneyPage>
  );
}
