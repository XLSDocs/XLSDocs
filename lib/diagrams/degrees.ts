import type { DiagramSpec } from './types';

export const degrees: DiagramSpec = {
  title: 'DEGREES(0.5236) = 30 — the inverse of RADIANS, converting straight back to degrees',
  formula: '=DEGREES(A2)',
  formulaCell: 'C2',
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Radians', null, 'Result (deg)'],
    ['0.5236', null, 30],
  ],
  args: [
    { name: 'angle', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 0.5236 radians — the exact value RADIANS(30) returns.' },
  ],
  result: { ref: 'C2', note: 'DEGREES(0.5236) = 30 — converting straight back to degrees. This is also how ASIN, ACOS, and ATAN\'s radian results on this site get turned into a degree value readers actually recognize.' },
  arrow: { from: 'A2', to: 'C2' },
};
