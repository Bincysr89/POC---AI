/* Request DDO → "Create Digital Delivery Order".
   Figma 8:17398 (rotation form + help / updates / FAQ) → Start Journey → 8:17114 (BOL details + party cards). */
import { useCallback, useEffect, useRef, useState } from 'react';
import { JourneyPage, BottomBar, OutlineBtn, useJourneyNav, FONT } from '../../components/journey/shell';
import {
  RotationForm, HelpSection, UpdatesPanel, BolDetails, PartyCards, InvoiceDetails, PaymentAndDo, Remarks,
  type RotationValues,
} from '../../components/journey/tradeplus/CreateDdoParts';
import { DDO_SAMPLE } from '../../components/journey/tradeplus/data';
import { TP } from '../../components/journey/tradeplus/assets';
import { Toast } from '../../components/journey/tradeplus/ui';

export default function CreateDdoPage() {
  const go = useJourneyNav();
  const [values, setValues] = useState<RotationValues>({ shippingAgent: '', bol: '', noc: '' });
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const clearToast = useCallback(() => setToast(null), []);
  const detailsRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const start = () => {
    // No blocking validation — blank fields fall back to sample values.
    setValues((v) => ({
      shippingAgent: v.shippingAgent.trim() || DDO_SAMPLE.shippingAgent,
      bol: v.bol.trim() || DDO_SAMPLE.bol,
      noc: v.noc.trim() || DDO_SAMPLE.noc,
    }));
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setLoading(false);
      setStarted(true);
      requestAnimationFrame(() => detailsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    }, 800);
  };

  const submit = () => {
    if (!accepted) setAccepted(true); // nudge: tick T&C on the user's behalf rather than blocking
    go('clearance/success');
  };

  const bottom = started ? (
    <BottomBar
      left={
        <>
          <OutlineBtn onClick={() => go('trade-plus')}>Back</OutlineBtn>
          <div className="h-[45px] px-[10px] flex items-center gap-[8px] cursor-pointer select-none" style={{ fontFamily: FONT }}>
            <button
              type="button"
              role="checkbox"
              aria-checked={accepted}
              aria-label="Accept Terms & Conditions"
              onClick={() => setAccepted((a) => !a)}
              className="relative size-[26px] shrink-0"
            >
              <img src={accepted ? TP.checkboxChecked : TP.checkbox26} alt="" width={accepted ? 24 : 26} height={accepted ? 24 : 26} className="absolute inset-0 m-auto" />
            </button>
            <span className="text-[16px] text-[#0e1b3d]" onClick={() => setAccepted((a) => !a)}>
              Accept{' '}
              <a href="#terms" onClick={(e) => { e.preventDefault(); e.stopPropagation(); setToast('Terms & Conditions: DDO issuance is subject to Dubai Trade service terms.'); }} className="text-[#1460d1] underline">
                Terms & Conditions
              </a>
            </span>
          </div>
        </>
      }
      right={
        <>
          <OutlineBtn onClick={() => go('trade-plus')}>Save & Exit</OutlineBtn>
          <button
            type="button"
            onClick={submit}
            title={accepted ? undefined : 'Submitting accepts the Terms & Conditions'}
            className={`h-[48px] w-[172px] rounded-[4px] text-white text-[16px] font-medium transition-colors ${accepted ? 'bg-[#1360d2] hover:bg-[#0f4fb0]' : 'bg-[#696f83] hover:bg-[#5a6073]'}`}
            style={{ fontFamily: FONT }}
          >
            Submit
          </button>
        </>
      }
    />
  ) : (
    <BottomBar left={<OutlineBtn onClick={() => go('trade-plus')}>Back To Listing</OutlineBtn>} />
  );

  return (
    <JourneyPage crumbs={['Home', 'Import By Sea', 'Trade +']} step={0} showCompany={false} bottom={bottom}>
      <div className="flex flex-col gap-[24px]" style={{ fontFamily: FONT }}>
        <h1 className="text-[28px] sm:text-[32px] font-medium leading-tight text-[#111838]">Create Digital Delivery Order</h1>

        <div className="-mx-4 sm:-mx-[40px]">
          <RotationForm values={values} onChange={setValues} onStart={start} loading={loading} started={started} />
        </div>

        {started ? (
          <div ref={detailsRef} className="flex flex-col gap-[33px] scroll-mt-[16px]">
            <BolDetails rotation={values} />
            <PartyCards />
            <InvoiceDetails />
            <PaymentAndDo />
            <Remarks />
          </div>
        ) : (
          <div className={`grid grid-cols-1 lg:grid-cols-[minmax(0,641fr)_minmax(0,664fr)] gap-[46px] transition-opacity ${loading ? 'opacity-50' : ''}`}>
            <HelpSection />
            <UpdatesPanel />
          </div>
        )}
      </div>
      <Toast message={toast} onDone={clearToast} />
    </JourneyPage>
  );
}
