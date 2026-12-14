import type { DiagramSpec } from './types';

export const stdevP: DiagramSpec = {
  title: 'STDEV.P finds 1.41, the population standard deviation of 1 through 5 — dividing by all 5 values',
  formula: '=STDEV.P(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, '1.41'],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the full population: 1, 2, 3, 4, 5 — all 5 values, nothing held out as a separate sample.' },
  ],
  result: { ref: 'C2', note: 'STDEV.P divides the total squared deviation (10) by all 5 values, giving 2, then takes the square root: 1.41. STDEV.S on this exact same data divides by 4 instead (n-1), giving a larger 1.58.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
