import type { DiagramSpec } from './types';

export const tanh: DiagramSpec = {
  title: 'TANH(2) ≈ 0.9640 — the one hyperbolic function that stays bounded',
  formula: '=TANH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [2, null, 0.9640],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2 — not an angle, just a plain real number.' },
  ],
  result: { ref: 'C2', note: 'TANH(2) ≈ 0.9640 — always strictly between -1 and 1, computed as SINH(2)/COSH(2) = 3.6269/3.7622. The one hyperbolic function of the three that\'s bounded.' },
  arrow: { from: 'A2', to: 'C2' },
};
