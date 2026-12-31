import type { DiagramSpec } from './types';

export const bitlshift: DiagramSpec = {
  title: 'BITLSHIFT shifts 3 (binary 11) left by 2 places, giving 12 (binary 1100)',
  formula: '=BITLSHIFT(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 80, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Shift', null, 'Result'],
    [3, 2, null, 12],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 3, binary 11.' },
    { name: 'shift_amount', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 2 \u2014 shift 2 bit positions to the left, the same as multiplying by 2\u00b2 (4).' },
  ],
  result: { ref: 'D2', note: 'BITLSHIFT appends 2 zeros to 11, giving binary 1100 \u2014 decimal 12 (3\u00d74). BITRSHIFT(12, 2) reverses this exactly, shifting back to 3.' },
  arrow: { from: 'B2', to: 'D2' },
};
