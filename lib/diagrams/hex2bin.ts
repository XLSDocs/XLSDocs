import type { DiagramSpec } from './types';

export const hex2bin: DiagramSpec = {
  title: 'HEX2BIN turns the text "64" into the text "1100100" — the same 100, in binary instead of decimal',
  formula: '=HEX2BIN(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 110, align: 'left' }],
  rows: [
    ['Hex', null, 'Result'],
    ['64', null, '1100100'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "64" as text — the same hexadecimal value HEX2DEC and HEX2OCT convert.' },
  ],
  result: { ref: 'C2', note: 'HEX2BIN returns the text "1100100" — hex 64 written in binary, read as text even though every character is a digit. HEX2DEC(64) gives the number 100, and HEX2OCT gives "144".' },
  arrow: { from: 'A2', to: 'C2' },
};
