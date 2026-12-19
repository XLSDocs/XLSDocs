import type { DiagramSpec } from './types';

export const percentileExc: DiagramSpec = {
  title: 'PERCENTILE.EXC finds 15 at the 25th percentile of 10, 20, 30, 40, 50 — PERCENTILE.INC finds 20 on the same data',
  formula: '=PERCENTILE.EXC(A2:A6, B2)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', 'k', null, 'Result'],
    [10, 0.25, null, 15],
    [20],
    [30],
    [40],
    [50],
  ],
  args: [
    { name: 'array', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 is the same 10, 20, 30, 40, 50 dataset used on the PERCENTILE.INC page.' },
    { name: 'k', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 0.25, the 25th percentile. With 5 values, k must stay strictly between 1/6 (≈0.167) and 5/6 (≈0.833) — 0 and 1 themselves would return #NUM!.' },
  ],
  result: { ref: 'D2', note: 'PERCENTILE.EXC returns 15 — interpolated between the 1st value (10) and 2nd value (20), since the exclusive method never lets k land exactly on an endpoint. PERCENTILE.INC(A2:A6, 0.25) returns 20 instead on this identical data.' },
  arrow: { from: 'B2', to: 'D2' },
};
