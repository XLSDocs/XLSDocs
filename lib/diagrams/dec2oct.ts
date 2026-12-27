import type { DiagramSpec } from './types';

export const dec2oct: DiagramSpec = {
  title: 'DEC2OCT turns 100 into the text "144" — 100 written in octal',
  formula: '=DEC2OCT(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'left' }],
  rows: [
    ['Number', null, 'Result'],
    [100, null, '144'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 100, the same base-10 integer DEC2BIN and DEC2HEX convert.' },
  ],
  result: { ref: 'C2', note: 'DEC2OCT returns the text "144" — 100 written in octal, read as text even though it looks like a plain number. DEC2BIN(100) and DEC2HEX(100) convert this same number to "1100100" and "64" instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
