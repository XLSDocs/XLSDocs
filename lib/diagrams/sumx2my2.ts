import type { DiagramSpec } from './types';

export const sumx2my2: DiagramSpec = {
  title: 'SUMX2MY2 finds 62 \u2014 the sum of x\u00b2\u2212y\u00b2 across each paired row',
  formula: '=SUMX2MY2(A2:A4, B2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [3, 1, null, 62],
    [5, 2],
    [7, 4],
  ],
  args: [
    { name: 'array_x', ref: 'A2:A4', color: 'blue', badgeSide: 'left', badgeAt: 'A4', note: 'A2:A4 holds 3, 5, 7.' },
    { name: 'array_y', ref: 'B2:B4', color: 'red', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 1, 2, 4, each paired with the X value on its own row.' },
  ],
  result: {
    ref: 'D2',
    note: 'SUMX2MY2 returns 62: (3\u00b2\u22121\u00b2)+(5\u00b2\u22122\u00b2)+(7\u00b2\u22124\u00b2) = 8+21+33 = 62. On this identical data, SUMX2PY2 adds the squares instead of subtracting them (104), and SUMXMY2 squares the difference of each pair instead of the difference of the squares (22).',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
