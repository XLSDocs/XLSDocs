import type { DiagramSpec } from './types';

export const textbefore: DiagramSpec = {
  title: 'TEXTBEFORE pulls everything before the first "@" out of an email address, returning "john.smith"',
  formula: '=TEXTBEFORE(A2, "@")',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 220 }, { width: 30 }, { width: 100 }],
  rows: [
    ['Email', null, 'Username'],
    ['john.smith@example.com', null, 'john.smith'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "john.smith@example.com".' },
  ],
  result: { ref: 'C2', note: 'TEXTBEFORE stops right before the first "@", returning "john.smith" and dropping the domain entirely.' },
  arrow: { from: 'A2', to: 'C2' },
};
