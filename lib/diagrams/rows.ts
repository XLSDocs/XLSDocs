import type { DiagramSpec } from './types';

export const rows: DiagramSpec = {
  title: 'ROWS counts 3 rows in A2:B4 — a count, not a position like ROW',
  formula: '=ROWS(A2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 100, align: 'left' }, { width: 60, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }],
  rows: [
    ['Product', 'Price', null, 'Result'],
    ['Widget', 25, null, 3],
    ['Gasket', 40],
    ['Bearing', 15],
  ],
  args: [
    { name: 'array', ref: 'A2:B4', color: 'blue', note: 'A2:B4 spans 3 rows and 2 columns — ROWS only cares about the row count.' },
  ],
  result: { ref: 'D2', note: 'ROWS returns 3, the number of rows in A2:B4 — regardless of its 2 columns. ROW(A2) would instead return 2, the row number that cell sits on, not a count.' },
  arrow: { from: 'A2:B4', to: 'D2' },
};
