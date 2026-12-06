import type { DiagramSpec } from './types';

export const andFn: DiagramSpec = {
  title: 'AND checks both conditions at once — 82>=60 and 90>=75 are both TRUE, so AND returns TRUE',
  formula: '=AND(A2>=60, B2>=75)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Score', 'Attendance', null, 'Result'],
    [82, 90, null, 'TRUE'],
  ],
  args: [
    { name: 'logical1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 82, and the test A2>=60 evaluates to TRUE.' },
    { name: 'logical2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 90, and the test B2>=75 evaluates to TRUE.' },
  ],
  result: { ref: 'D2', note: 'AND only returns TRUE when every condition is TRUE — since both A2>=60 and B2>=75 are true, the result is TRUE. If either one were false, AND would return FALSE regardless of the other.' },
  arrow: { from: 'B2', to: 'D2' },
};
