import type { DiagramSpec } from './types';

export const pearson: DiagramSpec = {
  title: 'PEARSON finds 1.00 \u2014 CORREL\u2019s legacy name, the identical calculation under the hood',
  formula: '=PEARSON(A2:A4, B2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, 1],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'array1', ref: 'A2:A4', color: 'blue', badgeSide: 'left', badgeAt: 'A4', note: 'A2:A4 holds 1, 2, 3 \u2014 the exact same X values CORREL uses.' },
    { name: 'array2', ref: 'B2:B4', color: 'red', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 2, 4, 6 \u2014 exactly double each X value, the same perfect-correlation Y data.' },
  ],
  result: {
    ref: 'D2',
    note: 'PEARSON returns 1.00 (shown as 1) \u2014 exactly CORREL\u2019s own result on this identical data, since PEARSON and CORREL compute the same Pearson correlation coefficient. PEARSON is kept only for compatibility with older workbooks; CORREL is the name Microsoft recommends for new formulas.',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
