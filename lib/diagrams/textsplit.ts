import type { DiagramSpec } from './types';

export const textsplit: DiagramSpec = {
  title: 'TEXTSPLIT breaks "2024-11-15" into 3 pieces at every "-", spilling into C2:E2',
  formula: '=TEXTSPLIT(A2, "-")',
  formulaCell: 'C2',
  columns: [{ width: 110 }, { width: 30 }, { width: 60 }, { width: 60 }, { width: 60 }],
  rows: [
    ['Date string', null, 'Year', 'Month', 'Day'],
    ['2024-11-15', null, '2024', '11', '15'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds one string, "2024-11-15".' },
  ],
  result: { ref: 'C2:E2', note: 'col_delimiter "-" splits A2 into 3 pieces, spilling them across C2:E2 — no helper columns or Text to Columns dialog needed.' },
  arrow: { from: 'A2', to: 'C2:E2' },
};
