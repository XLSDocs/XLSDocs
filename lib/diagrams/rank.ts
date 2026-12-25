import type { DiagramSpec } from './types';

export const rank: DiagramSpec = {
  title: 'RANK is the legacy name for RANK.EQ — same formula, same tied-score list, same answer',
  formula: '=RANK(B2, B2:B6)',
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
    { name: 'ref', ref: 'B2:B6', color: 'red', badgeAt: 'B6', badgeSide: 'left', note: 'B2:B6 is the same tied-score list RANK.EQ and RANK.AVG both rank.' },
  ],
  result: { ref: 'D2', note: 'Ben and Dev tie for rank 1 at 92, Fay is 3rd at 88, and 85 lands at rank 4 — identical to RANK.EQ on this exact data, since RANK is just its older name.' },
  arrow: { from: 'B2:B6', to: 'D2' },
};
