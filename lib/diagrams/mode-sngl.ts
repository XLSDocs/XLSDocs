import type { DiagramSpec } from './types';

export const modeSngl: DiagramSpec = {
  title: 'MODE.SNGL finds 92, the score that appears most often — the same list RANK.EQ and RANK.AVG rank',
  formula: '=MODE.SNGL(B2:B6)',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Name', 'Score', null, 'Result'],
    ['Amy', 85, null, 92],
    ['Ben', 92],
    ['Cho', 78],
    ['Dev', 92],
    ['Fay', 88],
  ],
  args: [
    { name: 'number1', ref: 'B2:B6', color: 'blue', badgeSide: 'left', badgeAt: 'B6', note: 'B2:B6 is the same tied-score list RANK.EQ and RANK.AVG both rank — 92 appears twice (Ben and Dev), every other score just once.' },
  ],
  result: { ref: 'D2', note: 'MODE.SNGL returns 92, the only value that repeats in this list. If no value repeated at all, MODE.SNGL would return the #N/A error instead.' },
  arrow: { from: 'B2:B6', to: 'D2' },
};
