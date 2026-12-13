import type { DiagramSpec } from './types';

export const row: DiagramSpec = {
  title: 'ROW returns 3, the row number where "Bearing" sits — not the text itself',
  formula: '=ROW(A3)',
  formulaCell: 'C3',
  headerRow: false,
  columns: [{ width: 90, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Widget', null, null],
    ['Gasket', null, null],
    ['Bearing', null, 3],
  ],
  args: [
    { name: 'reference', ref: 'A3', color: 'blue', note: 'A3 sits in row 3 — ROW cares about this position, not the text "Bearing" stored there.' },
  ],
  result: { ref: 'C3', note: 'ROW returns 3, the row number itself — not "Bearing," the value stored in A3. COLUMN answers the mirrored question, counting across columns instead of down rows, using this same product list laid out horizontally.' },
  arrow: { from: 'A3', to: 'C3' },
};
