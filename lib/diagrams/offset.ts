import type { DiagramSpec } from './types';

export const offset: DiagramSpec = {
  title: 'OFFSET starts at A1, shifts 2 rows down and 1 column right to land on B3 (60)',
  formula: '=OFFSET(A1, 2, 1)',
  formulaCell: 'D1',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    [10, 20, null, 60],
    [30, 40],
    [50, 60],
    [70, 80],
  ],
  args: [
    { name: 'reference', ref: 'A1', color: 'blue', badgeSide: 'left', note: 'A1 is the starting point OFFSET counts from.' },
  ],
  match: 'B3',
  result: { ref: 'D1', note: '2 rows down and 1 column right from A1 lands on B3. OFFSET returns that cell’s value, 60, into D1.' },
  arrow: { from: 'B3', to: 'D1' },
};
