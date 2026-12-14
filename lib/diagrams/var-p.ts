import type { DiagramSpec } from './types';

export const varP: DiagramSpec = {
  title: 'VAR.P finds 2, the population variance STDEV.P takes the square root of',
  formula: '=VAR.P(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, 2],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 5 values STDEV.P, STDEV.S, and VAR.S all use.' },
  ],
  result: { ref: 'C2', note: "VAR.P divides the total squared deviation (10) by all 5 values, giving 2 — the exact value STDEV.P takes the square root of to get 1.41. VAR.S divides by 4 instead (n-1), giving a larger 2.5, whose square root is STDEV.S's 1.58." },
  arrow: { from: 'A2:A6', to: 'C2' },
};
