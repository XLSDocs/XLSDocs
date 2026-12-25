import type { DiagramSpec } from './types';

export const atan2: DiagramSpec = {
  title: 'ATAN2(-1, 1) correctly places this point in quadrant II — plain ATAN can\'t',
  formula: '=ATAN2(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['x', 'y', null, 'Result (rad)'],
    [-1, 1, null, '2.3562'],
  ],
  args: [
    { name: 'x_num', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds -1, the point\'s x-coordinate.' },
    { name: 'y_num', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 holds 1, the point\'s y-coordinate — note the argument order is x first, then y, the reverse of most programming languages.' },
  ],
  result: { ref: 'D2', note: 'ATAN2(-1, 1) = 2.3562 radians = 135°, correctly placing the point in quadrant II. Plain ATAN(y/x) = ATAN(1 / -1) = ATAN(-1) = -0.7854 radians = -45° instead — the wrong quadrant, since ATAN alone can\'t tell quadrant II from quadrant IV.' },
  arrow: { from: 'B2', to: 'D2' },
};
