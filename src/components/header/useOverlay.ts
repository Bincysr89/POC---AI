import { useEffect } from 'react';

/** Close on Escape and (optionally) lock page scroll while a header overlay is open. */
export function useOverlay(onClose: () => void, lockScroll = true) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    if (lockScroll) document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      if (lockScroll) document.body.style.overflow = prev;
    };
  }, [onClose, lockScroll]);
}

/** Height of the sticky site header — overlays sit directly below it. */
export const HEADER_H = 88;
