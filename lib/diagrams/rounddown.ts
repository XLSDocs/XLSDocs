import type { DiagramSpec } from './types';

export const rounddown: DiagramSpec = {
  title: 'ROUNDDOWN always truncates toward zero, turning 3.14142 into 3.141 no matter what follows',
  formula: '=ROUNDDOWN(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 100, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', 'Digits', null, 'Result'],
    [3.14142, 3, null, 3.141],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is the same 3.14142 ROUNDUP uses.' },
    { name: 'num_digits', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 3 — round down to 3 decimal places.' },
  ],
  result: { ref: 'D2', note: 'ROUNDDOWN always truncates toward zero, discarding everything past the cutoff regardless of its value — 3.14142 becomes 3.141. ROUNDUP would have bumped this same number up to 3.142.' },
  arrow: { from: 'B2', to: 'D2' },
};
