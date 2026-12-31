import type { DiagramSpec } from './types';

export const minverse: DiagramSpec = {
  title: 'MINVERSE spills this matrix\u2019s inverse across 4 cells \u2014 MDETERM already confirmed it exists',
  formula: '=MINVERSE(A1:B2)',
  formulaCell: 'D1',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }, { width: 80, align: 'right' }],
  rows: [
    [4, 7, null, '0.6', '-0.7'],
    [2, 6, null, '-0.2', '0.4'],
  ],
  args: [
    { name: 'array', ref: 'A1:B2', color: 'blue', badgeSide: 'left', badgeAt: 'B2', note: 'A1:B2 holds the exact same matrix MDETERM found a determinant of 10 for.' },
  ],
  result: {
    ref: 'D1:E2',
    note: 'MINVERSE spills [[0.6,\u22120.7],[\u22120.2,0.4]] \u2014 the one matrix that, multiplied by the original, produces the identity matrix. Since MDETERM(A1:B2)=10 isn\u2019t 0, this inverse genuinely exists; a determinant of 0 would make MINVERSE return #NUM! instead. MMULT confirms this result is correct.',
  },
  arrow: { from: 'A1:B2', to: 'D1:E2' },
};
