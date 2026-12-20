import type { DiagramSpec } from './types';

export const even: DiagramSpec = {
  title: 'EVEN rounds 3 up to 4, the nearest even integer',
  formula: '=EVEN(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [3, null, 4],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 3.' },
  ],
  result: { ref: 'C2', note: 'EVEN rounds 3 up to 4, always moving away from zero rather than toward it — EVEN(-3) would give -4, not -2. ODD(4) on this same result would return 5, the next odd integer up.' },
  arrow: { from: 'A2', to: 'C2' },
};
