import type { DiagramSpec } from './types';

export const sortby: DiagramSpec = {
  title: 'SORTBY sorts Product names by a separate Priority column B2:B6, not a column of its own array',
  formula: '=SORTBY(A2:A6, B2:B6)',
  formulaCell: 'D2',
  columns: [{ width: 90 }, { width: 70, align: 'right' }, { width: 30 }, { width: 90 }],
  rows: [
    ['Product', 'Priority', null, 'Product'],
    ['Bolt', 3, null, 'Widget'],
    ['Gasket', 5, null, 'Valve'],
    ['Widget', 1, null, 'Bolt'],
    ['Bearing', 4, null, 'Bearing'],
    ['Valve', 2, null, 'Gasket'],
  ],
  args: [
    { name: 'array', ref: 'A2:A6', color: 'blue', note: 'A2:A6 holds just 5 product names — no Priority (or Amount) column is part of what gets returned.' },
    { name: 'by_array1', ref: 'B2:B6', color: 'red', badgeSide: 'left', note: 'B2:B6 holds a separate Priority ranking (1 = highest) in its own column — something SORT can\'t do, since SORT can only sort by a column that\'s already part of the array it returns.' },
  ],
  result: { ref: 'D2:D6', note: 'Sorted ascending by Priority: Widget (1), Valve (2), Bolt (3), Bearing (4), Gasket (5). The returned array only ever contains Product names — the column that drove the sort order never appears in the result.' },
  arrow: { from: 'B2:B6', to: 'D2:D6' },
};
