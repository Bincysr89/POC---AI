/* Payments — "Trade Pay" checkout (Figma 10:17581). Prototype only: saved, masked cards — no card-number entry. */
import { useState, type ReactNode } from 'react';
import { JourneyPage, useJourneyNav, FONT } from '../../components/journey/shell';
import { PageTitle } from '../../components/journey/payments/common';
import Dh, { DhAmount } from '../../components/Dh';
import optCardSrc from '../../assets/journey/payments/opt-card.svg';
import optBankSrc from '../../assets/journey/payments/opt-bank.svg';
import optPrefundedSrc from '../../assets/journey/payments/opt-prefunded.svg';
import badgeCircleSrc from '../../assets/journey/payments/badge-circle.svg';
import badgeCheckSrc from '../../assets/journey/payments/badge-check.svg';
import radioCheckedSrc from '../../assets/journey/payments/radio-checked.svg';
import radioUncheckedSrc from '../../assets/journey/payments/radio-unchecked.svg';
import mastercardSrc from '../../assets/journey/payments/mastercard.svg';
import visaSrc from '../../assets/journey/payments/visa.png';
import checkboxSrc from '../../assets/journey/payments/checkbox.svg';
import dividerSrc from '../../assets/journey/payments/divider.svg';
import orderAccentSrc from '../../assets/journey/payments/order-accent.svg';
import orderLineSrc from '../../assets/journey/payments/order-line.svg';
import dpMarkSrc from '../../assets/journey/payments/dpworld-mark.svg';
import dpWordSrc from '../../assets/journey/payments/dpworld-word.svg';
import applePaySrc from '../../assets/journey/payments/apple-pay.png';

type Method = 'card' | 'debit' | 'prefunded';
const METHODS: { key: Method; label: string; w: number; icon: string; iconW: number; iconH: number }[] = [
  { key: 'card', label: 'Debit/Credit', w: 155, icon: optCardSrc, iconW: 31, iconH: 23 },
  { key: 'debit', label: 'Direct Debit', w: 141, icon: optBankSrc, iconW: 27, iconH: 27 },
  { key: 'prefunded', label: 'Pre-Funded', w: 140, icon: optPrefundedSrc, iconW: 29, iconH: 29 },
];

type SavedCard = { id: string; holder: string; masked: string; brand: 'mastercard' | 'visa'; isDefault?: boolean };
const SAVED_CARDS: SavedCard[] = [
  { id: 'mc-3456', holder: 'Rashed', masked: 'xxx xxx xxxx xxxx 3456', brand: 'mastercard', isDefault: true },
  { id: 'visa-4214', holder: 'Rashed', masked: 'xxx xxx xxxx xxxx 4214', brand: 'visa' },
];

function Check({ checked, onToggle, label, children }: { checked: boolean; onToggle: () => void; label: string; children: ReactNode }) {
  return (
    <label className="flex items-center gap-[14px] cursor-pointer select-none">
      <input type="checkbox" className="sr-only" checked={checked} onChange={onToggle} aria-label={label} />
      {checked ? (
        <span aria-hidden className="size-[26px] flex items-center justify-center">
          <span className="size-[18px] rounded-[2px] bg-[#1360d2] flex items-center justify-center">
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3 3 7-7" /></svg>
          </span>
        </span>
      ) : (
        <img src={checkboxSrc} alt="" width={26} height={26} aria-hidden />
      )}
      <span className="text-[16px] text-black">{children}</span>
    </label>
  );
}

export default function TradePayPage() {
  const go = useJourneyNav();
  const [method, setMethod] = useState<Method>('card');
  const [cardId, setCardId] = useState(SAVED_CARDS[0].id);
  const [notify, setNotify] = useState(false);
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);

  // No blocking validation — Agree And Pay ticks the T&C for the user and proceeds.
  const pay = () => { setAccepted(true); go('payments/success'); };

  return (
    <JourneyPage crumbs={['Home', 'Import By Sea', 'Payments']} step={2}>
      <div className="bg-white rounded-[8px] px-4 sm:px-[32px] pt-[24px] pb-[48px]" style={{ fontFamily: FONT }}>
        <PageTitle>Trade Pay</PageTitle>

        <div className="mt-[32px] flex flex-col lg:flex-row gap-[40px] lg:gap-[64px] items-start">
          {/* Left: method + saved cards + consents */}
          <div className="flex-1 min-w-0 w-full">
            <h2 className="text-[24px] font-bold text-[#0e1b3d]">How Would You Like To Pay?</h2>

            <div role="radiogroup" aria-label="Payment method" className="mt-[34px] flex items-center gap-[22px] flex-wrap">
              {METHODS.map(m => {
                const sel = method === m.key;
                return (
                  <button key={m.key} type="button" role="radio" aria-checked={sel} onClick={() => setMethod(m.key)}
                    style={{ width: m.w }}
                    className={`relative h-[58px] rounded-[5px] border bg-white flex items-center justify-center gap-[10px] px-[10px] transition-colors ${sel ? 'border-[#1360d2]' : 'border-[#e1e1e1] hover:border-[#a6c2e9]'}`}>
                    <span className="flex items-center justify-center size-[35px]"><img src={m.icon} alt="" width={m.iconW} height={m.iconH} /></span>
                    <span className={`text-[16px] font-medium whitespace-nowrap ${sel ? 'text-[#1360d2]' : 'text-black'}`}>{m.label}</span>
                    {sel && (
                      <span aria-hidden className="absolute -top-[8px] -right-[6px] size-[20px]">
                        <img src={badgeCircleSrc} alt="" width={20} height={20} className="absolute inset-0" />
                        <img src={badgeCheckSrc} alt="" width={20} height={20} className="absolute inset-0" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {method === 'card' && (
              <>
                <p className="mt-[42px] text-[16px] font-medium text-[#4f5a78]">Select Any Of The Saved Cards To Make Payment</p>
                <div role="radiogroup" aria-label="Saved cards" className="mt-[38px] flex flex-col gap-[20px] w-full max-w-[369px]">
                  {SAVED_CARDS.map(c => {
                    const sel = cardId === c.id;
                    return (
                      <button key={c.id} type="button" role="radio" aria-checked={sel} onClick={() => setCardId(c.id)}
                        className={`relative w-full rounded-[15px] bg-white text-left flex items-start gap-0 pl-[19px] pr-[16px] py-[11px] transition-colors ${sel ? 'border-[0.85px] border-[#1360d2]' : 'border-[0.85px] border-[#e1e1e1] hover:border-[#a6c2e9]'}`}>
                        <span className="flex items-center h-[50px] w-[24px] flex-shrink-0">
                          <img src={sel ? radioCheckedSrc : radioUncheckedSrc} alt="" width={sel ? 24 : 25} height={sel ? 24 : 22} />
                        </span>
                        <span className="flex items-center h-[50px] w-[77px] pl-[15px] flex-shrink-0">
                          {c.brand === 'mastercard'
                            ? <img src={mastercardSrc} alt="Mastercard" width={35} height={21} />
                            : <img src={visaSrc} alt="Visa" width={49} height={14} />}
                        </span>
                        <span className="flex flex-col text-[18px] leading-[normal]">
                          <span className="font-medium tracking-[1.8px] text-black/85">{c.holder}</span>
                          <span className="tracking-[1.8px] text-black/85 whitespace-nowrap">{c.masked}</span>
                          {c.isDefault && <span className="text-[#4f5a78]">(Default card)</span>}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </>
            )}
            {method === 'debit' && (
              <p className="mt-[42px] text-[16px] text-[#4f5a78]">The amount will be debited from your registered bank account (Emirates NBD •••• 7781).</p>
            )}
            {method === 'prefunded' && (
              <p className="mt-[42px] text-[16px] text-[#4f5a78] inline-flex items-center gap-[6px] flex-wrap">Available pre-funded balance: <span className="font-medium text-[#0e1b3d]"><DhAmount value="12,500" /></span></p>
            )}

            <img src={dividerSrc} alt="" aria-hidden width={927} height={1} className="mt-[37px] w-full h-px max-w-none" />

            <div className="mt-[28px] flex flex-col gap-[16px] pl-[14px]">
              <Check checked={notify} onToggle={() => setNotify(v => !v)} label="Notify me with the payment status">Notify me with the payment status.</Check>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your e-mail id" aria-label="E-mail for payment status"
                className="ml-[40px] w-[300px] max-w-[calc(100%-40px)] h-[40px] rounded-[5px] border border-[#e9e9e9] px-[14px] text-[14px] text-[#0e1b3d] placeholder:text-[#4f5a78] focus:outline-none focus:border-[#1360d2]" />
              <Check checked={accepted} onToggle={() => setAccepted(v => !v)} label="Accept terms and conditions">
                I accept the <a href="#" onClick={e => e.preventDefault()} className="text-[#1360d2] hover:underline">Terms and Conditions</a> for this payment.
              </Check>
            </div>
          </div>

          {/* Right: order details + pay */}
          <aside className="w-full lg:w-[343px] flex-shrink-0 flex flex-col gap-[28px]">
            <div className="relative bg-white rounded-[3px] shadow-[0px_8px_15px_4px_rgba(53,79,119,0.08)] px-[14px] pb-[28px]">
              <img src={orderAccentSrc} alt="" aria-hidden width={137} height={3} className="absolute left-1/2 -translate-x-1/2 -top-[3px]" />
              <h3 className="pt-[20px] pb-[17px] text-center text-[16px] font-bold text-[#101010]">Order Details</h3>
              <img src={orderLineSrc} alt="" aria-hidden width={315} height={1} className="w-full h-px max-w-none" />
              <dl className="px-[18px] pt-[22px] grid grid-cols-[95px_1fr] items-center gap-y-[22px] text-[16px] font-medium">
                <dt className="text-[#4f5a78]">Merchant</dt>
                <dd className="relative h-[36px]" aria-label="DP World">
                  <img src={dpMarkSrc} alt="" width={53} height={36} className="absolute left-0 top-0" />
                  <img src={dpWordSrc} alt="" width={92} height={11} className="absolute left-[56px] top-[15px]" />
                </dd>
                <dt className="text-[#4f5a78]">Pay to</dt>
                <dd className="text-black">DP World</dd>
                <dt className="text-[#4f5a78]">Pay for</dt>
                <dd className="text-black">Payments</dd>
              </dl>
              <img src={orderLineSrc} alt="" aria-hidden width={315} height={1} className="mt-[28px] w-full h-px max-w-none" />
              <div className="px-[18px] pt-[18px] grid grid-cols-[95px_1fr] items-center">
                <span className="text-[16px] font-bold text-[#4f5a78]">Total</span>
                <span className="inline-flex items-center gap-[4px] text-[32px] font-bold text-black" style={{ fontFamily: 'Inter, sans-serif' }}><span className="text-[23px] leading-none"><Dh /></span>300</span>
              </div>
            </div>

            <button type="button" onClick={pay} className="h-[58px] w-full rounded-[5px] border border-black bg-white shadow-[0px_8px_15px_4px_rgba(53,79,119,0.08)] flex items-center justify-center gap-[8px] hover:bg-[#fafafa]" style={{ fontFamily: 'Inter, sans-serif' }}>
              <span className="text-[16px] font-medium text-black">Pay with</span>
              <img src={applePaySrc} alt="Apple Pay" width={53} height={22} className="w-[53px] h-[22px] object-contain" />
            </button>

            <div className="flex items-center justify-between gap-[12px] mt-[20px]">
              <button type="button" onClick={() => go('payments/make')} className="h-[44px] w-[151px] rounded-[3px] border border-[#0e1b3d] bg-white text-[16px] font-bold text-[#0e1b3d] hover:bg-[#f5f7fb]">Cancel Order</button>
              <button type="button" onClick={pay} className="h-[44px] w-[168px] rounded-[3px] bg-[#1360d2] hover:bg-[#0f4fb0] text-[16px] font-bold text-white">Agree And Pay</button>
            </div>
          </aside>
        </div>
      </div>
    </JourneyPage>
  );
}
