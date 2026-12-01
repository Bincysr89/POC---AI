/* Shared service catalogue used by the header "Service Name Search" overlay and the
   Knowledge Hub (Help & Guides) page. `route` is a journey route under /landing/:agent/
   when the prototype has a live screen for the service; otherwise the service opens in
   the Knowledge Hub with that service pre-selected. */

export type ServiceInfo = {
  name: string;
  unit: string;
  route?: string;
};

export const BUSINESS_UNITS = [
  'All Business Units',
  'Dubai Trade',
  'DP World',
  'Dubai Customs',
  'Dubai Municipality',
  'Dubai Police',
] as const;

export const SERVICES: ServiceInfo[] = [
  { name: 'Trade +', unit: 'Dubai Trade', route: 'trade-plus' },
  { name: 'Berth Booking', unit: 'DP World' },
  { name: 'Landing Certificate', unit: 'Dubai Customs' },
  { name: 'Manifest', unit: 'DP World' },
  { name: 'NOC', unit: 'Dubai Police' },
  { name: 'Payments', unit: 'Dubai Trade', route: 'payments' },
  { name: 'Container Request', unit: 'DP World' },
  { name: 'Shipping Services Schedule', unit: 'DP World' },
  { name: 'Integrated Clearance', unit: 'Dubai Customs', route: 'clearance/success' },
  { name: 'Cargo Waves', unit: 'Dubai Trade', route: 'cargo-waves' },
  { name: 'DM Permits', unit: 'Dubai Municipality' },
  { name: 'DM Zadi Permit', unit: 'Dubai Municipality' },
  { name: 'DM Montaji Permit', unit: 'Dubai Municipality' },
  { name: 'DP World Payments', unit: 'DP World' },
  { name: 'Gate Pass', unit: 'DP World' },
  { name: 'Correct Discharge List', unit: 'DP World' },
  { name: 'Certificate of Origin', unit: 'Dubai Customs' },
  { name: 'Customs Declaration', unit: 'Dubai Customs' },
];
