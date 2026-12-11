import type { DiagramSpec } from './types';

export const median: DiagramSpec = {
  title: 'MEDIAN finds 47500 as the typical salary, barely moved by the 250000 outlier that would skew AVERAGE',
  formula: '=MEDIAN(A2:A5)',
  formulaCell: 'C2',
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Salary', null, 'Result'],
    [40000, null, 47500],
    [45000],
    [50000],
    [250000],
  ],
  args: [
    { name: 'number1', ref: 'A2:A5', color: 'blue', badgeSide: 'left', note: 'A2:A5 holds four salaries: 40000, 45000, 50000, and one outlier at 250000.' },
  ],
  result: { ref: 'C2', note: 'MEDIAN sorts the 4 salaries and averages the two middle values, 45000 and 50000, giving 47500 — barely moved by the 250000 outlier. AVERAGE on this same data would be pulled up to 96250, more than double the typical salary.' },
  arrow: { from: 'A2:A5', to: 'C2' },
};
