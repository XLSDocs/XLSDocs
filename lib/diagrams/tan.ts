import type { DiagramSpec } from './types';

export const tan: DiagramSpec = {
  title: 'TAN(30°) ≈ 0.577 — unlike SIN/COS, TAN\'s result isn\'t bounded between -1 and 1',
  formula: '=TAN(B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Degrees', 'Radians', null, 'Result'],
    [30, '0.5236', null, '0.58'],
  ],
  args: [
    { name: 'number', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 0.5236 radians — the result of RADIANS(30), the angle in column A. TAN always expects radians, never degrees.' },
  ],
  result: { ref: 'D2', note: 'TAN(30°) ≈ 0.577, unbounded unlike SIN/COS. SIN returns exactly 0.5 and COS returns ≈0.866 for this exact same angle.' },
  arrow: { from: 'B2', to: 'D2' },
};
