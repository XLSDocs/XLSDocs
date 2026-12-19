import type { DiagramSpec } from './types';

export const quartileExc: DiagramSpec = {
  title: 'QUARTILE.EXC finds 15, the 1st quartile of 10, 20, 30, 40, 50 — QUARTILE.INC finds 20 on the same data',
  formula: '=QUARTILE.EXC(A2:A6, B2)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', 'quart', null, 'Result'],
    [10, 1, null, 15],
    [20],
    [30],
    [40],
    [50],
  ],
  args: [
    { name: 'array', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 is the same 10, 20, 30, 40, 50 dataset used on the QUARTILE.INC and PERCENTILE.INC pages.' },
    { name: 'quart', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 1, asking for the 1st quartile.' },
  ],
  result: { ref: 'D2', note: 'QUARTILE.EXC(A2:A6, 1) returns 15 — identical to PERCENTILE.EXC(A2:A6, 0.25) on the same data. QUARTILE.INC(A2:A6, 1) returns 20 instead, since the inclusive method lets its percentile scale reach the dataset\'s own endpoints and the exclusive method doesn\'t.' },
  arrow: { from: 'B2', to: 'D2' },
};
