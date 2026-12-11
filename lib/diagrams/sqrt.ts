import type { DiagramSpec } from './types';

export const sqrt: DiagramSpec = {
  title: 'SQRT finds the positive square root of 16, which is 4',
  formula: '=SQRT(A2)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [16, null, 4],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 16.' },
  ],
  result: { ref: 'C2', note: 'SQRT returns the positive square root of 16, which is 4. POWER(16, 0.5) computes the exact same thing using a fractional exponent instead of a dedicated square-root function.' },
  arrow: { from: 'A2', to: 'C2' },
};
