import type { DiagramSpec } from './types';

export const bin2dec: DiagramSpec = {
  title: 'BIN2DEC turns the text "1100100" into the number 100 — inverting DEC2BIN exactly',
  formula: '=BIN2DEC(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Binary', null, 'Result'],
    ['1100100', null, 100],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', note: 'A2 holds "1100100" as text — the exact DEC2BIN(100) result from that diagram.' },
  ],
  result: { ref: 'C2', note: 'BIN2DEC reads "1100100" as binary and returns the decimal number 100, inverting DEC2BIN(100) exactly. BIN2HEX and BIN2OCT convert this same text to "64" and "144" instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
