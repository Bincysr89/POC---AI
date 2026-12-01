/* "Service Name Search" overlay — Figma node 1:18829.
   White panel directly under the 88px header, page behind dimmed + blurred.
   Typing filters the service list; Enter / click opens the service. Esc, ✕ or a
   backdrop click closes. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import closeSrc from '../../assets/header/search/close.svg';
import searchSrc from '../../assets/header/search/search.svg';
import { SERVICES, type ServiceInfo } from './services';
import { HEADER_H, useOverlay } from './useOverlay';

const FONT = "'Dubai', 'Inter', sans-serif";

function Highlight({ text, q }: { text: string; q: string }) {
  const i = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="bg-transparent text-[#1360d2] font-bold">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export default function SearchOverlay({ onClose }: { onClose: () => void }) {
  useOverlay(onClose);
  const navigate = useNavigate();
  const { agent = 'trader' } = useParams<{ agent?: string }>();
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    return t ? SERVICES.filter(s => s.name.toLowerCase().includes(t) || s.unit.toLowerCase().includes(t)) : SERVICES;
  }, [q]);

  useEffect(() => { setActive(0); }, [q]);

  const open = (s: ServiceInfo) => {
    onClose();
    if (s.route) navigate(`/landing/${agent}/${s.route}`);
    else navigate(`/landing/${agent}/knowledge-hub?service=${encodeURIComponent(s.name)}`);
    window.scrollTo(0, 0);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(i => Math.min(i + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(i => Math.max(i - 1, 0)); }
    else if (e.key === 'Enter' && results[active]) { e.preventDefault(); open(results[active]); }
  };

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60]" style={{ top: HEADER_H, fontFamily: FONT }} role="dialog" aria-modal="true" aria-label="Service Name Search">
      {/* Dimmed + blurred page behind */}
      <div className="absolute inset-0 bg-[rgba(14,27,61,0.25)] backdrop-blur-[8px]" onClick={onClose} aria-hidden />

      <div className="relative bg-white px-4 sm:px-[40px] pt-[32px] pb-[56px] shadow-[0px_8px_32px_rgba(0,0,0,0.08)]">
        <button
          onClick={onClose}
          aria-label="Close search"
          className="absolute right-[12px] sm:right-[40px] top-[8px] w-[62px] h-[64px] flex items-center justify-center rounded-full hover:bg-[#f0f4fa]"
        >
          <img src={closeSrc} alt="" width={32} height={32} />
        </button>

        <h2 className="text-center text-[24px] font-medium text-[#0e1b3d] leading-[normal]">Service Name Search</h2>

        <div className="mx-auto mt-[28px] w-full max-w-[801px]">
          <div className="bg-white border border-[#1360d2] rounded-[4px] h-[55px] px-[8px] flex items-center">
            <div className="flex-1 min-w-0 h-full flex items-center p-[4px]">
              <input
                ref={inputRef}
                value={q}
                onChange={e => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search with your service name"
                aria-label="Search with your service name"
                role="combobox"
                aria-expanded="true"
                aria-controls="dt-service-search-results"
                className="w-full bg-transparent outline-none text-[18px] leading-[24px] text-[#060c28] placeholder:text-[#4f5a78]"
              />
            </div>
            <button
              onClick={() => results[active] && open(results[active])}
              aria-label="Search"
              className="size-[48px] flex items-center justify-center rounded-full hover:bg-[#f0f4fa] flex-shrink-0"
            >
              <img src={searchSrc} alt="" width={24} height={24} />
            </button>
          </div>

          <ul id="dt-service-search-results" role="listbox" className="mt-[12px] max-h-[min(360px,calc(100vh-320px))] overflow-y-auto rounded-[4px] border border-[#e6eaf2] bg-white">
            {results.length === 0 && (
              <li className="px-[16px] py-[14px] text-[16px] text-[#4f5a78]">No services match “{q}”.</li>
            )}
            {results.map((s, i) => (
              <li key={s.name} role="option" aria-selected={i === active}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onClick={() => open(s)}
                  className={`w-full flex items-center justify-between gap-[12px] px-[16px] py-[12px] text-left border-b border-[#f0f2f7] last:border-b-0 ${i === active ? 'bg-[#f0f5fd]' : 'bg-white'}`}
                >
                  <span className="flex items-center gap-[12px] min-w-0">
                    <img src={searchSrc} alt="" width={18} height={18} className="opacity-60 flex-shrink-0" />
                    <span className="text-[16px] text-[#060c28] truncate"><Highlight text={s.name} q={q.trim()} /></span>
                  </span>
                  <span className="text-[14px] text-[#4f5a78] whitespace-nowrap">{s.unit}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
