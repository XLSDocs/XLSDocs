import type { DiagramSpec } from './types';

export const acoth: DiagramSpec = {
  title: 'ACOTH(1.0373) = 2 — inverting COTH(2) back to 2',
  formula: '=ACOTH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    ['1.0373', null, 2],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 1.0373 — the exact COTH(2) result from the hyperbolic-cotangent diagram.' },
  ],
  result: { ref: 'C2', note: 'ACOTH(1.0373) = 2 — inverting COTH(2) back to 2 exactly. The input must have an absolute value greater than 1, the opposite restriction from ATANH, which requires |x| less than 1.' },
  arrow: { from: 'A2', to: 'C2' },
};
