import type { DiagramSpec } from './types';

export const avedev: DiagramSpec = {
  title: 'AVEDEV finds 1.2, the average absolute deviation of 1 through 5 from their own mean',
  formula: '=AVEDEV(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, '1.2'],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 1, 2, 3, 4, 5 dataset used on the STDEV.P/STDEV.S/VAR.P/VAR.S pages. The mean is 3.' },
  ],
  result: { ref: 'C2', note: 'AVEDEV averages each value\'s distance from the mean, all taken as positive: |1-3|+|2-3|+|3-3|+|4-3|+|5-3| = 2+1+0+1+2 = 6, divided by 5 values = 1.2. VAR.P on this same data squares those distances before averaging instead of taking their absolute value, giving 2.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
