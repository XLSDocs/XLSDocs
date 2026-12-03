import type { DiagramSpec } from './types';

export const upper: DiagramSpec = {
  title: 'UPPER converts every letter in "excel" to uppercase, returning "EXCEL"',
  formula: '=UPPER(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 100 }],
  rows: [
    ['Text', null, 'Result'],
    ['excel', null, 'EXCEL'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "excel", all lowercase.' },
  ],
  result: { ref: 'C2', note: 'UPPER converts every letter to uppercase, returning "EXCEL".' },
  arrow: { from: 'A2', to: 'C2' },
};
