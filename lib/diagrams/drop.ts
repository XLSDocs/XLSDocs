import type { DiagramSpec } from './types';

export const drop: DiagramSpec = {
  title: 'DROP removes the first 2 rows of A2:B6 — Bolt and Gasket — keeping the rest in D2:E4',
  formula: '=DROP(A2:B6, 2)',
  formulaCell: 'D2',
  columns: [{ width: 90 }, { width: 70, align: 'right' }, { width: 30 }, { width: 90 }, { width: 70, align: 'right' }],
  rows: [
    ['Product', 'Amount', null, 'Product', 'Amount'],
    ['Bolt', 420, null, 'Widget', 610],
    ['Gasket', 180, null, 'Bearing', 90],
    ['Widget', 610, null, 'Valve', 275],
    ['Bearing', 90],
    ['Valve', 275],
  ],
  args: [
    { name: 'array', ref: 'A2:B6', color: 'blue', note: 'A2:B6 is the same 5-row source table TAKE\'s own page keeps from.' },
  ],
  result: { ref: 'D2:E4', note: 'rows=2 drops the first 2 rows — Bolt and Gasket — keeping Widget, Bearing, and Valve. DROP is the complement of TAKE: TAKE(A2:B6, 2) and DROP(A2:B6, 2) together split the same table into two non-overlapping pieces.' },
  arrow: { from: 'A2:B6', to: 'D2:E4' },
};
