import type { DiagramSpec } from './types';

export const pmt: DiagramSpec = {
  title: 'PMT turns a $10,000 loan at 6% annual over 36 months into a payment of -304.22',
  formula: '=PMT(A2/12, B2, C2)',
  formulaCell: 'E2',
  columns: [
    { width: 70, align: 'right' },
    { width: 70, align: 'right' },
    { width: 90, align: 'right' },
    { width: 30 },
    { width: 90, align: 'right' },
  ],
  rows: [
    ['Rate', 'Nper', 'PV', null, 'Payment'],
    ['6%', 36, 10000, null, -304.22],
  ],
  args: [
    { name: 'rate', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 6%, the annual rate — divided by 12 for the monthly rate PMT needs.' },
    { name: 'nper', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 36 — the number of monthly payments (3 years).' },
    { name: 'pv', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is the $10,000 loan amount being paid off.' },
  ],
  result: { ref: 'E2', note: 'Amortizing $10,000 over 36 months at a 0.5% monthly rate (6% ÷ 12) gives a payment of -304.22 — negative because it’s cash paid out, not received.' },
  arrow: { from: 'C2', to: 'E2' },
};
