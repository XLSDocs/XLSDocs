import type { DiagramSpec } from './types';

export const coth: DiagramSpec = {
  title: 'COTH(2) ≈ 1.0373 — the reciprocal of TANH',
  formula: '=COTH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [2, null, '1.0373'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2 — not an angle, just a plain real number.' },
  ],
  result: { ref: 'C2', note: 'COTH(2) ≈ 1.0373 — the reciprocal of TANH(2) ≈ 0.9640 (1/0.9640 ≈ 1.0373). Like TANH, COTH approaches 1 as the input grows, but from above rather than below.' },
  arrow: { from: 'A2', to: 'C2' },
};
