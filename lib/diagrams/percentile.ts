import type { DiagramSpec } from './types';

export const percentile: DiagramSpec = {
  title: 'PERCENTILE is the legacy name for PERCENTILE.INC — same sorted list, same 25th-percentile answer',
  formula: '=PERCENTILE(A2:A6, B2)',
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
    { name: 'array', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds 10, 20, 30, 40, 50 — the same sorted list PERCENTILE.INC uses.' },
    { name: 'k', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 0.25, the 25th percentile.' },
  ],
  result: { ref: 'D2', note: 'With 5 values, the 25th percentile lands exactly on the 2nd value, 20 — identical to PERCENTILE.INC on this exact data, since PERCENTILE is just its older name.' },
  arrow: { from: 'B2', to: 'D2' },
};
