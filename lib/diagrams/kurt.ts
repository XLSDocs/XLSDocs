import type { DiagramSpec } from './types';

export const kurt: DiagramSpec = {
  title: 'KURT finds 0.9406 on the same dataset SKEW measures — positive excess kurtosis, since the outlier 9 makes the tails heavier than a normal distribution’s',
  formula: '=KURT(A2:A9)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [2, null, 0.9406],
    [4],
    [4],
    [4],
    [5],
    [5],
    [7],
    [9],
  ],
  args: [
    { name: 'number1', ref: 'A2:A9', color: 'blue', badgeSide: 'left', badgeAt: 'A9', note: 'A2:A9 holds the same 8 values SKEW and SKEW.P measure: 2, 4, 4, 4, 5, 5, 7, 9.' },
  ],
  result: { ref: 'C2', note: 'KURT measures tail weight rather than asymmetry: the single high outlier, 9, pushes the excess kurtosis to 0.9406, above the 0 a normal distribution would score — heavier tails, more prone to extreme values. KURT needs at least 4 data points to compute; this dataset’s 8 values are well above that minimum.' },
  arrow: { from: 'A2:A9', to: 'C2' },
};
