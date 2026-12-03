import type { DiagramSpec } from './types';

export const round: DiagramSpec = {
  title: 'ROUND looks one digit past the cutoff to decide the direction, turning 3.14159 into 3.142',
  formula: '=ROUND(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 100, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', 'Digits', null, 'Result'],
    [3.14159, 3, null, 3.142],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 3.14159.' },
    { name: 'num_digits', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 3 — round to 3 decimal places.' },
  ],
  result: { ref: 'D2', note: 'ROUND looks at the 4th decimal digit (5) to decide whether to round the 3rd digit up or down — since 5 rounds up, 3.14159 becomes 3.142.' },
  arrow: { from: 'B2', to: 'D2' },
};
