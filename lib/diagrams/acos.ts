import type { DiagramSpec } from './types';

export const acos: DiagramSpec = {
  title: 'ACOS(0.8660) = 0.5236 radians — exactly 30°, inverting COS(30°)\'s own ≈0.866 result',
  formula: '=ACOS(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Value', null, 'Result (rad)'],
    ['0.8660', null, '0.5236'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 0.8660 — the cosine of a 30° angle.' },
  ],
  result: { ref: 'C2', note: 'ACOS(0.8660) = 0.5236 radians, which is exactly 30° (confirm with DEGREES(0.5236) = 30) — inverting COS back to the angle it came from.' },
  arrow: { from: 'A2', to: 'C2' },
};
