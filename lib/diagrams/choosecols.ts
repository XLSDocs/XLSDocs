import type { DiagramSpec } from './types';

export const choosecols: DiagramSpec = {
  title: 'CHOOSECOLS pulls Amount then Product out of A2:C5 — reordered, not their original left-to-right order',
  formula: '=CHOOSECOLS(A2:C5, 3, 2)',
  formulaCell: 'E2',
  columns: [{ width: 90 }, { width: 80 }, { width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }, { width: 80 }],
  rows: [
    ['Region', 'Product', 'Amount', null, 'Amount', 'Product'],
    ['West', 'Bolt', 420, null, 420, 'Bolt'],
    ['East', 'Gasket', 180, null, 180, 'Gasket'],
    ['West', 'Widget', 610, null, 610, 'Widget'],
    ['East', 'Valve', 275, null, 275, 'Valve'],
  ],
  args: [
    { name: 'array', ref: 'A2:C5', color: 'blue', note: 'A2:C5 holds 4 rows across 3 columns: Region, Product, Amount.' },
  ],
  result: { ref: 'E2:F5', note: 'col_num 3, 2 pulls Amount (column 3) then Product (column 2), in that order — Region is dropped entirely since it isn’t listed. CHOOSEROWS’ own page selects specific rows from this exact same table next.' },
  arrow: { from: 'A2:C5', to: 'E2:F5' },
};
