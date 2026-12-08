/* Dubai digital shared channels — dropdown under the header logo.
   The header logo plus a chevron opens a white card with a small pointer. Dubai Trade (this
   site) sits first on a grey row; the other six channels follow, one logo per row.
   Used in the signed-in header (dark) and the public website header (light).
   Only Dubai Trade is live in this prototype: its row goes to the home page, the others are
   shown for context. Esc or a click outside closes. */
import { useEffect, useRef } from 'react';
import Logo from '../Logo';
import dtLogo from '../../assets/dt-logo.svg';
import dubaiNow from '../../assets/channels/dubai-now.svg';
import visitDubai from '../../assets/channels/visit-dubai.svg';
import transportInDubai from '../../assets/channels/transport-in-dubai.svg';
import investInDubai from '../../assets/channels/invest-in-dubai.svg';
import buildInDubai from '../../assets/channels/build-in-dubai.svg';
import justiceInDubai from '../../assets/channels/justice-in-dubai.svg';

const CHANNELS = [
  { name: 'Dubai Now', src: dubaiNow },
  { name: 'Visit Dubai', src: visitDubai },
  { name: 'Transport in Dubai', src: transportInDubai },
  { name: 'Invest in Dubai', src: investInDubai },
  { name: 'Build in Dubai', src: buildInDubai },
  { name: 'Justice in Dubai', src: justiceInDubai },
];

type Props = {
  open: boolean; onToggle: () => void; onClose: () => void; onHome: () => void;
  /** 'dark' = white logo on the navy signed-in header; 'light' = navy logo on the white public header */
  tone?: 'dark' | 'light';
  /** which edge of the trigger the card lines up with */
  align?: 'left' | 'right';
  logoClassName?: string;
};

export default function ChannelsMenu({ open, onToggle, onClose, onHome, tone = 'dark', align = 'left', logoClassName = '!h-[34px] sm:!h-[48px] w-auto' }: Props) {
  const dark = tone === 'dark';
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [open, onClose]);

  return (
    <div ref={ref} className="relative flex-shrink-0 min-w-0">
      <button
        type="button"
        onClick={onToggle}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="Dubai Trade. Show Dubai digital channels"
        className={`flex items-center gap-[6px] sm:gap-2 rounded-[10px] px-[6px] py-1 -mx-[6px] transition-colors ${dark ? `text-white hover:bg-white/10 ${open ? 'bg-white/10' : ''}` : `text-[#1b2240] hover:bg-[#eef2f8] ${open ? 'bg-[#eef2f8]' : ''}`}`}
      >
        <Logo height={48} white={dark} className={logoClassName} />
        <svg viewBox="0 0 16 16" className={`size-[16px] transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3.5 6l4.5 4.5L12.5 6" />
        </svg>
      </button>

      {open && (
        <div className={`absolute ${align === 'left' ? 'left-0' : 'right-0'} top-[calc(100%+16px)] z-50 w-[260px] sm:w-[280px]`}>
          {/* pointer */}
          <span aria-hidden className={`absolute -top-[8px] ${align === 'left' ? 'left-[40px] sm:left-[52px]' : 'right-[44px]'} size-[16px] rotate-45 bg-[#e9edf2] border-l border-t border-[#d9dee7]`} />
          <div
            role="menu"
            aria-label="Dubai digital channels"
            className="relative bg-white rounded-[18px] border border-[#d9dee7] overflow-y-auto shadow-[0_16px_40px_-12px_rgba(14,27,61,0.35)]"
            style={{ maxHeight: 'calc(100vh - 128px)' }}
          >
            <button
              type="button"
              role="menuitem"
              aria-current="page"
              onClick={() => { onClose(); onHome(); }}
              className="w-full h-[78px] flex items-center justify-center bg-[#e9edf2] border-b border-[#d9dee7] hover:bg-[#e1e7ee] transition-colors"
            >
              <img src={dtLogo} alt="Dubai Trade" className="h-[46px] w-auto" />
            </button>
            {CHANNELS.map((c, i) => (
              <div
                key={c.name}
                role="menuitem"
                aria-disabled="true"
                className={`h-[78px] flex items-center justify-center ${i < CHANNELS.length - 1 ? 'border-b border-[#e3e7ee]' : ''}`}
              >
                <img src={c.src} alt={c.name} className="h-[46px] w-auto" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
