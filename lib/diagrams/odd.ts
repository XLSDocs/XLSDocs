import type { DiagramSpec } from './types';

export const odd: DiagramSpec = {
  title: 'ODD rounds 4 up to 5, the nearest odd integer',
  formula: '=ODD(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [4, null, 5],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 4 — the exact result EVEN(3) returns.' },
  ],
  result: { ref: 'C2', note: 'ODD rounds 4 up to 5, always moving away from zero rather than toward it — ODD(-4) would give -5, not -3. Chained together, EVEN(3) then ODD of that result walks 3 → 4 → 5.' },
  arrow: { from: 'A2', to: 'C2' },
};
