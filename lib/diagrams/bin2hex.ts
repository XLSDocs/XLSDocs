import type { DiagramSpec } from './types';

export const bin2hex: DiagramSpec = {
  title: 'BIN2HEX turns the text "1100100" into the text "64" — the same 100, in hexadecimal instead of decimal',
  formula: '=BIN2HEX(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'left' }, { width: 30 }, { width: 70, align: 'left' }],
  rows: [
    ['Binary', null, 'Result'],
    ['1100100', null, '64'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "1100100" as text — the same binary value BIN2DEC and BIN2OCT convert.' },
  ],
  result: { ref: 'C2', note: 'BIN2HEX returns the text "64" — binary 1100100 written in hexadecimal, read as text even though it looks like a plain number. BIN2DEC(1100100) gives the number 100, and BIN2OCT gives "144".' },
  arrow: { from: 'A2', to: 'C2' },
};
