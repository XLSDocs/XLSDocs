import type { DiagramSpec } from './types';

export const sinh: DiagramSpec = {
  title: 'SINH(2) ≈ 3.6269 — the hyperbolic sine, unbounded and growing fast',
  formula: '=SINH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [2, null, 3.6269],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2 — not an angle, just a plain real number.' },
  ],
  result: { ref: 'C2', note: 'SINH(2) ≈ 3.6269 — the hyperbolic sine, unbounded and growing fast as the input grows. COSH(2) ≈ 3.7622 and TANH(2) ≈ 0.9640 on this same input.' },
  arrow: { from: 'A2', to: 'C2' },
};
