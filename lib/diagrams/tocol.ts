import type { DiagramSpec } from './types';

export const tocol: DiagramSpec = {
  title: 'TOCOL flattens the 2×2 grid A1:B2 into a single column, reading left-to-right then down by default',
  formula: '=TOCOL(A1:B2)',
  formulaCell: 'D1',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 50, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }],
  rows: [
    [10, 30, null, 10],
    [20, 40, null, 30],
    [null, null, null, 20],
    [null, null, null, 40],
  ],
  args: [
    { name: 'array', ref: 'A1:B2', color: 'blue', badgeSide: 'left', note: 'A1:B2 is a 2×2 grid: 10 and 30 in row 1, 20 and 40 in row 2.' },
  ],
  result: { ref: 'D1:D4', note: 'scan_by_column defaults to FALSE, reading left-to-right within each row before moving down: 10, 30, 20, 40. Setting scan_by_column to TRUE instead reads top-to-bottom within each column first: 10, 20, 30, 40.' },
  arrow: { from: 'A1:B2', to: 'D1:D4' },
};
