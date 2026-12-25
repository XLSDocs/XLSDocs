import type { DiagramSpec } from './types';

export const atan: DiagramSpec = {
  title: 'ATAN(0.5774) = 0.5236 radians — exactly 30°, inverting TAN(30°)\'s own ≈0.577 result',
  formula: '=ATAN(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Value', null, 'Result (rad)'],
    ['0.5774', null, '0.5236'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 0.5774 — the tangent of a 30° angle.' },
  ],
  result: { ref: 'C2', note: 'ATAN(0.5774) = 0.5236 radians, which is exactly 30° (confirm with DEGREES(0.5236) = 30) — inverting TAN back to the angle it came from. Unlike ASIN/ACOS, ATAN accepts any real value, not just -1 to 1.' },
  arrow: { from: 'A2', to: 'C2' },
};
