import type { DiagramSpec } from './types';

export const expand: DiagramSpec = {
  title: 'EXPAND pads the same 2×2 grid TOROW/TOCOL reshape out to 2×4, never shrinking it',
  formula: '=EXPAND(A1:B2, 2, 4, "-")',
  formulaCell: 'D1',
  headerRow: false,
  columns: [{ width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }],
  rows: [
    [10, 30, null, 10, 30, '-', '-'],
    [20, 40, null, 20, 40, '-', '-'],
  ],
  args: [
    { name: 'array', ref: 'A1:B2', color: 'blue', badgeSide: 'left', note: 'A1:B2 is the same 2×2 grid TOROW, TOCOL, WRAPROWS, and WRAPCOLS all reshape.' },
  ],
  result: { ref: 'D1:G2', note: 'EXPAND pads the 2×2 grid out to 2 rows × 4 columns, filling the 2 new cells in each row with "-" (pad_with) — unlike TAKE/DROP, EXPAND can only make an array bigger, never smaller.' },
  arrow: { from: 'A1:B2', to: 'D1:G2' },
};
