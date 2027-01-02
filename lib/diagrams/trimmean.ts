import type { DiagramSpec } from './types';

export const trimmean: DiagramSpec = {
  title: 'TRIMMEAN excludes the minimum and a 100 outlier, averaging what’s left to 5.5 — far below AVERAGE’s 14.5 on the same 10 values',
  formula: '=TRIMMEAN(A2:A11, 0.2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, 5.5],
    [2],
    [3],
    [4],
    [5],
    [6],
    [7],
    [8],
    [9],
    [100],
  ],
  args: [
    { name: 'array', ref: 'A2:A11', color: 'blue', badgeSide: 'left', badgeAt: 'A11', note: 'A2:A11 holds 10 values: 1 through 9, plus one extreme outlier, 100.' },
  ],
  result: { ref: 'C2', note: 'TRIMMEAN excludes 20% of the 10 values total — 1 from each end, the minimum (1) and the outlier (100) — then averages what’s left, 2 through 9: 5.5. AVERAGE on this exact same data returns 14.5, fully exposed to that single 100 outlier.' },
  arrow: { from: 'A2:A11', to: 'C2' },
};
