/* Integrated Clearance — "Customs Declaration" success (Figma 10:12860). */
import { JourneyPage, JourneyStepper, ProgressBanner, PrimaryBtn, OutlineBtn, BottomBar, useJourneyNav } from '../../components/journey/shell';
import { PageTitle, DownloadBtn, ShareBtn, SuccessCard, useToast } from '../../components/journey/payments/common';
import tickSrc from '../../assets/journey/payments/tick-customs.svg';

export default function CustomsSuccessPage() {
  const go = useJourneyNav();
  const toast = useToast();
  const toPayments = () => go('payments');

  return (
    <JourneyPage
      crumbs={['Home', 'Import By Sea', 'Integrated Clearance']}
      bottom={
        <BottomBar
          left={<OutlineBtn onClick={() => go('trade-plus')}>Back To Listing</OutlineBtn>}
          right={<>
            <PrimaryBtn className="min-w-[210px]" onClick={() => toast.show('Permits & certificates request started')}>Apply Permits/Certificates</PrimaryBtn>
            <PrimaryBtn className="min-w-[210px]" onClick={toPayments}>Continue To Payments</PrimaryBtn>
          </>}
        />
      }
    >
      {/* Title sits above the stepper on this screen */}
      <div className="mb-[18px]"><PageTitle help onHelp={() => toast.show('Help centre opened')}>Customs Declaration</PageTitle></div>
      <div className="mb-[24px] max-w-[1245px] mx-auto"><JourneyStepper active={1} /></div>

      <div className="flex flex-col gap-[24px]">
        <ProgressBanner
          percent={55}
          title="Declaration Created - Integrated Clearance Process Completed"
          subtitle="Click on ‘Continue’ to move to the next step for Import Process"
          action={<PrimaryBtn size="md" className="min-w-[208px]"onClick={toPayments}>Continue To Payments</PrimaryBtn>}
        />

        <SuccessCard>
          <img src={tickSrc} alt="" width={120} height={120} className="size-[120px] [clip-path:circle(50%)]" />
          <h2 className="mt-[24px] text-[24px] font-medium text-[#1aac72]">Declaration Request Created Successfully</h2>

          <div className="mt-[24px] w-full max-w-[851px] bg-white rounded-[8px] shadow-[0px_0px_12px_rgba(0,0,0,0.06)] px-[16px] sm:px-[40px] py-[32px] flex flex-col items-center gap-[12px] text-[16px]">
            <div className="text-[#4f5a78] leading-[1.6]">
              <p>Dear Customer Thank You For Using Service Request Web Application.</p>
              <p>Your Request For Customs Declaration Amendment Will Be Sent For Approval.</p>
              <p>Please Find Below Details For Future Reference</p>
            </div>
            <p className="font-medium text-[#051937]">Request Number: 101-180240124</p>
          </div>

          <div className="mt-[32px] flex items-center justify-center gap-[24px] flex-wrap">
            <DownloadBtn onClick={() => toast.show('Declaration downloaded')} />
            <ShareBtn onClick={() => toast.show('Share link copied')} />
            <OutlineBtn onClick={() => toast.show('Opening declaration 101-180240124')}>View Declaration</OutlineBtn>
          </div>
        </SuccessCard>
      </div>
      {toast.node}
    </JourneyPage>
  );
}
