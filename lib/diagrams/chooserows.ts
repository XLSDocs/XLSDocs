import type { DiagramSpec } from './types';

export const chooserows: DiagramSpec = {
  title: 'CHOOSEROWS pulls the first row and the last row out of A2:C5, skipping the two in between',
  formula: '=CHOOSEROWS(A2:C5, 1, -1)',
  formulaCell: 'E2',
  columns: [{ width: 90 }, { width: 80 }, { width: 70, align: 'right' }, { width: 30 }, { width: 90 }, { width: 80 }, { width: 70, align: 'right' }],
  rows: [
    ['Region', 'Product', 'Amount', null, 'Region', 'Product', 'Amount'],
    ['West', 'Bolt', 420, null, 'West', 'Bolt', 420],
    ['East', 'Gasket', 180, null, 'East', 'Valve', 275],
    ['West', 'Widget', 610],
    ['East', 'Valve', 275],
  ],
  args: [
    { name: 'array', ref: 'A2:C5', color: 'blue', note: 'A2:C5 is the same 4-row table CHOOSECOLS’ own page reorders by column.' },
  ],
  result: { ref: 'E2:G3', note: 'row_num 1, -1 pulls row 1 (West/Bolt/420) and row -1, the last row (East/Valve/275) — Gasket and Widget’s rows in between are skipped entirely.' },
  arrow: { from: 'A2:C5', to: 'E2:G3' },
};
