import type { DiagramSpec } from './types';

export const stdevS: DiagramSpec = {
  title: 'STDEV.S finds 1.58, the sample standard deviation of 1 through 5 — dividing by n-1 instead of n',
  formula: '=STDEV.S(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, '1.58'],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 5 values STDEV.P uses — but here treated as a sample, not the full population.' },
  ],
  result: { ref: 'C2', note: 'STDEV.S divides the total squared deviation (10) by 4 — one less than the 5 values (n-1) — before taking the square root, giving 1.58. STDEV.P on this exact same data divides by all 5 instead, giving a smaller 1.41. VAR.S is the squared value just before that final square root: 2.5.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
