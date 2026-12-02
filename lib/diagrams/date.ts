import type { DiagramSpec } from './types';

export const date: DiagramSpec = {
  title: 'DATE rolls month 13 over into the next year instead of rejecting it, landing on 2027-01-01',
  formula: '=DATE(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [{ width: 80, align: 'right' }, { width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 100 }],
  rows: [
    ['Year', 'Month', 'Day', null, 'Result'],
    [2026, 13, 1, null, '2027-01-01'],
  ],
  args: [
    { name: 'year', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 2026.' },
    { name: 'month', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 13 — one more than December’s 12.' },
    { name: 'day', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is 1.' },
  ],
  result: { ref: 'E2', note: 'DATE doesn’t reject an out-of-range month — it rolls over instead: month 13 overflows into the next year, landing on 2027-01-01.' },
  arrow: { from: 'C2', to: 'E2' },
};
