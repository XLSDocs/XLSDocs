import type { DiagramSpec } from './types';

export const acot: DiagramSpec = {
  title: 'ACOT(1.7321) = 0.5236 rad (30°) — inverting COT(30°) back to its original angle',
  formula: '=ACOT(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result (rad)'],
    ['1.7321', null, '0.5236'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 1.7321 — the exact COT(30°) result from the cotangent diagram.' },
  ],
  result: { ref: 'C2', note: 'ACOT(1.7321) = 0.5236 rad (30°) — inverting COT(30°) back to the original angle. Unlike ATAN, ACOT\'s result range is 0 to π, not -π/2 to π/2.' },
  arrow: { from: 'A2', to: 'C2' },
};
