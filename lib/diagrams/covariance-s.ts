import type { DiagramSpec } from './types';

export const covarianceS: DiagramSpec = {
  title: 'COVARIANCE.S finds 2.0 — always a bit larger than COVARIANCE.P\u2019s 1.3333 on the same data',
  formula: '=COVARIANCE.S(A2:A4, B2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, 2],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'array1', ref: 'A2:A4', color: 'blue', badgeSide: 'left', badgeAt: 'A4', note: 'A2:A4 holds 1, 2, 3 \u2014 the exact same X values COVARIANCE.P, CORREL, SLOPE, and INTERCEPT all use.' },
    { name: 'array2', ref: 'B2:B4', color: 'red', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 2, 4, 6 \u2014 exactly double each X value, the same perfect-correlation Y data.' },
  ],
  result: {
    ref: 'D2',
    note: 'COVARIANCE.S returns 2.0 \u2014 the same sum of cross-deviations (4) that COVARIANCE.P uses, but divided by n\u22121 (2) instead of n (3), the same sample-vs-population adjustment VAR.S makes over VAR.P. Use COVARIANCE.S when this data is a sample representing a larger population; use COVARIANCE.P when it\u2019s the entire population.',
  },
  arrow: { from: 'B2:B4', to: 'D2' },
};
