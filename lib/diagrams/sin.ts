import type { DiagramSpec } from './types';

export const sin: DiagramSpec = {
  title: 'SIN(30°) = 0.5 — one of trigonometry\'s best-known values',
  formula: '=SIN(B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Degrees', 'Radians', null, 'Result'],
    [30, '0.5236', null, 0.5],
  ],
  args: [
    { name: 'number', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 0.5236 radians — the result of RADIANS(30), the angle in column A. SIN always expects radians, never degrees.' },
  ],
  result: { ref: 'D2', note: 'SIN(30°) = 0.5 exactly. COS returns ≈0.866 and TAN returns ≈0.577 for this exact same angle.' },
  arrow: { from: 'B2', to: 'D2' },
};
