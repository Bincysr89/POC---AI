/* Payments — Make Payment summary (Figma 10:17825). */
import { useEffect, useRef, useState } from 'react';
import { JourneyPage, PrimaryBtn, OutlineBtn, BottomBar, useJourneyNav, FONT } from '../../components/journey/shell';
import { PageTitle, ConfirmDeleteModal, useToast } from '../../components/journey/payments/common';
import { DhAmount } from '../../components/Dh';
import viewSrc from '../../assets/journey/payments/view.svg';
import deleteSrc from '../../assets/journey/payments/delete.svg';
import arrowDownSrc from '../../assets/journey/payments/arrow-down.svg';

type Doc = { docNo: string; clearance: string; category: string; brn: string; amount: number; vat: number };
const INITIAL_DOCS: Doc[] = [
  { docNo: '101-180240124', clearance: '1', category: 'FCL', brn: '500123, 500456', amount: 290, vat: 10 },
];
const PAYMENT_MODES = ['e-Payment', 'Direct Debit', 'Pre-Funded'];

const COLS: { label: string; w: number; align?: 'right' | 'center' }[] = [
  { label: 'Document No.', w: 197 },
  { label: 'Clearance', w: 167 },
  { label: 'Doc. Category', w: 167 },
  { label: 'Linked BRN', w: 167 },
  { label: 'Amount', w: 136, align: 'right' },
  { label: 'VAT Amount', w: 139, align: 'right' },
  { label: 'Total Amount', w: 146, align: 'right' },
  { label: 'Actions', w: 193, align: 'center' },
];

function PaymentModeSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);
  return (
    <div ref={ref} className="relative w-[213px]">
      <button type="button" onClick={() => setOpen(o => !o)} aria-haspopup="listbox" aria-expanded={open}
        className={`w-full h-[56px] rounded-[4px] border bg-white px-[16px] flex items-center justify-between text-[16px] tracking-[0.5px] text-[#0e1b3d] ${open ? 'border-[#1360d2]' : 'border-[#d5ddfb]'}`}>
        {value}
        <img src={arrowDownSrc} alt="" width={24} height={24} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul role="listbox" className="absolute z-[60] left-0 right-0 top-[60px] bg-white rounded-[8px] py-[4px] shadow-[0px_2px_16px_rgba(0,0,0,0.12)] border border-[#f0f0f5]">
          {PAYMENT_MODES.map(m => (
            <li key={m} role="option" aria-selected={m === value} onClick={() => { onChange(m); setOpen(false); }}
              className={`px-[14px] py-[10px] text-[16px] cursor-pointer hover:bg-[#e2ebf9] hover:text-[#1360d2] ${m === value ? 'bg-[#e2ebf9] text-[#1360d2] font-medium' : 'text-[#111838]'}`}>{m}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function MakePaymentPage() {
  const go = useJourneyNav();
  const toast = useToast();
  const [docs, setDocs] = useState<Doc[]>(INITIAL_DOCS);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);
  const [mode, setMode] = useState('e-Payment');
  const total = docs.reduce((s, d) => s + d.amount + d.vat, 0);

  return (
    <JourneyPage
      crumbs={['Home', 'Import By Sea', 'Payments']}
      step={2}
      bottom={<BottomBar left={<OutlineBtn onClick={() => go('payments')}>Back To Listing</OutlineBtn>} />}
    >
      <div className="flex flex-col gap-[24px] pb-[24px]" style={{ fontFamily: FONT }}>
        <PageTitle>Payments</PageTitle>

        {/* Payment Summary */}
        <section className="bg-white rounded-[8px] border border-[#e2e8f5] shadow-[0px_4px_20px_rgba(143,155,186,0.12)] px-[24px] pt-[20px] pb-[32px]">
          <h2 className="text-[18px] leading-[24px] font-medium text-[#111838] mb-[16px]">Payment Summary</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1312px]" style={{ borderCollapse: 'separate', borderSpacing: '0 8px', marginTop: -8 }}>
              <thead>
                <tr>
                  {COLS.map(c => (
                    <th key={c.label} style={{ width: c.w }} className={`bg-[#e2ebf9] h-[44px] pl-[8px] pr-[12px] text-[14px] font-medium leading-[18px] tracking-[0.07px] text-[#0e1b3d] whitespace-nowrap ${c.align === 'right' ? 'text-right' : c.align === 'center' ? 'text-center' : 'text-left'}`}>{c.label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {docs.length === 0 ? (
                  <tr><td colSpan={COLS.length} className="h-[54px] text-center text-[16px] text-[#4f5a78]">No documents added for payment.</td></tr>
                ) : docs.map(d => (
                  <tr key={d.docNo} className="text-[14px] leading-[20px] text-[#0e1b3d]">
                    <td className="h-[54px] px-[8px] whitespace-nowrap">{d.docNo}</td>
                    <td className="h-[54px] px-[8px]">{d.clearance}</td>
                    <td className="h-[54px] px-[8px]">{d.category}</td>
                    <td className="h-[54px] pl-[8px] pr-[12px] whitespace-nowrap">{d.brn}</td>
                    <td className="h-[54px] pl-[8px] pr-[12px] text-right text-black"><DhAmount value={d.amount} /></td>
                    <td className="h-[54px] pl-[8px] pr-[12px] text-right text-black"><DhAmount value={d.vat} /></td>
                    <td className="h-[54px] pl-[8px] pr-[12px] text-right text-black"><DhAmount value={d.amount + d.vat} /></td>
                    <td className="h-[54px] pl-[8px] pr-[12px]">
                      <div className="flex items-center justify-center gap-[12px]">
                        <button type="button" aria-label={`View ${d.docNo}`} onClick={() => toast.show(`Opening document ${d.docNo}`)} className="size-[28px] rounded-full flex items-center justify-center hover:bg-[#e2ebf9]">
                          <img src={viewSrc} alt="" width={20} height={20} />
                        </button>
                        <button type="button" aria-label={`Delete ${d.docNo}`} onClick={() => setConfirmDel(d.docNo)} className="size-[28px] rounded-full flex items-center justify-center hover:bg-[#fdecee]">
                          <img src={deleteSrc} alt="" width={20} height={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Total + payment mode card */}
        <div className="flex justify-end">
          <section className="w-full max-w-[436px] bg-white border border-[#d0dbed] rounded-[6px] shadow-[0px_4px_12px_rgba(0,0,0,0.08)] px-[16px] py-[24px] flex flex-col items-end gap-[16px]">
            <div className="flex items-center gap-[24px]">
              <span className="w-[124px] text-right text-[16px] font-medium text-[#0e1b3d]">Total Amount :</span>
              <span className="w-[213px] pl-[8px] text-[20px] leading-[20px] font-medium text-[#0e1b3d]"><DhAmount value={total} /></span>
            </div>
            <div className="flex items-center gap-[24px]">
              <span className="text-[16px] font-medium text-[#0e1b3d] whitespace-nowrap">Payment Mode :</span>
              <PaymentModeSelect value={mode} onChange={setMode} />
            </div>
            <PrimaryBtn className="w-[171px] shadow-[0px_0px_8px_rgba(28,72,191,0.16)]" onClick={() => go('payments/pay')}>Proceed Payment</PrimaryBtn>
          </section>
        </div>
      </div>

      {confirmDel && (
        <ConfirmDeleteModal
          message={`Document ${confirmDel} will be removed from this payment.`}
          onNo={() => setConfirmDel(null)}
          onYes={() => { setDocs(prev => prev.filter(d => d.docNo !== confirmDel)); setConfirmDel(null); toast.show('Document removed'); }}
        />
      )}
      {toast.node}
    </JourneyPage>
  );
}
