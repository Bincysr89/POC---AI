/* "Trade Service Providers" overlay — Figma node 1:17516 (title 1:17812, content 661:19880).
   Full-width white sheet directly under the header listing provider logos by category.
   Esc or ✕ closes. Logos are the Figma layers converted in ./tspLogos (local assets). */
import type { ComponentType } from 'react';
import closeSrc from '../../assets/header/search/close.svg';
import * as L from './tspLogos';
import { HEADER_H, useOverlay } from './useOverlay';

const FONT = "'Dubai', 'Inter', sans-serif";

type Provider = { name: string; card: string; Logo: ComponentType };
const SECTIONS: { title: string; items: Provider[] }[] = [
  {
    title: 'Cargo Handlers',
    items: [
      { name: 'DP World', card: L.cardDpWorld, Logo: L.LogoDpWorld },
      { name: 'Emirates SkyCargo', card: L.cardEmiratesSkyCargo, Logo: L.LogoEmiratesSkyCargo },
      { name: 'Etihad Rail', card: L.cardEtihadRail, Logo: L.LogoEtihadRail },
      { name: 'dnata', card: L.cardDnata, Logo: L.LogoDnata },
    ],
  },
  {
    title: 'Customs Clearance',
    items: [{ name: 'Dubai Customs', card: L.cardDubaiCustoms, Logo: L.LogoDubaiCustoms }],
  },
  {
    title: 'Permits',
    items: [
      { name: 'Dubai Municipality', card: L.cardDubaiMunicipality, Logo: L.LogoDubaiMunicipality },
      { name: 'Dubai Civil Defence', card: L.cardDubaiCivilDefence, Logo: L.LogoDubaiCivilDefence },
      { name: 'Dubai Police', card: L.cardDubaiPolice, Logo: L.LogoDubaiPolice },
      { name: 'Dubai Economy and Tourism', card: L.cardDubaiEconomyTourism, Logo: L.LogoDubaiEconomyTourism },
      { name: 'Security Industry Regulatory Agency (SIRA)', card: L.cardSira, Logo: L.LogoSira },
      { name: 'Telecommunications and Digital Government Regulatory Authority (TDRA)', card: L.cardTdra, Logo: L.LogoTdra },
    ],
  },
  {
    title: 'Certificates',
    items: [
      { name: 'Dubai Chamber', card: L.cardDubaiChamber, Logo: L.LogoDubaiChamber },
      { name: 'Roads and Transport Authority (RTA)', card: L.cardRta, Logo: L.LogoRta },
    ],
  },
];

export default function ServiceProvidersOverlay({ onClose }: { onClose: () => void }) {
  useOverlay(onClose);
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-[60] bg-white overflow-y-auto"
      style={{
        top: HEADER_H,
        fontFamily: FONT,
        backgroundImage:
          'radial-gradient(600px 420px at 92% 62%, rgba(234,36,40,0.06), transparent 70%), radial-gradient(700px 520px at 55% 45%, rgba(19,96,210,0.05), transparent 70%)',
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Trade Service Providers"
    >
      <button
        onClick={onClose}
        aria-label="Close Trade Service Providers"
        className="absolute right-[12px] sm:right-[40px] top-[16px] w-[62px] h-[64px] flex items-center justify-center rounded-full hover:bg-[#f0f4fa] z-10"
      >
        <img src={closeSrc} alt="" width={32} height={32} />
      </button>

      <div className="mx-auto max-w-[1460px] px-4 sm:px-[40px] lg:px-[88px] pt-[49px] pb-[64px]">
        <div className="text-center">
          <h2 className="text-[32px] font-medium leading-[normal] text-[#0a1852]">Trade Service Providers</h2>
          <p className="mt-[8px] text-[20px] leading-[normal] text-[#4f5a78]">Joining hands to provide efficient and effective solutions</p>
        </div>

        <div className="mt-[64px] flex flex-col gap-[56px]">
          {SECTIONS.map(sec => (
            <section key={sec.title} aria-label={sec.title}>
              <h3 className="h-[56px] text-[24px] font-medium leading-[normal] text-[#0a1852]">{sec.title}</h3>
              <ul className="flex flex-wrap gap-[43px]">
                {sec.items.map(({ name, card, Logo }) => (
                  <li key={name} className="h-[110px] w-[204px] flex items-center justify-center" title={name}>
                    <div className={`${card} transition-transform hover:-translate-y-[2px]`} aria-label={name} role="img">
                      <Logo />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
