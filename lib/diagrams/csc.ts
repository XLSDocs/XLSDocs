import type { DiagramSpec } from './types';

export const csc: DiagramSpec = {
  title: 'CSC(30°) = 2 — the reciprocal of SIN, a clean round number here',
  formula: '=CSC(B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Degrees', 'Radians', null, 'Result'],
    [30, '0.5236', null, 2],
  ],
  args: [
    { name: 'number', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 0.5236 radians — the result of RADIANS(30), the angle in column A. CSC always expects radians, never degrees.' },
  ],
  result: { ref: 'D2', note: 'CSC(30°) = 2 exactly — the reciprocal of SIN(30°) = 0.5 (1/0.5 = 2). Since SIN never exceeds 1, CSC never falls below 1 in absolute value.' },
  arrow: { from: 'B2', to: 'D2' },
};
