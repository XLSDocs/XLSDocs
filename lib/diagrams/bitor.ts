import type { DiagramSpec } from './types';

export const bitor: DiagramSpec = {
  title: 'BITOR compares 5 and 3 bit by bit — a bit set in either number survives, giving 7',
  formula: '=BITOR(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number 1', 'Number 2', null, 'Result'],
    [5, 3, null, 7],
  ],
  args: [
    { name: 'number1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 5, binary 101.' },
    { name: 'number2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 3, binary 011 — the same pair BITAND and BITXOR use.' },
  ],
  result: { ref: 'D2', note: 'BITOR compares 101 and 011 bit by bit: every bit set in either number carries through, so the result is binary 111 — decimal 7. BITAND on this same pair gives 1, and BITXOR gives 6.' },
  arrow: { from: 'B2', to: 'D2' },
};
