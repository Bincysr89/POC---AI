/* Notifications dropdown — Figma node 1:12335 (frame "Notification" 1:12575).
   Panel at the top-right under the bell; page behind dimmed. Outside click / Esc closes.
   "Renew" and ✓ / ✗ mark the item handled; clicking an item marks it read. The unread
   count is shared with the bell badge through a tiny module store. */
import { useEffect, useState, useSyncExternalStore } from 'react';
import settingsSrc from '../../assets/header/notif/settings.svg';
import expandSrc from '../../assets/header/notif/open-in-full.svg';
import dotSrc from '../../assets/header/notif/dot.svg';
import renewSrc from '../../assets/header/notif/auto-renewal.svg';
import checkSrc from '../../assets/header/notif/check-circle.svg';
import cancelSrc from '../../assets/header/notif/cancel.svg';
import { HEADER_H } from './useOverlay';

const FONT = "'Dubai', 'Inter', sans-serif";

type Action = 'renew' | 'decide' | undefined;
type Status = 'renewed' | 'accepted' | 'rejected' | undefined;
type Note = { id: number; title: string; text: string; time: string; unread: boolean; action?: Action; status?: Status };

/* ── store ─────────────────────────────────────────────────────────── */
let notes: Note[] = [
  { id: 1, title: 'Annual Subscription', text: 'Your annual subscription is going to expire on 12th July 2024. Please kindly renew.', time: 'Just Now', unread: true, action: 'renew' },
  { id: 2, title: 'Annual Subscription', text: 'Your annual subscription is going to expire on 12th July 2024. Please kindly renew.', time: 'Just Now', unread: true, action: 'decide' },
  { id: 3, title: 'Declaration Approved', text: 'Import declaration 101-24-0457812 has been approved by Dubai Customs.', time: '5h ago', unread: true },
  { id: 4, title: 'Delivery Order Issued', text: 'DDO for BL MEDU8841207 is ready. You can now book a Cargo Waves slot.', time: 'Today, 9:00 PM', unread: true },
  { id: 5, title: 'Payment Received', text: 'Payment for invoice INV-208841 was received successfully.', time: '6hr ago', unread: false },
  { id: 6, title: 'Berth Booking Updated', text: 'Vessel MSC AURORA berthing window moved to 14:00 – 22:00.', time: 'Today, 9:00 PM', unread: true },
  { id: 7, title: 'Profile Reminder', text: 'Please update the UBO form details as required by the relevant authorities.', time: 'Today, 9:00 PM', unread: false },
];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());
const subscribe = (l: () => void) => { listeners.add(l); return () => { listeners.delete(l); }; };
const update = (fn: (n: Note[]) => Note[]) => { notes = fn(notes); emit(); };

export function useNotifications() {
  return useSyncExternalStore(subscribe, () => notes);
}
export function useUnreadCount() {
  return useSyncExternalStore(subscribe, () => notes.filter(n => n.unread).length);
}

/* ── panel ─────────────────────────────────────────────────────────── */
const STATUS_LABEL: Record<NonNullable<Status>, { text: string; color: string }> = {
  renewed: { text: 'Renewal requested', color: '#007a1c' },
  accepted: { text: 'Accepted', color: '#007a1c' },
  rejected: { text: 'Rejected', color: '#dc3545' },
};

export default function NotificationsPanel({ onClose }: { onClose: () => void }) {
  const items = useNotifications();
  const [expanded, setExpanded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [unreadOnly, setUnreadOnly] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const markRead = (id: number) => update(ns => ns.map(n => (n.id === id ? { ...n, unread: false } : n)));
  const setStatus = (id: number, status: Status) => update(ns => ns.map(n => (n.id === id ? { ...n, unread: false, status } : n)));
  const markAllRead = () => { update(ns => ns.map(n => ({ ...n, unread: false }))); setMenuOpen(false); };

  const shown = unreadOnly ? items.filter(n => n.unread) : items;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60]" style={{ top: HEADER_H, fontFamily: FONT }}>
      {/* Outside click closes */}
      <div className="absolute inset-0 bg-[rgba(14,27,61,0.5)]" onClick={onClose} aria-hidden />

      <div
        role="dialog"
        aria-label="Notifications"
        className={`absolute right-[12px] sm:right-[25px] top-[19px] bg-white border border-[#ddd] rounded-[8px] px-[12px] flex flex-col overflow-hidden transition-[width,height] ${
          expanded ? 'w-[min(760px,calc(100vw-24px))] h-[calc(100%-38px)]' : 'w-[min(476px,calc(100vw-24px))] h-[min(600px,calc(100%-38px))]'
        }`}
      >
        {/* Header */}
        <div className="relative bg-white border-b border-[#ddd] flex items-center justify-between px-[16px] py-[22px] flex-shrink-0">
          <h2 className="text-[20px] font-bold leading-[24px] text-[#181818]">Notifications</h2>
          <div className="flex items-center gap-[16px]">
            <button onClick={() => setMenuOpen(v => !v)} aria-label="Notification settings" aria-expanded={menuOpen} className="size-[24px] hover:opacity-70">
              <img src={settingsSrc} alt="" width={24} height={24} />
            </button>
            <button onClick={() => setExpanded(v => !v)} aria-label={expanded ? 'Collapse notifications' : 'Expand notifications'} className="size-[24px] hover:opacity-70">
              <img src={expandSrc} alt="" width={24} height={24} className={expanded ? 'rotate-180' : ''} />
            </button>
          </div>
          {menuOpen && (
            <div className="absolute right-[12px] top-[60px] z-10 bg-white border border-[#e6eaf2] rounded-[8px] py-[6px] shadow-[0px_4px_20px_rgba(0,0,0,0.12)] min-w-[220px]">
              <button onClick={markAllRead} className="w-full text-left px-[14px] py-[8px] text-[14px] text-[#060c28] hover:bg-[#f0f5fd]">Mark all as read</button>
              <label className="flex items-center gap-[8px] px-[14px] py-[8px] text-[14px] text-[#060c28] hover:bg-[#f0f5fd] cursor-pointer">
                <input type="checkbox" checked={unreadOnly} onChange={e => setUnreadOnly(e.target.checked)} className="accent-[#1360d2]" />
                Show unread only
              </label>
            </div>
          )}
        </div>

        {/* List */}
        <div className="flex-1 min-h-0 overflow-y-auto">
          {shown.length === 0 && <p className="p-[24px] text-center text-[14px] text-[#4f5a78]">You’re all caught up.</p>}
          {shown.map(n => (
            <div
              key={n.id}
              onClick={() => markRead(n.id)}
              className={`border-b border-[#ddd] flex gap-[8px] items-start p-[16px] cursor-pointer hover:bg-[#f8fafd] ${n.status ? 'opacity-80' : ''}`}
            >
              <div className="self-stretch px-[6px] py-[9px] w-[20px] flex-shrink-0">
                {n.unread && <img src={dotSrc} alt="Unread" width={8} height={8} />}
              </div>
              <div className="flex-1 min-w-0 flex flex-col gap-[8px]">
                <div className="flex flex-col gap-[4px]">
                  <p className="text-[16px] font-bold leading-[24px] text-[#0e1b3d]">{n.title}</p>
                  <p className="text-[14px] leading-[24px] text-[#4f5a78]">{n.text}</p>
                </div>
                <p className="text-[14px] font-medium leading-[24px] text-[#051937]">{n.time}</p>
              </div>

              {n.status ? (
                <div className="self-center pl-[6px] flex items-center gap-[6px] text-[14px] font-medium whitespace-nowrap" style={{ color: STATUS_LABEL[n.status].color }}>
                  {n.status === 'rejected'
                    ? <img src={cancelSrc} alt="" width={20} height={20} />
                    : <img src={checkSrc} alt="" width={20} height={20} />}
                  {STATUS_LABEL[n.status].text}
                </div>
              ) : n.action === 'renew' ? (
                <div className="self-stretch flex flex-col justify-center pl-[6px] py-[9px]">
                  <button
                    onClick={e => { e.stopPropagation(); setStatus(n.id, 'renewed'); }}
                    className="h-[40px] p-[12px] rounded-[4px] bg-[#051937] hover:bg-[#0e1b3d] flex items-center gap-[4px] text-white text-[16px] font-medium"
                  >
                    <img src={renewSrc} alt="" width={17} height={17} />
                    Renew
                  </button>
                </div>
              ) : n.action === 'decide' ? (
                <div className="self-stretch flex items-center gap-[8px] pl-[6px] py-[9px]">
                  <button onClick={e => { e.stopPropagation(); setStatus(n.id, 'accepted'); }} aria-label="Accept" className="size-[32px] rounded-full hover:bg-[#e8f6ec]">
                    <img src={checkSrc} alt="" width={32} height={32} />
                  </button>
                  <button onClick={e => { e.stopPropagation(); setStatus(n.id, 'rejected'); }} aria-label="Reject" className="size-[32px] rounded-full hover:bg-[#fdecee]">
                    <img src={cancelSrc} alt="" width={32} height={32} />
                  </button>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
