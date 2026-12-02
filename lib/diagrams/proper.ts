import type { DiagramSpec } from './types';

export const proper: DiagramSpec = {
  title: 'PROPER capitalizes the first letter of every word in "excel power user"',
  formula: '=PROPER(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 160 }, { width: 30 }, { width: 160 }],
  rows: [
    ['Text', null, 'Result'],
    ['excel power user', null, 'Excel Power User'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "excel power user", all lowercase.' },
  ],
  result: { ref: 'C2', note: 'PROPER capitalizes the first letter of every word and lowercases the rest, returning "Excel Power User".' },
  arrow: { from: 'A2', to: 'C2' },
};
