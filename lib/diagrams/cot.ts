import type { DiagramSpec } from './types';

export const cot: DiagramSpec = {
  title: 'COT(30°) ≈ 1.7321 — the reciprocal of TAN',
  formula: '=COT(B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Degrees', 'Radians', null, 'Result'],
    [30, '0.5236', null, '1.7321'],
  ],
  args: [
    { name: 'number', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 0.5236 radians — the result of RADIANS(30), the angle in column A. COT always expects radians, never degrees.' },
  ],
  result: { ref: 'D2', note: 'COT(30°) ≈ 1.7321 — the reciprocal of TAN(30°) ≈ 0.577 (1/0.577 ≈ 1.7321), equivalently COS(30°)/SIN(30°) = 0.866/0.5.' },
  arrow: { from: 'B2', to: 'D2' },
};
