import type { DiagramSpec } from './types';

export const hex2dec: DiagramSpec = {
  title: 'HEX2DEC turns the text "64" into the number 100 — the same 100 from the DEC2HEX diagram',
  formula: '=HEX2DEC(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Hex', null, 'Result'],
    ['64', null, 100],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "64" as text — the exact DEC2HEX(100) result from that diagram.' },
  ],
  result: { ref: 'C2', note: 'HEX2DEC reads "64" as hexadecimal and returns the decimal number 100, inverting DEC2HEX(100) exactly. HEX2BIN and HEX2OCT convert this same text to "1100100" and "144" instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
