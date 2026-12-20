import type { DiagramSpec } from './types';

export const intercept: DiagramSpec = {
  title: 'INTERCEPT finds 0 — the regression line passes through the origin, on CORREL\'s perfect-correlation data',
  formula: '=INTERCEPT(B2:B4, A2:A4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, 0],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'known_ys', ref: 'B2:B4', color: 'blue', badgeSide: 'left', badgeAt: 'B4', note: 'known_ys comes FIRST — B2:B4 holds 2, 4, 6, the Y values, even though Y sits in the 2nd column. Same argument order as SLOPE.' },
    { name: 'known_xs', ref: 'A2:A4', color: 'red', badgeSide: 'left', badgeAt: 'A4', note: 'known_xs comes second — A2:A4 holds 1, 2, 3, the X values.' },
  ],
  result: { ref: 'D2', note: 'INTERCEPT returns 0 — the regression line predicts Y=0 when X=0, since every Y value here is exactly double its X with nothing added. SLOPE on this same data returns 2, the line\'s steepness; together the two fully describe it: Y = 2X + 0.' },
  arrow: { from: 'B2:B4', to: 'D2' },
};
