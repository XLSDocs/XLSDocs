import type { DiagramSpec } from './types';

export const base: DiagramSpec = {
  title: 'BASE turns 255 into the text "FF" — 255 written in base 16 (hexadecimal)',
  formula: '=BASE(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'left' }],
  rows: [
    ['Number', 'Radix', null, 'Result'],
    [255, 16, null, 'FF'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 255, an ordinary base-10 number.' },
    { name: 'radix', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 16 — convert to hexadecimal. radix can be any integer from 2 (binary) to 36.' },
  ],
  result: { ref: 'D2', note: 'BASE returns the text "FF" — 255 written in base 16. DECIMAL("FF", 16) converts this exact text back into 255.' },
  arrow: { from: 'B2', to: 'D2' },
};
