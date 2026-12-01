/* Figma pagination (8:16891 "Result | 1 - 8 | 8 ▾" + 8:16877 page pill). */
import { useState } from 'react';
import { FONT } from '../shell';
import { TP } from './assets';
import { useOutsideClose } from './ui';

export function TradePagination({ page, pageSize, total, onPage, onPageSize, sizes = [4, 8, 12, 16] }: {
  page: number; pageSize: number; total: number; onPage: (p: number) => void; onPageSize: (n: number) => void; sizes?: number[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useOutsideClose<HTMLDivElement>(open, () => setOpen(false));
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, total);

  return (
    <div className="flex items-center justify-end gap-[20px] flex-wrap" style={{ fontFamily: FONT }}>
      <div className="flex items-center gap-[20px]">
        <span className="text-[14px] font-medium text-[#111838]">Result</span>
        <div ref={ref} className="relative h-[48px] flex bg-white border border-[#d5ddfb] rounded-[10px]">
          <span className="w-[82px] flex items-center pl-[15px] text-[14px] font-medium text-[#4f5a78] whitespace-nowrap">{start} - {end}</span>
          <button
            type="button"
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label="Results per page"
            onClick={() => setOpen((o) => !o)}
            className="w-[80px] -my-px -mr-px border border-[#d5ddfb] rounded-r-[10px] bg-white flex items-center justify-between pl-[23px] pr-[9px]"
          >
            <span className="text-[16px] text-[#111838]">{pageSize}</span>
            <img src={TP.pagesizeChevron} alt="" width={20} height={20} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
          </button>
          {open && (
            <ul role="listbox" className="absolute right-0 bottom-[52px] z-[80] w-[80px] bg-white rounded-[8px] py-[4px] shadow-[0px_2px_16px_rgba(0,0,0,0.12)] border border-[#f0f0f5]">
              {sizes.map((n) => (
                <li
                  key={n}
                  role="option"
                  aria-selected={n === pageSize}
                  onClick={() => { onPageSize(n); setOpen(false); }}
                  className={`px-[14px] py-[8px] text-[16px] cursor-pointer hover:bg-[#e2ebf9] hover:text-[#1360d2] ${n === pageSize ? 'bg-[#e2ebf9] text-[#1360d2] font-medium' : 'text-[#111838]'}`}
                >
                  {n}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <nav aria-label="Pagination" className="h-[48px] bg-white rounded-[10px] px-[16px] py-[8px] flex items-center gap-[16px] drop-shadow-[0px_4px_12px_rgba(0,0,0,0.08)]">
        <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPage(page - 1)} className="size-[32px] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed">
          <img src={TP.pagePrev} alt="" width={32} height={32} className="rotate-90" />
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => {
          const active = n === page;
          return (
            <button
              key={n}
              type="button"
              aria-current={active ? 'page' : undefined}
              onClick={() => onPage(n)}
              className={`min-w-[29px] h-[30px] px-[8px] rounded-[50px] flex items-center justify-center text-[16px] font-medium transition-colors ${active ? 'bg-[#1360d2] text-[#f8fafd]' : 'text-[#4f5a78] hover:text-[#1360d2]'}`}
            >
              {n}
            </button>
          );
        })}
        <button type="button" aria-label="Next page" disabled={page >= totalPages} onClick={() => onPage(page + 1)} className="size-[32px] flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed">
          <img src={TP.pageNext} alt="" width={32} height={32} className="-rotate-90" />
        </button>
      </nav>
    </div>
  );
}
