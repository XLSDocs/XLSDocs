import type { DiagramSpec } from './types';

export const ipmt: DiagramSpec = {
  title: "IPMT finds the interest portion of month 1's payment: -50.00 of PMT's -304.22",
  formula: '=IPMT(A2/12, B2, C2, D2)',
  formulaCell: 'F2',
  columns: [
    { width: 60, align: 'right' },
    { width: 40, align: 'right' },
    { width: 60, align: 'right' },
    { width: 80, align: 'right' },
    { width: 30 },
    { width: 90, align: 'right' },
  ],
  rows: [
    ['Rate', 'Per', 'Nper', 'PV', null, 'Result'],
    ['6%', 1, 36, 10000, null, -50],
  ],
  args: [
    { name: 'rate', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 6%, the same annual rate PMT uses — divided by 12 for the monthly rate.' },
    { name: 'per', ref: 'B2', color: 'amber', badgeSide: 'left', note: 'B2 is 1 — this looks at only the first of the 36 monthly payments.' },
    { name: 'nper', ref: 'C2', color: 'red', badgeSide: 'left', note: 'C2 is 36 — the same total number of payments.' },
    { name: 'pv', ref: 'D2', color: 'purple', badgeSide: 'left', note: 'D2 is the same $10,000 loan amount.' },
  ],
  result: { ref: 'F2', note: 'IPMT returns -50.00 — in month 1, the full $10,000 balance has accrued one month of 0.5% interest (10,000 × 0.5% = 50), none of it paid down yet. PPMT finds the other -254.22, and the two always add up to PMT\'s full -304.22.' },
  arrow: { from: 'D2', to: 'F2' },
};
