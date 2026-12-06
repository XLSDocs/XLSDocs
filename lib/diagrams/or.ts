import type { DiagramSpec } from './types';

export const orFn: DiagramSpec = {
  title: 'OR checks whether either condition is TRUE — 45>=60 is FALSE but 90>=75 is TRUE, so OR still returns TRUE',
  formula: '=OR(A2>=60, B2>=75)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Score', 'Attendance', null, 'Result'],
    [45, 90, null, 'TRUE'],
  ],
  args: [
    { name: 'logical1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 45, and the test A2>=60 evaluates to FALSE.' },
    { name: 'logical2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 90, and the test B2>=75 evaluates to TRUE.' },
  ],
  result: { ref: 'D2', note: 'OR returns TRUE if at least one condition is TRUE — A2>=60 is false, but B2>=75 is true, so the result is still TRUE. AND would have returned FALSE for this same pair.' },
  arrow: { from: 'B2', to: 'D2' },
};
