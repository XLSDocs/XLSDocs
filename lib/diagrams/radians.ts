import type { DiagramSpec } from './types';

export const radians: DiagramSpec = {
  title: 'RADIANS(30) = 0.5236 — the exact radian value SIN, COS, and TAN all use for a 30° angle',
  formula: '=RADIANS(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Degrees', null, 'Result (rad)'],
    [30, null, '0.5236'],
  ],
  args: [
    { name: 'angle', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 30, an angle in degrees.' },
  ],
  result: { ref: 'C2', note: 'RADIANS(30) = 0.5236 — the same radian value SIN(30°), COS(30°), and TAN(30°) all convert from on their own pages. DEGREES(0.5236) converts it straight back to 30.' },
  arrow: { from: 'A2', to: 'C2' },
};
