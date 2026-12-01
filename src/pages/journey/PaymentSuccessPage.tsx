/* Payments — "Payment completed" success (Figma 10:17687). */
import { JourneyPage, ProgressBanner, PrimaryBtn, OutlineBtn, BottomBar, useJourneyNav } from '../../components/journey/shell';
import { PageTitle, DownloadBtn, ShareBtn, SuccessCard, useToast } from '../../components/journey/payments/common';
import { DhAmount } from '../../components/Dh';
import tickSrc from '../../assets/journey/payments/tick-payment.svg';

export default function PaymentSuccessPage() {
  const go = useJourneyNav();
  const toast = useToast();
  const toCargoWaves = () => go('cargo-waves');

  return (
    <JourneyPage
      crumbs={['Home', 'Import By Sea', 'Payments']}
      step={2}
      stepDone
      bottom={
        <BottomBar
          left={<OutlineBtn onClick={() => go('payments')}>Back To Listing</OutlineBtn>}
          right={<PrimaryBtn className="min-w-[210px]" onClick={toCargoWaves}>Continue To Cargo Waves</PrimaryBtn>}
        />
      }
    >
      <div className="flex flex-col gap-[24px]">
        <PageTitle>Payments</PageTitle>

        <ProgressBanner
          percent={75}
          title="Payments Process Completed"
          subtitle="Click on ‘Continue’ to move to the next step"
          action={<PrimaryBtn size="md" className="min-w-[208px]" onClick={toCargoWaves}>Continue To Cargowaves</PrimaryBtn>}
        />

        <SuccessCard>
          <div className="flex flex-col items-center gap-[21px] max-w-[488px] w-full">
            <img src={tickSrc} alt="" width={120} height={120} className="size-[120px] -my-[20px] [clip-path:circle(50%)]" />
            <h2 className="text-[26px] font-bold text-[#0e1b3d]">Payment completed</h2>
            <p className="text-[16px] leading-[32px] text-[#4f5a78]">Dear Customer, thank you for using our service to complete your payments.</p>
            <p className="text-[16px] leading-[34px] font-bold text-[#0e1b3d]">Reference number:12345678</p>
            <dl className="grid grid-cols-[auto_auto] gap-x-[60px] gap-y-[10px] text-left items-center">
              <dt className="text-[16px] leading-[40px] text-[#4f5a78]">Declaration Number</dt>
              <dd className="text-[17px] leading-[40px] font-medium text-black">101-180240124</dd>
              <dt className="text-[16px] leading-[40px] text-[#4f5a78]">Amount Paid</dt>
              <dd className="text-[17px] font-medium text-black"><DhAmount value="300" /></dd>
            </dl>
          </div>

          <div className="mt-[40px] flex items-center justify-center gap-[14px] flex-wrap">
            <DownloadBtn onClick={() => toast.show('Payment receipt downloaded')} />
            <ShareBtn onClick={() => toast.show('Share link copied')} />
          </div>
        </SuccessCard>
      </div>
      {toast.node}
    </JourneyPage>
  );
}
