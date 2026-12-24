import type { DiagramSpec } from './types';

export const torow: DiagramSpec = {
  title: 'TOROW flattens the same 2×2 grid TOCOL uses, but spills across one row instead of down one column',
  formula: '=TOROW(A1:B2)',
  formulaCell: 'D1',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 50, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }],
  rows: [
    [10, 30, null, 10, 30, 20, 40],
    [20, 40],
  ],
  args: [
    { name: 'array', ref: 'A1:B2', color: 'blue', badgeSide: 'left', note: 'A1:B2 is the identical 2×2 grid TOCOL’s own page flattens into a column.' },
  ],
  result: { ref: 'D1:G1', note: 'Same scan order as TOCOL — left-to-right within each row, then down: 10, 30, 20, 40 — but TOROW spills it across one row instead of down one column.' },
  arrow: { from: 'A1:B2', to: 'D1:G1' },
};
