import type { DiagramSpec } from './types';

export const oct2dec: DiagramSpec = {
  title: 'OCT2DEC turns the text "144" into the number 100 — the same 100 from the DEC2OCT diagram',
  formula: '=OCT2DEC(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Octal', null, 'Result'],
    ['144', null, 100],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "144" as text — the exact DEC2OCT(100) result from that diagram.' },
  ],
  result: { ref: 'C2', note: 'OCT2DEC reads "144" as octal and returns the decimal number 100, inverting DEC2OCT(100) exactly and closing the loop on the full base-conversion family: OCT2BIN and OCT2HEX convert this same text to "1100100" and "64" instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
