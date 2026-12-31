import type { DiagramSpec } from './types';

export const covarianceP: DiagramSpec = {
  title: 'COVARIANCE.P finds 1.3333 \u2014 the un-normalized building block behind CORREL\u2019s own 1.00',
  formula: '=COVARIANCE.P(A2:A4, B2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, '1.3333'],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'array1', ref: 'A2:A4', color: 'blue', badgeSide: 'left', badgeAt: 'A4', note: 'A2:A4 holds 1, 2, 3 \u2014 the exact same X values CORREL, SLOPE, and INTERCEPT all use.' },
    { name: 'array2', ref: 'B2:B4', color: 'red', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 2, 4, 6 \u2014 exactly double each X value, the same perfect-correlation Y data.' },
  ],
  result: {
    ref: 'D2',
    note: 'COVARIANCE.P returns 1.3333 \u2014 positive, confirming X and Y rise together. Dividing it by STDEV.P(X)\u00d7STDEV.P(Y) (0.8165\u00d71.6330) gives exactly 1.00 \u2014 CORREL\u2019s own result on this identical data. COVARIANCE.P is the raw, unnormalized number CORREL is built from.',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
