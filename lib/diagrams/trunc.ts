import type { DiagramSpec } from './types';

export const trunc: DiagramSpec = {
  title: 'TRUNC simply discards the decimal from -3.7, landing on -3 with no rounding at all',
  formula: '=TRUNC(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [-3.7, null, -3],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -3.7.' },
  ],
  result: { ref: 'C2', note: 'TRUNC simply discards everything after the decimal point, with no rounding at all — -3.7 becomes -3. INT would instead round down to the next lower integer, -4, since it always rounds toward negative infinity.' },
  arrow: { from: 'A2', to: 'C2' },
};
