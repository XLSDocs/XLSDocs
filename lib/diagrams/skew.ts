import type { DiagramSpec } from './types';

export const skew: DiagramSpec = {
  title: 'SKEW finds 0.8185 — a single high outlier, 9, pulls this dataset’s tail to the right, above its mean',
  formula: '=SKEW(A2:A9)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [2, null, 0.8185],
    [4],
    [4],
    [4],
    [5],
    [5],
    [7],
    [9],
  ],
  args: [
    { name: 'number1', ref: 'A2:A9', color: 'blue', badgeSide: 'left', badgeAt: 'A9', note: 'A2:A9 holds 8 values: 2, 4, 4, 4, 5, 5, 7, 9 — mostly clustered near 4-5, with one higher value, 9, pulling the tail right.' },
  ],
  result: { ref: 'C2', note: 'SKEW finds 0.8185, a positive value showing the distribution is right-skewed — exactly what that single high outlier, 9, produces: a longer tail stretching above the mean (5) than below it. SKEW.P on the same data returns a smaller 0.66, using the population rather than sample form of standard deviation.' },
  arrow: { from: 'A2:A9', to: 'C2' },
};
