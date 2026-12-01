/* Sample data + a tiny in-memory store shared by the three Cargo Waves screens
   (Orders → Create Order → Success). The store lives for the SPA session only;
   every screen falls back to sample values when it is empty (e.g. after a reload). */

export type OrderStatus = 'Draft' | 'Pending' | 'Accepted' | 'Completed' | 'Cancelled';
export const ORDER_STATUSES: OrderStatus[] = ['Draft', 'Pending', 'Accepted', 'Completed', 'Cancelled'];

export type Container = { no: string; type: string; imco: string; yard: string };

export type Order = {
  id: string;
  boe: string;
  consignee: string;
  clearingAgent: string;
  pointOfDelivery: string;
  pointOfDischarge: string;
  validity: string;
  status: OrderStatus;
  alarm: boolean;
  terminal: string;
  containers: Container[];
};

const CONTAINERS: Container[] = [
  { no: 'CNT000128', type: '20FT STD ISO0001', imco: '*IMCO Code, IMDG,', yard: 'Yard 42' },
  { no: 'CNT004587', type: '20FT STD ISO0001', imco: '*IMCO Code, IMDG,', yard: 'Yard 42' },
  { no: 'CNT004588', type: '40FT HC ISO0002', imco: '*IMCO Code, IMDG,', yard: 'Yard 42' },
  { no: 'CNT004589', type: '40FT HC ISO0002', imco: '*IMCO Code, IMDG,', yard: 'Yard 43' },
];

const base = {
  consignee: 'CON0001 | Mohmannd Khan',
  clearingAgent: 'CA000125 | Amir Khan',
  pointOfDelivery: 'Jebel Ali Port, Dubai',
  pointOfDischarge: 'Jebel Ali Port, Dubai',
  validity: '10 Nov 2025',
  terminal: '01',
  containers: CONTAINERS,
};

export const ORDERS: Order[] = [
  { ...base, id: 'o125', boe: 'BOEN00125', status: 'Draft', alarm: true },
  { ...base, id: 'o126', boe: 'BOEN00126', status: 'Draft', alarm: true },
  { ...base, id: 'o127', boe: 'BOEN00127', status: 'Draft', alarm: true },
  { ...base, id: 'o128', boe: 'BOEN00128', status: 'Draft', alarm: false },
  { ...base, id: 'o129', boe: 'BOEN00129', status: 'Draft', alarm: false },
  { ...base, id: 'o130', boe: 'BOEN00130', status: 'Draft', alarm: false },
  { ...base, id: 'o131', boe: 'BOEN00131', status: 'Pending', alarm: false, consignee: 'CON0002 | Sara Al Mansoori', terminal: '02' },
  { ...base, id: 'o132', boe: 'BOEN00132', status: 'Pending', alarm: true, consignee: 'CON0003 | Rajesh Menon' },
  { ...base, id: 'o133', boe: 'BOEN00133', status: 'Accepted', alarm: false, consignee: 'CON0002 | Sara Al Mansoori', validity: '14 Nov 2025' },
  { ...base, id: 'o134', boe: 'BOEN00134', status: 'Completed', alarm: false, validity: '28 Oct 2025', terminal: '02' },
  { ...base, id: 'o135', boe: 'BOEN00135', status: 'Completed', alarm: false, consignee: 'CON0003 | Rajesh Menon', validity: '25 Oct 2025' },
  { ...base, id: 'o136', boe: 'BOEN00136', status: 'Cancelled', alarm: false, validity: '20 Oct 2025' },
];

export const CONSIGNEES = Array.from(new Set(ORDERS.map(o => o.consignee)));
export const TERMINALS = ['01', '02'];

export const DESTINATIONS = ['JAFZA North', 'JAFZA South', 'Jebel Ali Port, Dubai', 'Dubai Industrial City', 'Al Quoz Industrial Area'];
export const HAULIERS = [
  'HL0011 | SwiftTrans Logistics',
  'HL0012 | ExpressCargo Solutions',
  'H001 | DP World Logistics',
  'H002 | Galactic Express Transport',
];
export const INTERVALS = ['15', '30', '45', '60'];
export const RETURN_TIMES = ['4 Hrs', '6 Hrs', '8 Hrs', '12 Hrs'];
export const TIME_SLOTS = ['00:00-02:00', '02:00-04:00', '04:00-06:00', '06:00-08:00', '08:00-10:00', '10:00-12:00', '12:00-14:00', '14:00-16:00'];

export type RecRow = { code: string; name: string; rating: string; rate?: number };
export const MARKET_RECS: RecRow[] = [
  { code: 'HL0011', name: 'SwiftTrans Logistics', rating: '4.5', rate: 800 },
  { code: 'HL0012', name: 'ExpressCargo Solutions', rating: '4.0', rate: 600 },
  { code: 'HL0011', name: 'SwiftTrans Logistics', rating: '4.5', rate: 500 },
  { code: 'HL0012', name: 'ExpressCargo Solutions', rating: '4.0', rate: 800 },
  { code: 'HL0011', name: 'SwiftTrans Logistics', rating: '4.5', rate: 800 },
];
export const MY_RECS: RecRow[] = [
  { code: 'HL0011', name: 'SwiftTrans Logistics', rating: '4.5' },
  { code: 'HL0012', name: 'ExpressCargo Solutions', rating: '4.0' },
];
export const recToHaulier = (r: RecRow) => `${r.code} | ${r.name}`;

const MS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** "2025-11-03" → "03 Nov 2025" */
export function fmtLong(iso: string) {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return `${String(d).padStart(2, '0')} ${MS[m - 1]} ${y}`;
}

export type PlacedOrder = {
  orderNo: string;
  orderDate: string;
  dpwRef: string;
  movement: string;
  nominationId: string;
  hauliers: string[];
  containers: { no: string; slot: string }[];
  interval: string;
  yard: string;
  terminal: string;
  destination: string;
};

export const SAMPLE_PLACED: PlacedOrder = {
  orderNo: 'EB000125',
  orderDate: fmtLong(new Date().toISOString().slice(0, 10)),
  dpwRef: 'DP000125',
  movement: 'Import FCL',
  nominationId: 'NM000125',
  hauliers: ['H001 DP World Logistics', 'H002 Galactic Express Transport'],
  containers: [
    { no: 'CNT000125', slot: '03 Nov 2025 | 02:00 - 04:00' },
    { no: 'CNT000126', slot: '03 Nov 2025 | 02:00 - 04:00' },
    { no: 'CNT000127', slot: '03 Nov 2025 | 02:00 - 04:00' },
  ],
  interval: '30',
  yard: 'Yard 42, Dubai',
  terminal: '01',
  destination: 'JAFZA North',
};

/** Session-only store shared across the Cargo Waves screens. */
export const cargoStore: {
  orderId: string | null;
  movement: 'Export' | 'Import';
  draftSaved: boolean;
  placed: PlacedOrder | null;
} = { orderId: null, movement: 'Import', draftSaved: false, placed: null };
