import type { DiagramSpec } from './types';

export const lower: DiagramSpec = {
  title: 'LOWER converts every letter in "EXCEL" to lowercase, returning "excel"',
  formula: '=LOWER(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 100 }],
  rows: [
    ['Text', null, 'Result'],
    ['EXCEL', null, 'excel'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "EXCEL", all uppercase.' },
  ],
  result: { ref: 'C2', note: 'LOWER converts every letter to lowercase, returning "excel" — the exact mirror of what UPPER does.' },
  arrow: { from: 'A2', to: 'C2' },
};
