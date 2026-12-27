import type { DiagramSpec } from './types';

export const bitxor: DiagramSpec = {
  title: 'BITXOR compares 5 and 3 bit by bit — a bit set in exactly one number survives, giving 6',
  formula: '=BITXOR(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number 1', 'Number 2', null, 'Result'],
    [5, 3, null, 6],
  ],
  args: [
    { name: 'number1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 5, binary 101.' },
    { name: 'number2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 3, binary 011 — the same pair BITAND and BITOR use.' },
  ],
  result: { ref: 'D2', note: 'BITXOR compares 101 and 011 bit by bit: a bit survives only when exactly one number has it set, so the result is binary 110 — decimal 6. BITAND on this same pair gives 1, and BITOR gives 7.' },
  arrow: { from: 'B2', to: 'D2' },
};
