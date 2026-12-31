import type { DiagramSpec } from './types';

export const mdeterm: DiagramSpec = {
  title: 'MDETERM finds 10, the determinant of this 2\u00d72 matrix \u2014 a nonzero result means it can be inverted',
  formula: '=MDETERM(A1:B2)',
  formulaCell: 'D1',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    [4, 7, null, 10],
    [2, 6],
  ],
  args: [
    { name: 'array', ref: 'A1:B2', color: 'blue', badgeSide: 'left', badgeAt: 'B2', note: 'A1:B2 holds the 2\u00d72 matrix [[4,7],[2,6]] \u2014 the same matrix MINVERSE and MMULT use.' },
  ],
  result: {
    ref: 'D1',
    note: 'MDETERM returns 10: (4\u00d76)\u2212(7\u00d72) = 24\u221214 = 10. Since this isn\u2019t 0, the matrix has a real inverse \u2014 MINVERSE can find it.',
  },
  arrow: { from: 'A1:B2', to: 'D1' },
};
