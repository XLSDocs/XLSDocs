import type { DiagramSpec } from './types';

export const percentileInc: DiagramSpec = {
  title: 'PERCENTILE.INC finds 20, the value at the 25th percentile of 10, 20, 30, 40, 50',
  formula: '=PERCENTILE.INC(A2:A6, B2)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', 'k', null, 'Result'],
    [10, 0.25, null, 20],
    [20],
    [30],
    [40],
    [50],
  ],
  args: [
    { name: 'array', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds 10, 20, 30, 40, 50 in sorted order — PERCENTILE.INC requires ascending order.' },
    { name: 'k', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 0.25, the 25th percentile.' },
  ],
  result: { ref: 'D2', note: 'With 5 values, the 25th percentile lands exactly on the 2nd value, 20 — PERCENTILE.INC includes the full 0-to-1 range, so k=0 would return the minimum (10) and k=1 the maximum (50).' },
  arrow: { from: 'B2', to: 'D2' },
};
