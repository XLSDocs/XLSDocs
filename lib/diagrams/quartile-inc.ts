import type { DiagramSpec } from './types';

export const quartileInc: DiagramSpec = {
  title: 'QUARTILE.INC finds 20, the 1st quartile (25th percentile) of 10, 20, 30, 40, 50',
  formula: '=QUARTILE.INC(A2:A6, B2)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', 'quart', null, 'Result'],
    [10, 1, null, 20],
    [20],
    [30],
    [40],
    [50],
  ],
  args: [
    { name: 'array', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 10, 20, 30, 40, 50 dataset used on the PERCENTILE.INC page.' },
    { name: 'quart', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 1, asking for the 1st quartile (the 25th percentile).' },
  ],
  result: { ref: 'D2', note: 'QUARTILE.INC(A2:A6, 1) returns 20 — identical to PERCENTILE.INC(A2:A6, 0.25) on the same data. quart runs 0 (minimum, 10) through 4 (maximum, 50); 2 is the median.' },
  arrow: { from: 'B2', to: 'D2' },
};
