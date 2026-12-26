import type { DiagramSpec } from './types';

export const atanh: DiagramSpec = {
  title: 'ATANH(0.9640) = 2 — inverting TANH(2) back to 2, with an unbounded result',
  formula: '=ATANH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [0.964, null, 2],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 0.9640 — the exact TANH(2) result from the hyperbolic-tangent diagram.' },
  ],
  result: { ref: 'C2', note: 'ATANH(0.9640) = 2 — inverting TANH(2) back to 2 exactly, for any real x. The result is unbounded, unlike ATAN, which caps at ±90°.' },
  arrow: { from: 'A2', to: 'C2' },
};
