import type { DiagramSpec } from './types';

export const rsq: DiagramSpec = {
  title: 'RSQ finds 1.00 \u2014 CORREL\u2019s own 1.00 squared, confirming a perfect linear fit',
  formula: '=RSQ(B2:B4, A2:A4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, 1],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'known_ys', ref: 'B2:B4', color: 'blue', badgeSide: 'left', badgeAt: 'B4', note: 'known_ys comes FIRST \u2014 B2:B4 holds 2, 4, 6, the Y values, even though Y sits in the 2nd column.' },
    { name: 'known_xs', ref: 'A2:A4', color: 'red', badgeSide: 'left', badgeAt: 'A4', note: 'known_xs comes second \u2014 A2:A4 holds 1, 2, 3, the X values, the same reversed order SLOPE and INTERCEPT use.' },
  ],
  result: {
    ref: 'D2',
    note: 'RSQ returns 1.00 (shown as 1) \u2014 exactly CORREL\u2019s own 1.00 squared, since every point sits precisely on SLOPE\u2019s line (Y=2X+0). A weaker relationship would give a value between 0 and 1; RSQ can never be negative, unlike CORREL.',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
