import type { DiagramSpec } from './types';

export const sequence: DiagramSpec = {
  title: 'SEQUENCE spills a 3×2 grid starting at 10 and stepping by 5, with no source data needed',
  formula: '=SEQUENCE(3, 2, 10, 5)',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }],
  rows: [
    [10, 15],
    [20, 25],
    [30, 35],
  ],
  args: [],
  result: { ref: 'A1:B3', note: 'rows=3, columns=2, start=10, step=5 — SEQUENCE fills the grid row by row with no source data to point at: 10, 15, 20, 25, 30, 35.' },
};
