import type { DiagramSpec } from './types';

export const bitrshift: DiagramSpec = {
  title: 'BITRSHIFT shifts 12 (binary 1100) right by 2 places, back to 3 (binary 11) \u2014 reversing BITLSHIFT exactly',
  formula: '=BITRSHIFT(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 80, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Shift', null, 'Result'],
    [12, 2, null, 3],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 12 \u2014 BITLSHIFT(3, 2)\u2019s own result, binary 1100.' },
    { name: 'shift_amount', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 2 \u2014 shift 2 bit positions to the right, the same as integer division by 2\u00b2 (4).' },
  ],
  result: { ref: 'D2', note: 'BITRSHIFT strips the last 2 digits off 1100, giving binary 11 \u2014 decimal 3 (12\u00f74). This exactly reverses BITLSHIFT(3, 2), since no bits were lost on the way out.' },
  arrow: { from: 'B2', to: 'D2' },
};
