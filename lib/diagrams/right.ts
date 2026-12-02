import type { DiagramSpec } from './types';

export const right: DiagramSpec = {
  title: 'RIGHT keeps the last 4 characters of "Excel-2026", returning "2026"',
  formula: '=RIGHT(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 140 }, { width: 60, align: 'right' }, { width: 30 }, { width: 80 }],
  rows: [
    ['Text', 'Chars', null, 'Result'],
    ['Excel-2026', 4, null, '2026'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "Excel-2026".' },
    { name: 'num_chars', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 4 — how many characters to keep from the end.' },
  ],
  result: { ref: 'D2', note: 'RIGHT keeps the last 4 characters of "Excel-2026", returning "2026" — the mirror of LEFT, which keeps characters from the start instead.' },
  arrow: { from: 'B2', to: 'D2' },
};
