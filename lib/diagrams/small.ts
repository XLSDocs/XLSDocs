import type { DiagramSpec } from './types';

export const small: DiagramSpec = {
  title: 'SMALL returns 85 as the 2nd-smallest value in the same B2:B6 scores LARGE uses',
  formula: '=SMALL(B2:B6, 2)',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 60, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }],
  rows: [
    ['Name', 'Score', null, 'Result'],
    ['Amy', 85, null, 85],
    ['Ben', 92],
    ['Cho', 78],
    ['Dev', 92],
    ['Fay', 88],
  ],
  args: [
    { name: 'array', ref: 'B2:B6', color: 'blue', badgeSide: 'left', note: 'B2:B6 holds the same 5 scores LARGE uses, including two tied at 92.' },
  ],
  result: { ref: 'D2', note: 'Sorted ascending: 78, 85, 88, 92, 92. k=2 returns the 2nd position — 85, the 2nd-smallest value.' },
  arrow: { from: 'B2:B6', to: 'D2' },
};
