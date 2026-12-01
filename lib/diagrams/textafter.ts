import type { DiagramSpec } from './types';

export const textafter: DiagramSpec = {
  title: 'TEXTAFTER pulls everything after the first "@" out of an email address, returning "example.com"',
  formula: '=TEXTAFTER(A2, "@")',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 220 }, { width: 30 }, { width: 120 }],
  rows: [
    ['Email', null, 'Domain'],
    ['john.smith@example.com', null, 'example.com'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "john.smith@example.com".' },
  ],
  result: { ref: 'C2', note: 'TEXTAFTER returns everything after the first "@", giving "example.com" — the mirror image of TEXTBEFORE, which keeps the part before it instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
