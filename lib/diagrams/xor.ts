import type { DiagramSpec } from './types';

export const xorFn: DiagramSpec = {
  title: 'XOR returns FALSE on the same 82/90 data AND and OR both return TRUE for, since an even count of conditions is TRUE',
  formula: '=XOR(A2>=60, B2>=75)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Score', 'Attendance', null, 'Result'],
    [82, 90, null, 'FALSE'],
  ],
  args: [
    { name: 'logical1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 82, and the test A2>=60 evaluates to TRUE.' },
    { name: 'logical2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 90, and the test B2>=75 evaluates to TRUE.' },
  ],
  result: { ref: 'D2', note: 'XOR returns TRUE only when an odd count of conditions is TRUE — here both A2>=60 and B2>=75 are true, an even count (2), so XOR returns FALSE. AND and OR both return TRUE on this exact same data — only XOR tells the two TRUE conditions apart from one.' },
  arrow: { from: 'B2', to: 'D2' },
};
