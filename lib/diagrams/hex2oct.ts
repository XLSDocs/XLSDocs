import type { DiagramSpec } from './types';

export const hex2oct: DiagramSpec = {
  title: 'HEX2OCT turns the text "64" into the text "144" — the same 100, in octal instead of decimal',
  formula: '=HEX2OCT(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 80, align: 'left' }],
  rows: [
    ['Hex', null, 'Result'],
    ['64', null, '144'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "64" as text — the same hexadecimal value HEX2DEC and HEX2BIN convert.' },
  ],
  result: { ref: 'C2', note: 'HEX2OCT returns the text "144" — hex 64 written in octal, read as text even though it looks like a plain number. HEX2DEC(64) gives the number 100, and HEX2BIN gives "1100100".' },
  arrow: { from: 'A2', to: 'C2' },
};
