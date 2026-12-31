import type { DiagramSpec } from './types';

export const sumxmy2: DiagramSpec = {
  title: 'SUMXMY2 finds 22 \u2014 the sum of (x\u2212y)\u00b2 across each paired row',
  formula: '=SUMXMY2(A2:A4, B2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [3, 1, null, 22],
    [5, 2],
    [7, 4],
  ],
  args: [
    { name: 'array_x', ref: 'A2:A4', color: 'blue', badgeSide: 'left', badgeAt: 'A4', note: 'A2:A4 holds 3, 5, 7 \u2014 the exact same values SUMX2MY2 and SUMX2PY2 use.' },
    { name: 'array_y', ref: 'B2:B4', color: 'red', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 1, 2, 4, each paired with the X value on its own row.' },
  ],
  result: {
    ref: 'D2',
    note: 'SUMXMY2 returns 22: (3\u22121)\u00b2+(5\u22122)\u00b2+(7\u22124)\u00b2 = 4+9+9 = 22. It subtracts each pair first and squares the difference \u2014 a different (and usually much smaller) result than SUMX2MY2, which squares each value before subtracting (62 on this same data), or SUMX2PY2, which adds the squares (104).',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
