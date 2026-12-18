import type { DiagramSpec } from './types';

export const columnsFn: DiagramSpec = {
  title: 'COLUMNS counts 4 columns in A1:D1 — a count, not a position like COLUMN',
  formula: '=COLUMNS(A1:D1)',
  formulaCell: 'F1',
  headerRow: false,
  columns: [{ width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    [10, 20, 30, 40, null, 4],
  ],
  args: [
    { name: 'array', ref: 'A1:D1', color: 'blue', badgeSide: 'left', badgeAt: 'A1', note: 'A1:D1 spans 4 columns and 1 row — COLUMNS only cares about the column count.' },
  ],
  result: { ref: 'F1', note: 'COLUMNS returns 4, the number of columns in A1:D1 — regardless of its single row. COLUMN(A1) would instead return 1, the column number that cell sits in, not a count.' },
  arrow: { from: 'A1:D1', to: 'F1' },
};
