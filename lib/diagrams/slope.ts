import type { DiagramSpec } from './types';

export const slope: DiagramSpec = {
  title: 'SLOPE finds 2 — for every 1-unit rise in X, Y rises by 2, on CORREL\'s perfect-correlation data',
  formula: '=SLOPE(B2:B4, A2:A4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, 2],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'known_ys', ref: 'B2:B4', color: 'blue', badgeSide: 'left', badgeAt: 'B4', note: 'known_ys comes FIRST — B2:B4 holds 2, 4, 6, the Y values, even though Y sits in the 2nd column.' },
    { name: 'known_xs', ref: 'A2:A4', color: 'red', badgeSide: 'left', badgeAt: 'A4', note: 'known_xs comes second — A2:A4 holds 1, 2, 3, the X values. Swapping the two arguments is a common mistake.' },
  ],
  result: { ref: 'D2', note: 'SLOPE returns 2 — Y rises by exactly 2 for every 1-unit rise in X, the same perfect relationship CORREL rates 1.00 on this identical data. INTERCEPT on this same data returns 0, since the line passes through the origin.' },
  arrow: { from: 'B2:B4', to: 'D2' },
};
