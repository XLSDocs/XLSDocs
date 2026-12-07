import type { DiagramSpec } from './types';

export const roundup: DiagramSpec = {
  title: 'ROUNDUP always rounds away from zero, turning 3.14142 into 3.142 regardless of the digit after the cutoff',
  formula: '=ROUNDUP(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 100, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', 'Digits', null, 'Result'],
    [3.14142, 3, null, 3.142],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 3.14142.' },
    { name: 'num_digits', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 3 — round up to 3 decimal places.' },
  ],
  result: { ref: 'D2', note: 'ROUNDUP always rounds away from zero, no matter what the next digit is — even though the 4th decimal (4) would normally round down, ROUNDUP still bumps 3.141 up to 3.142. ROUND would have returned 3.141 here.' },
  arrow: { from: 'B2', to: 'D2' },
};
