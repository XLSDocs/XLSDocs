import type { DiagramSpec } from './types';

export const csch: DiagramSpec = {
  title: 'CSCH(2) \u2248 0.2757 \u2014 the reciprocal of SINH',
  formula: '=CSCH(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [2, null, '0.2757'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2 — not an angle, just a plain real number.' },
  ],
  result: {
    ref: 'C2',
    note: 'CSCH(2) \u2248 0.2757 \u2014 the reciprocal of SINH(2) \u2248 3.6269 (1/3.6269 \u2248 0.2757). Unlike COTH, CSCH shrinks toward 0 as the input grows, since SINH itself grows without bound.',
  },
  arrow: { from: 'A2', to: 'C2' },
};
