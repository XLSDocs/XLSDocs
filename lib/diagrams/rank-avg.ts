import type { DiagramSpec } from './types';

export const rankAvg: DiagramSpec = {
  title: 'RANK.AVG finds 92 is rank 1.5 in B2:B6, averaging the tied 1st and 2nd positions',
  formula: '=RANK.AVG(B3, B2:B6)',
  formulaCell: 'D3',
  columns: [{ width: 70 }, { width: 60, align: 'right' }, { width: 30 }, { width: 75, align: 'right' }],
  rows: [
    ['Name', 'Score', null, 'Rank'],
    ['Amy', 85],
    ['Ben', 92, null, 1.5],
    ['Cho', 78],
    ['Dev', 92],
    ['Fay', 88],
  ],
  args: [
    { name: 'number', ref: 'B3', color: 'blue', badgeSide: 'left', note: 'B3 holds 92, the same tied value from the list RANK.EQ uses — but here it\'s the one being ranked.' },
    { name: 'ref', ref: 'B2:B6', color: 'red', badgeAt: 'B6', badgeSide: 'left', note: 'B2:B6 is the same full list RANK.EQ ranks against.' },
  ],
  result: { ref: 'D3', note: 'Sorted descending that\'s 92, 92, 88, 85, 78 — Ben and Dev tie for 1st and 2nd place, so RANK.AVG splits the difference and gives both 1.5 instead of RANK.EQ\'s 1. Untied values like 85 get the same whole-number rank either way.' },
  arrow: { from: 'B2:B6', to: 'D3' },
};
