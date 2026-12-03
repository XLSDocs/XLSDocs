import type { DiagramSpec } from './types';

export const len: DiagramSpec = {
  title: 'LEN counts every character in "Excel", returning 5',
  formula: '=LEN(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Text', null, 'Result'],
    ['Excel', null, 5],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "Excel", 5 characters.' },
  ],
  result: { ref: 'C2', note: 'LEN counts every character in "Excel", including letters, spaces, and punctuation if present — here, 5.' },
  arrow: { from: 'A2', to: 'C2' },
};
