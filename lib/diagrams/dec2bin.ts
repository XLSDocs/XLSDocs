import type { DiagramSpec } from './types';

export const dec2bin: DiagramSpec = {
  title: 'DEC2BIN turns 100 into the text "1100100" — 100 written in binary',
  formula: '=DEC2BIN(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 110, align: 'left' }],
  rows: [
    ['Number', null, 'Result'],
    [100, null, '1100100'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 100, an ordinary base-10 integer.' },
  ],
  result: { ref: 'C2', note: 'DEC2BIN returns the text "1100100" — 100 written in binary, read as text even though every character is a digit. DEC2HEX(100) and DEC2OCT(100) convert this same number to "64" and "144" instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
