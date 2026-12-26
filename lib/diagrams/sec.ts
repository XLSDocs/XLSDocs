import type { DiagramSpec } from './types';

export const sec: DiagramSpec = {
  title: 'SEC(30°) ≈ 1.1547 — the reciprocal of COS',
  formula: '=SEC(B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Degrees', 'Radians', null, 'Result'],
    [30, '0.5236', null, '1.1547'],
  ],
  args: [
    { name: 'number', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 0.5236 radians — the result of RADIANS(30), the angle in column A. SEC always expects radians, never degrees.' },
  ],
  result: { ref: 'D2', note: 'SEC(30°) ≈ 1.1547 — the reciprocal of COS(30°) ≈ 0.866 (1/0.866 ≈ 1.1547). Since COS never exceeds 1, SEC never falls below 1 in absolute value.' },
  arrow: { from: 'B2', to: 'D2' },
};
