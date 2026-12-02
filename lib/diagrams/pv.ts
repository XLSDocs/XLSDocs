import type { DiagramSpec } from './types';

export const pv: DiagramSpec = {
  title: 'PV discounts 24 future $200 monthly payments at 0.5% monthly into a lump sum of 4512.59 today',
  formula: '=PV(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [
    { width: 70, align: 'right' },
    { width: 70, align: 'right' },
    { width: 80, align: 'right' },
    { width: 30 },
    { width: 100, align: 'right' },
  ],
  rows: [
    ['Rate', 'Nper', 'Pmt', null, 'PV'],
    ['0.5%', 24, -200, null, 4512.59],
  ],
  args: [
    { name: 'rate', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 0.5% — the monthly discount rate (6% annual ÷ 12).' },
    { name: 'nper', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 24 — 24 monthly payments.' },
    { name: 'pmt', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is -200 — $200 paid out each period, negative because it’s cash leaving your pocket.' },
  ],
  result: { ref: 'E2', note: 'PV discounts all 24 future $200 payments back to a single lump sum today — at 0.5% monthly, that stream is worth 4512.59 right now.' },
  arrow: { from: 'C2', to: 'E2' },
};
