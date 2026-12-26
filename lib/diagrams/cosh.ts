import type { DiagramSpec } from './types';

export const cosh: DiagramSpec = {
  title: 'COSH(2) ≈ 3.7622 — the hyperbolic cosine, always 1 or greater',
  formula: '=COSH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [2, null, 3.7622],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2 — not an angle, just a plain real number.' },
  ],
  result: { ref: 'C2', note: 'COSH(2) ≈ 3.7622 — always 1 or greater regardless of whether the input is positive or negative, with the minimum (exactly 1) at 0. SINH(2) ≈ 3.6269 and TANH(2) ≈ 0.9640 on this same input.' },
  arrow: { from: 'A2', to: 'C2' },
};
