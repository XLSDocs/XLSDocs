import type { DiagramSpec } from './types';

export const oct2hex: DiagramSpec = {
  title: 'OCT2HEX turns the text "144" into the text "64" — the same 100, in hexadecimal instead of decimal',
  formula: '=OCT2HEX(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 70, align: 'left' }],
  rows: [
    ['Octal', null, 'Result'],
    ['144', null, '64'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "144" as text — the same octal value OCT2DEC and OCT2BIN convert.' },
  ],
  result: { ref: 'C2', note: 'OCT2HEX returns the text "64" — octal 144 written in hexadecimal, read as text even though it looks like a plain number. OCT2DEC(144) gives the number 100, and OCT2BIN gives "1100100".' },
  arrow: { from: 'A2', to: 'C2' },
};
