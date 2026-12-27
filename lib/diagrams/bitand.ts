import type { DiagramSpec } from './types';

export const bitand: DiagramSpec = {
  title: 'BITAND compares 5 and 3 bit by bit — only bits set in both numbers survive, giving 1',
  formula: '=BITAND(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number 1', 'Number 2', null, 'Result'],
    [5, 3, null, 1],
  ],
  args: [
    { name: 'number1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 5, binary 101.' },
    { name: 'number2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 3, binary 011 — the same pair BITOR and BITXOR use.' },
  ],
  result: { ref: 'D2', note: 'BITAND compares 101 and 011 bit by bit: only the rightmost bit is set in both, so the result is binary 001 — decimal 1. BITOR on this same pair gives 7, and BITXOR gives 6.' },
  arrow: { from: 'B2', to: 'D2' },
};
