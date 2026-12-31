import type { DiagramSpec } from './types';

export const sumx2py2: DiagramSpec = {
  title: 'SUMX2PY2 finds 104 \u2014 the sum of x\u00b2+y\u00b2 across each paired row',
  formula: '=SUMX2PY2(A2:A4, B2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [3, 1, null, 104],
    [5, 2],
    [7, 4],
  ],
  args: [
    { name: 'array_x', ref: 'A2:A4', color: 'blue', badgeSide: 'left', badgeAt: 'A4', note: 'A2:A4 holds 3, 5, 7 \u2014 the exact same values SUMX2MY2 and SUMXMY2 use.' },
    { name: 'array_y', ref: 'B2:B4', color: 'red', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 1, 2, 4, each paired with the X value on its own row.' },
  ],
  result: {
    ref: 'D2',
    note: 'SUMX2PY2 returns 104: (3\u00b2+1\u00b2)+(5\u00b2+2\u00b2)+(7\u00b2+4\u00b2) = 10+29+65 = 104. On this identical data, SUMX2MY2 subtracts the squares instead of adding them (62), and SUMXMY2 squares the difference of each pair instead (22).',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
