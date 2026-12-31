import type { DiagramSpec } from './types';

export const steyx: DiagramSpec = {
  title: 'STEYX finds 0 \u2014 every point sits exactly on SLOPE\u2019s regression line, so there\u2019s no prediction error',
  formula: '=STEYX(B2:B4, A2:A4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, 0],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'known_ys', ref: 'B2:B4', color: 'blue', badgeSide: 'left', badgeAt: 'B4', note: 'known_ys comes FIRST \u2014 B2:B4 holds 2, 4, 6, the Y values, even though Y sits in the 2nd column.' },
    { name: 'known_xs', ref: 'A2:A4', color: 'red', badgeSide: 'left', badgeAt: 'A4', note: 'known_xs comes second \u2014 A2:A4 holds 1, 2, 3, the X values, the same reversed order SLOPE and INTERCEPT use.' },
  ],
  result: {
    ref: 'D2',
    note: 'STEYX returns 0 \u2014 every actual Y value lands exactly on SLOPE\u2019s predicted line (Y=2X+0), so there\u2019s zero prediction error. A real dataset rarely fits this cleanly; a larger STEYX means less reliable predictions, expressed in Y\u2019s own units rather than RSQ\u2019s 0-to-1 scale.',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
