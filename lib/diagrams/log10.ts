import type { DiagramSpec } from './types';

export const log10: DiagramSpec = {
  title: 'LOG10(1000) = 3 — shorthand for LOG(number, 10)',
  formula: '=LOG10(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [1000, null, 3],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 1000, the number to take the base-10 logarithm of.' },
  ],
  result: { ref: 'C2', note: 'LOG10 is shorthand for LOG(number, 10) — since 10^3 = 1000, LOG10(1000) returns 3. Use LOG directly with a different base argument for any other base.' },
  arrow: { from: 'A2', to: 'C2' },
};
