import type { DiagramSpec } from './types';

export const column: DiagramSpec = {
  title: 'COLUMN returns 3, since "Bearing" sits in the 3rd column — not the text itself',
  formula: '=COLUMN(C1)',
  formulaCell: 'E1',
  headerRow: false,
  columns: [{ width: 70, align: 'left' }, { width: 70, align: 'left' }, { width: 100, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Widget', 'Gasket', 'Bearing', null, 3],
  ],
  args: [
    { name: 'reference', ref: 'C1', color: 'blue', note: 'C1 holds "Bearing," the same product ROW uses — but here laid out across columns instead of down rows.' },
  ],
  result: { ref: 'E1', note: 'COLUMN returns 3, the column number itself — not "Bearing," the value stored in C1. ROW answers the mirrored question for this same product list laid out vertically.' },
  arrow: { from: 'C1', to: 'E1' },
};
