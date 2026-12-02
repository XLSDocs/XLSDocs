import type { DiagramSpec } from './types';

export const left: DiagramSpec = {
  title: 'LEFT keeps the first 5 characters of "Excel-2026" and drops the rest, returning "Excel"',
  formula: '=LEFT(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 140 }, { width: 60, align: 'right' }, { width: 30 }, { width: 80 }],
  rows: [
    ['Text', 'Chars', null, 'Result'],
    ['Excel-2026', 5, null, 'Excel'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "Excel-2026".' },
    { name: 'num_chars', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 5 — how many characters to keep from the start.' },
  ],
  result: { ref: 'D2', note: 'LEFT keeps the first 5 characters of "Excel-2026" and drops the rest, returning "Excel".' },
  arrow: { from: 'B2', to: 'D2' },
};
