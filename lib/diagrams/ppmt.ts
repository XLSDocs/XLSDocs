import type { DiagramSpec } from './types';

export const ppmt: DiagramSpec = {
  title: 'PPMT finds the principal portion of that same payment: -254.22, so IPMT + PPMT = PMT',
  formula: '=PPMT(A2/12, B2, C2, D2)',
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
    ['6%', 1, 36, 10000, null, -254.22],
  ],
  args: [
    { name: 'rate', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 6%, the same annual rate IPMT and PMT use — divided by 12 for the monthly rate.' },
    { name: 'per', ref: 'B2', color: 'amber', badgeSide: 'left', note: 'B2 is 1 — the same first payment IPMT just looked at.' },
    { name: 'nper', ref: 'C2', color: 'red', badgeSide: 'left', note: 'C2 is 36 — the same total number of payments.' },
    { name: 'pv', ref: 'D2', color: 'purple', badgeSide: 'left', note: 'D2 is the same $10,000 loan amount.' },
  ],
  result: { ref: 'F2', note: 'PPMT returns -254.22, the part of month 1\'s payment that actually reduces the balance. Add it to IPMT\'s -50.00 interest and you get -304.22 — the exact payment PMT returns on its own page, split into interest and principal.' },
  arrow: { from: 'D2', to: 'F2' },
};
