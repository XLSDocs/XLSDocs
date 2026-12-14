import type { DiagramSpec } from './types';

export const varS: DiagramSpec = {
  title: 'VAR.S finds 2.5, the sample variance STDEV.S takes the square root of',
  formula: '=VAR.S(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, 2.5],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 5 values STDEV.S and STDEV.P both use.' },
  ],
  result: { ref: 'C2', note: 'VAR.S divides the total squared deviation (10) by 4 (n-1), giving 2.5 — the exact value STDEV.S takes the square root of to get 1.58. VAR.P would divide by all 5 instead, giving 2, whose square root is STDEV.P\'s 1.41.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
