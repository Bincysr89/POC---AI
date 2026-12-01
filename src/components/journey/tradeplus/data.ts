/* Trade + (Digital Delivery Order) mock data — Figma "Manifest List View" (8:16634) + card view (8:17591). */

export type DdoStatus = 'Successful' | 'Rejected' | 'Draft' | 'Pending';

export type DdoRow = {
  id: string;
  doRef: string;
  bol: string;
  requestParty: string;
  requestedDate: string;
  completedDate: string;
  pendingWith: string;
  doNoc: string;
  status: DdoStatus;
  statusRemark: string;
  /* Card-view fields */
  mainAgent: string;
  manifestDate: string;
  splitNocDate: string;
  splitNocValidity: string;
  instNo: string;
  ackNo: string;
  mrn: string;
  splitNoc: string;
};

/* The eight rows exactly as drawn in Figma; the rest of the pages cycle through them. */
const BASE: Omit<DdoRow, 'id'>[] = [
  { doRef: '823177', bol: '337788', requestParty: 'A539-APL CO.P TE. LTD', requestedDate: '06/07/2024 11:34', completedDate: '06/07/2024 11:34', pendingWith: 'A539-APL CO.P TE. LTD', doNoc: '9809876', status: 'Successful', statusRemark: 'Active' },
  { doRef: '823177', bol: 'B123456', requestParty: 'A539-APL CO.P TE. LTD', requestedDate: '06/07/2024 11:34', completedDate: '06/07/2024 11:34', pendingWith: '-', doNoc: '-', status: 'Rejected', statusRemark: 'Cancelled' },
  { doRef: '823177', bol: 'C123456', requestParty: 'A539-APL CO.P TE. LTD', requestedDate: '06/07/2024 11:34', completedDate: '06/07/2024 11:34', pendingWith: '-', doNoc: '-', status: 'Rejected', statusRemark: 'Cancelled' },
  { doRef: '823177', bol: '-', requestParty: 'A5205-ARABUILD LLC', requestedDate: '02/07/2024 10:15', completedDate: '02/07/2024 10:15', pendingWith: '-', doNoc: '-', status: 'Draft', statusRemark: '-' },
  { doRef: '823177', bol: 'E123456', requestParty: 'A5205-ARABUILD LLC', requestedDate: '02/07/2024 10:15', completedDate: '02/07/2024 10:15', pendingWith: '-', doNoc: '9809876', status: 'Successful', statusRemark: 'Active' },
  { doRef: '823177', bol: 'F123456', requestParty: 'A5205-ARABUILD LLC', requestedDate: '02/07/2024 10:15', completedDate: '02/07/2024 10:15', pendingWith: '-', doNoc: '9809876', status: 'Successful', statusRemark: 'Active' },
  { doRef: '823177', bol: 'G123456', requestParty: 'A5205-ARABUILD LLC', requestedDate: '02/07/2024 10:15', completedDate: '02/07/2024 10:15', pendingWith: '-', doNoc: '-', status: 'Rejected', statusRemark: 'Cancelled' },
  { doRef: '823177', bol: 'H123456', requestParty: 'A5205-ARABUILD LLC', requestedDate: '02/07/2024 10:15', completedDate: '02/07/2024 10:15', pendingWith: '-', doNoc: '9809876', status: 'Successful', statusRemark: 'Active' },
].map((r) => ({
  ...r,
  status: r.status as DdoStatus,
  mainAgent: '180-Kunoon',
  manifestDate: '02/03/2024, 18:04',
  splitNocDate: '02/03/2024, 18:04',
  splitNocValidity: '02/03/2024, 18:04',
  instNo: 'Issued',
  ackNo: '337788',
  mrn: '337788',
  splitNoc: 'N/A',
}));

/* 7 pages × 8 rows (Figma pagination shows pages 1–7). */
export const DDO_ROWS: DdoRow[] = Array.from({ length: 56 }, (_, i) => {
  const b = BASE[i % BASE.length];
  const page = Math.floor(i / BASE.length);
  return {
    ...b,
    id: `ddo-${i + 1}`,
    doRef: page === 0 ? b.doRef : String(823177 + page * 11 + (i % BASE.length)),
    /* Card view in Figma shows DDOs that are still Pending with the agent */
    status: page === 3 && i % 3 === 0 ? 'Pending' : b.status,
  };
});

export const STATUS_STYLE: Record<DdoStatus, { bg: string; color: string }> = {
  Successful: { bg: 'rgba(40,167,69,0.08)', color: '#28a745' },
  Rejected: { bg: 'rgba(220,53,69,0.08)', color: '#dc3545' },
  Draft: { bg: '#fff4da', color: '#d1990a' },
  Pending: { bg: 'rgba(255,192,32,0.08)', color: '#ffc020' },
};

export const SEARCH_FIELDS = ['BOL No.', 'DO Reference No.', 'DO/NOC Number'] as const;
export type SearchField = (typeof SEARCH_FIELDS)[number];

export const STATUS_OPTIONS = ['All', 'Successful', 'Rejected', 'Draft', 'Pending'] as const;
export type StatusFilter = (typeof STATUS_OPTIONS)[number];

/* Sample values used when the user starts a journey with blank fields (no blocking validation). */
export const DDO_SAMPLE = { shippingAgent: 'A539-APL CO.PTE. LTD', bol: '337788', noc: '9809876' };
