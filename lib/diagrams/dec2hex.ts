import type { DiagramSpec } from './types';

export const dec2hex: DiagramSpec = {
  title: 'DEC2HEX turns 100 into the text "64" — 100 written in hexadecimal',
  formula: '=DEC2HEX(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'left' }],
  rows: [
    ['Number', null, 'Result'],
    [100, null, '64'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 100, the same base-10 integer DEC2BIN and DEC2OCT convert.' },
  ],
  result: { ref: 'C2', note: 'DEC2HEX returns the text "64" — 100 written in hexadecimal, read as text even though it looks like a plain number. DEC2BIN(100) and DEC2OCT(100) convert this same number to "1100100" and "144" instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
