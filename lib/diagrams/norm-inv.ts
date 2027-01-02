import type { DiagramSpec } from './types';

export const normInv: DiagramSpec = {
  title: 'NORM.INV reverses NORM.DIST exactly — 0.9772 rounds back to 130, the value NORM.DIST(130, 100, 15, TRUE) derived it from',
  formula: '=NORM.INV(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [{ width: 80, align: 'right' }, { width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Probability', 'Mean', 'SD', null, 'Result'],
    [0.9772, 100, 15, null, 130],
  ],
  args: [
    { name: 'probability', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 0.9772 — the exact cumulative probability NORM.DIST(130, 100, 15, TRUE) returns.' },
    { name: 'mean', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 100, the same mean NORM.DIST uses.' },
    { name: 'standard_dev', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is 15, the same standard deviation NORM.DIST uses.' },
  ],
  result: { ref: 'E2', note: 'NORM.INV reverses NORM.DIST exactly: since NORM.DIST(130, 100, 15, TRUE) returns 0.9772, NORM.INV(0.9772, 100, 15) rounds back to that same 130 — the value at the 97.72nd percentile of this IQ distribution.' },
  arrow: { from: 'C2', to: 'E2' },
};
