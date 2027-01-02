import type { DiagramSpec } from './types';

export const percentrankInc: DiagramSpec = {
  title: 'PERCENTRANK.INC finds 0.667 — the value 50 sits two-thirds through the sorted dataset 10, 30, 50, 70',
  formula: '=PERCENTRANK.INC(A2:A5, C2)',
  formulaCell: 'E2',
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Score', null, 'Find', null, 'Result'],
    [10, null, 50, null, 0.667],
    [30],
    [50],
    [70],
  ],
  args: [
    { name: 'array', ref: 'A2:A5', color: 'blue', badgeAt: 'A5', badgeSide: 'left', note: 'A2:A5 holds 4 sorted test scores: 10, 30, 50, 70.' },
    { name: 'x', ref: 'C2', color: 'red', badgeSide: 'left', note: 'C2 holds 50, the value to rank — the third-highest of the four.' },
  ],
  result: { ref: 'E2', note: 'PERCENTRANK.INC finds 50 sits two-thirds of the way through the sorted list: 0.667. Applying this same inclusive method to the dataset’s own minimum, 10, returns exactly 0 — PERCENTRANK.EXC never does, landing on 0.2 instead for that same lowest value.' },
  arrow: { from: 'A2:A5', to: 'E2' },
};
