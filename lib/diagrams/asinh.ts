import type { DiagramSpec } from './types';

export const asinh: DiagramSpec = {
  title: 'ASINH(3.6269) = 2 — inverting SINH(2) back to 2, with no restricted input range',
  formula: '=ASINH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [3.6269, null, 2],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 3.6269 — the exact SINH(2) result from the hyperbolic-sine diagram.' },
  ],
  result: { ref: 'C2', note: 'ASINH(3.6269) = 2 — inverting SINH(2) exactly back to 2, with no restricted input range or principal-value caveat, unlike ASIN.' },
  arrow: { from: 'A2', to: 'C2' },
};
