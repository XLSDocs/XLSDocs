import type { DiagramSpec } from './types';

export const decimal: DiagramSpec = {
  title: 'DECIMAL turns the text "FF" into 255 — the inverse of what BASE builds',
  formula: '=DECIMAL(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 70, align: 'left' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Text', 'Radix', null, 'Result'],
    ['FF', 16, null, 255],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "FF" — the exact text BASE(255, 16) returns.' },
    { name: 'radix', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 16 — "FF" is written in hexadecimal.' },
  ],
  result: { ref: 'D2', note: 'DECIMAL returns 255, the ordinary base-10 number "FF" represents in base 16 — the same 255 BASE started from.' },
  arrow: { from: 'B2', to: 'D2' },
};
