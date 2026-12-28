import type { DiagramSpec } from './types';

export const oct2bin: DiagramSpec = {
  title: 'OCT2BIN turns the text "144" into the text "1100100" — the same 100, in binary instead of decimal',
  formula: '=OCT2BIN(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 110, align: 'left' }],
  rows: [
    ['Octal', null, 'Result'],
    ['144', null, '1100100'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "144" as text — the same octal value OCT2DEC and OCT2HEX convert.' },
  ],
  result: { ref: 'C2', note: 'OCT2BIN returns the text "1100100" — octal 144 written in binary, read as text even though every character is a digit. OCT2DEC(144) gives the number 100, and OCT2HEX gives "64".' },
  arrow: { from: 'A2', to: 'C2' },
};
