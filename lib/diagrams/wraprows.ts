import type { DiagramSpec } from './types';

export const wraprows: DiagramSpec = {
  title: 'WRAPROWS rebuilds a 2×2 grid from TOROW’s flattened row, starting a new row every 2 values',
  formula: '=WRAPROWS(A1:D1, 2)',
  formulaCell: 'F2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }, { width: 50, align: 'right' }],
  rows: [
    [10, 30, 20, 40],
    [null, null, null, null, null, 10, 30],
    [null, null, null, null, null, 20, 40],
  ],
  args: [
    { name: 'vector', ref: 'A1:D1', color: 'blue', badgeSide: 'left', note: 'A1:D1 is a flat row of 4 values — the exact row TOROW’s own page produces from its 2×2 grid.' },
  ],
  result: { ref: 'F2:G3', note: 'wrap_count=2 starts a new row every 2 values: 10, 30 fill the first row, then 20, 40 wrap into a second — rebuilding the same 2×2 shape TOROW flattened in the first place.' },
  arrow: { from: 'A1:D1', to: 'F2:G3' },
};
