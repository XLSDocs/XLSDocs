import type { DiagramSpec } from './types';

export const percentrankExc: DiagramSpec = {
  title: 'PERCENTRANK.EXC never returns exactly 0, even for the dataset’s own minimum — landing on 0.2 instead, where PERCENTRANK.INC gives exactly 0',
  formula: '=PERCENTRANK.EXC(A2:A5, C2)',
  formulaCell: 'E2',
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Score', null, 'Find', null, 'Result'],
    [10, null, 10, null, 0.2],
    [30],
    [50],
    [70],
  ],
  args: [
    { name: 'array', ref: 'A2:A5', color: 'blue', badgeAt: 'A5', badgeSide: 'left', note: 'A2:A5 is the same dataset PERCENTRANK.INC uses: 10, 30, 50, 70.' },
    { name: 'x', ref: 'C2', color: 'red', badgeSide: 'left', note: 'C2 holds 10 — the dataset’s own minimum value.' },
  ],
  result: { ref: 'E2', note: 'PERCENTRANK.EXC never returns exactly 0 or 1, even for the dataset’s own minimum or maximum: here it returns 0.2, not 0. PERCENTRANK.INC on this exact same minimum value returns exactly 0 instead — the one behavioral difference between the two methods.' },
  arrow: { from: 'A2:A5', to: 'E2' },
};
