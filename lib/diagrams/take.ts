import type { DiagramSpec } from './types';

export const take: DiagramSpec = {
  title: 'TAKE keeps just the first 2 rows of A2:B6 — Bolt and Gasket — spilling into D2:E3',
  formula: '=TAKE(A2:B6, 2)',
  formulaCell: 'D2',
  columns: [{ width: 90 }, { width: 70, align: 'right' }, { width: 30 }, { width: 90 }, { width: 70, align: 'right' }],
  rows: [
    ['Product', 'Amount', null, 'Product', 'Amount'],
    ['Bolt', 420, null, 'Bolt', 420],
    ['Gasket', 180, null, 'Gasket', 180],
    ['Widget', 610],
    ['Bearing', 90],
    ['Valve', 275],
  ],
  args: [
    { name: 'array', ref: 'A2:B6', color: 'blue', note: 'A2:B6 is the same 5-row source table SORT\'s own page reorders.' },
  ],
  result: { ref: 'D2:E3', note: 'rows=2 keeps only the first 2 rows — Bolt and Gasket — and spills them into D2:E3. A negative rows count, like -2, would keep the LAST 2 rows instead.' },
  arrow: { from: 'A2:B6', to: 'D2:E3' },
};
