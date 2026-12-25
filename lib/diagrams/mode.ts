import type { DiagramSpec } from './types';

export const mode: DiagramSpec = {
  title: 'MODE is the legacy name for MODE.SNGL — same tied-score list, same most-common value',
  formula: '=MODE(B2:B6)',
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
    { name: 'number1', ref: 'B2:B6', color: 'blue', badgeSide: 'left', badgeAt: 'B6', note: 'B2:B6 is the same tied-score list RANK and MODE.SNGL both use — 92 appears twice (Ben and Dev), every other score just once.' },
  ],
  result: { ref: 'D2', note: 'MODE returns 92, the only repeated value — identical to MODE.SNGL on this exact data, since MODE is just its older name. If no value repeated, it would return #N/A instead.' },
  arrow: { from: 'B2:B6', to: 'D2' },
};
