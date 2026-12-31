import type { DiagramSpec } from './types';

export const sech: DiagramSpec = {
  title: 'SECH(2) \u2248 0.2658 \u2014 the reciprocal of COSH',
  formula: '=SECH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [2, null, '0.2658'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2 \u2014 not an angle, just a plain real number.' },
  ],
  result: {
    ref: 'C2',
    note: 'SECH(2) \u2248 0.2658 \u2014 the reciprocal of COSH(2) \u2248 3.7622 (1/3.7622 \u2248 0.2658). Since COSH is never less than 1, SECH is never greater than 1 \u2014 and unlike SEC, it never raises #DIV/0!, since COSH never reaches 0.',
  },
  arrow: { from: 'A2', to: 'C2' },
};
