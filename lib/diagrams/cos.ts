import type { DiagramSpec } from './types';

export const cos: DiagramSpec = {
  title: 'COS(30°) ≈ 0.866 — the same angle SIN and TAN both use, a different result',
  formula: '=COS(B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Degrees', 'Radians', null, 'Result'],
    [30, '0.5236', null, '0.87'],
  ],
  args: [
    { name: 'number', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 0.5236 radians — the result of RADIANS(30), the angle in column A. COS always expects radians, never degrees.' },
  ],
  result: { ref: 'D2', note: 'COS(30°) ≈ 0.866. SIN returns exactly 0.5 and TAN returns ≈0.577 for this exact same angle.' },
  arrow: { from: 'B2', to: 'D2' },
};
