import type { DiagramSpec } from './types';

export const large: DiagramSpec = {
  title: 'LARGE returns 92 as the 2nd-largest value in B2:B6 — the duplicate 92 isn’t skipped',
  formula: '=LARGE(B2:B6, 2)',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 60, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }],
  rows: [
    ['Name', 'Score', null, 'Result'],
    ['Amy', 85, null, 92],
    ['Ben', 92],
    ['Cho', 78],
    ['Dev', 92],
    ['Fay', 88],
  ],
  args: [
    { name: 'array', ref: 'B2:B6', color: 'blue', badgeSide: 'left', note: 'B2:B6 holds 5 scores, including two tied at 92.' },
  ],
  result: { ref: 'D2', note: 'Sorted descending: 92, 92, 88, 85, 78. k=2 returns the 2nd position — still 92, since LARGE doesn’t skip duplicate values.' },
  arrow: { from: 'B2:B6', to: 'D2' },
};
