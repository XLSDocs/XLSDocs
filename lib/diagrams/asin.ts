import type { DiagramSpec } from './types';

export const asin: DiagramSpec = {
  title: 'ASIN(0.5) = 0.5236 radians — exactly 30°, inverting SIN(30°)\'s own 0.5 result',
  formula: '=ASIN(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Value', null, 'Result (rad)'],
    [0.5, null, '0.5236'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 0.5 — the sine of a 30° angle.' },
  ],
  result: { ref: 'C2', note: 'ASIN(0.5) = 0.5236 radians, which is exactly 30° (confirm with DEGREES(0.5236) = 30) — inverting SIN back to the angle it came from.' },
  arrow: { from: 'A2', to: 'C2' },
};
