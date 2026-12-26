import type { DiagramSpec } from './types';

export const acosh: DiagramSpec = {
  title: 'ACOSH(3.7622) = 2 — inverting COSH(2) back to 2',
  formula: '=ACOSH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [3.7622, null, 2],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 3.7622 — the exact COSH(2) result from the hyperbolic-cosine diagram.' },
  ],
  result: { ref: 'C2', note: 'ACOSH(3.7622) = 2 — inverting COSH(2) back to 2. Unlike ASINH, the input must be 1 or greater, and the result is always ≥ 0, so ACOSH would never recover a negative x.' },
  arrow: { from: 'A2', to: 'C2' },
};
