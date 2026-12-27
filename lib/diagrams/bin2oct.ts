import type { DiagramSpec } from './types';

export const bin2oct: DiagramSpec = {
  title: 'BIN2OCT turns the text "1100100" into the text "144" — the same 100, in octal instead of decimal',
  formula: '=BIN2OCT(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'left' }, { width: 30 }, { width: 80, align: 'left' }],
  rows: [
    ['Binary', null, 'Result'],
    ['1100100', null, '144'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "1100100" as text — the same binary value BIN2DEC and BIN2HEX convert.' },
  ],
  result: { ref: 'C2', note: 'BIN2OCT returns the text "144" — binary 1100100 written in octal, read as text even though it looks like a plain number. BIN2DEC(1100100) gives the number 100, and BIN2HEX gives "64".' },
  arrow: { from: 'A2', to: 'C2' },
};
