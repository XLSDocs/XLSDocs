import type { DiagramSpec } from './types';

export const wrapcols: DiagramSpec = {
  title: 'WRAPCOLS wraps the same flat row WRAPROWS uses, but starts a new COLUMN every 2 values instead',
  formula: '=WRAPCOLS(A1:D1, 2)',
  formulaCell: 'F2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }, { width: 50, align: 'right' }],
  rows: [
    [10, 30, 20, 40],
    [null, null, null, null, null, 10, 20],
    [null, null, null, null, null, 30, 40],
  ],
  args: [
    { name: 'vector', ref: 'A1:D1', color: 'blue', badgeSide: 'left', note: 'A1:D1 is the same flat row of 4 values WRAPROWS’ own page wraps.' },
  ],
  result: { ref: 'F2:G3', note: 'wrap_count=2 starts a new column every 2 values instead of a new row: 10, 30 fill the first column going down, then 20, 40 wrap into a second column — a different shape than WRAPROWS produces from the identical input.' },
  arrow: { from: 'A1:D1', to: 'F2:G3' },
};
