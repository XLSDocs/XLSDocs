import type { DiagramSpec } from './types';

export const fv: DiagramSpec = {
  title: 'FV compounds $200 saved every month at 0.5% monthly for 24 months into a balance of 5086.34',
  formula: '=FV(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [
    { width: 70, align: 'right' },
    { width: 70, align: 'right' },
    { width: 80, align: 'right' },
    { width: 30 },
    { width: 100, align: 'right' },
  ],
  rows: [
    ['Rate', 'Nper', 'Pmt', null, 'FV'],
    ['0.5%', 24, -200, null, 5086.34],
  ],
  args: [
    { name: 'rate', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 0.5% — the monthly rate (6% annual ÷ 12).' },
    { name: 'nper', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 24 — monthly deposits over 2 years.' },
    { name: 'pmt', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is -200 — $200 paid in each period, negative because it’s cash going out of your pocket.' },
  ],
  result: { ref: 'E2', note: 'Compounding $200 saved every month at 0.5% monthly for 24 months grows to 5086.34 — positive because it’s the balance you’ll have, not money paid out.' },
  arrow: { from: 'C2', to: 'E2' },
};
