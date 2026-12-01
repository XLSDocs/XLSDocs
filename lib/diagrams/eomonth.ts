import type { DiagramSpec } from './types';

export const eomonth: DiagramSpec = {
  title: 'EOMONTH jumps 5 months past 2027-01-15 and lands on the last day of that month, 2027-06-30',
  formula: '=EOMONTH(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 100 }, { width: 60, align: 'right' }, { width: 30 }, { width: 100 }],
  rows: [
    ['Start', 'Months', null, 'Result'],
    ['2027-01-15', 5, null, '2027-06-30'],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2027-01-15.' },
    { name: 'months', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 5 — shift 5 months forward.' },
  ],
  result: { ref: 'D2', note: 'EOMONTH ignores the day of the month entirely and jumps straight to the last day of the target month — 5 months after January lands in June, whose last day is 2027-06-30.' },
  arrow: { from: 'B2', to: 'D2' },
};
