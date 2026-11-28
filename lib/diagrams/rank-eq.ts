import type { DiagramSpec } from './types';

export const rankEq: DiagramSpec = {
  title: 'RANK.EQ finds 85 is rank 4 in B2:B6, since the tied 92s both take rank 1',
  formula: '=RANK.EQ(B2, B2:B6)',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 60, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }],
  rows: [
    ['Name', 'Score', null, 'Rank'],
    ['Amy', 85, null, 4],
    ['Ben', 92],
    ['Cho', 78],
    ['Dev', 92],
    ['Fay', 88],
  ],
  args: [
    { name: 'number', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 85, the value being ranked.' },
    { name: 'ref', ref: 'B2:B6', color: 'red', badgeAt: 'B6', badgeSide: 'left', note: 'B2:B6 is the full list 85 is ranked against.' },
  ],
  result: { ref: 'D2', note: 'Sorted descending that’s 92, 92, 88, 85, 78 — Ben and Dev tie for rank 1, Fay is 3rd, and 85 lands at rank 4, not 3, since the tie consumes two positions.' },
  arrow: { from: 'B2:B6', to: 'D2' },
};
