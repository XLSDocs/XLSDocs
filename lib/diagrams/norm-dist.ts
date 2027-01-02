import type { DiagramSpec } from './types';

export const normDist: DiagramSpec = {
  title: 'NORM.DIST finds 0.8413 — about 84% of IQ scores (mean 100, SD 15) fall at or below 115, one standard deviation above the mean',
  formula: '=NORM.DIST(A2, B2, C2, D2)',
  formulaCell: 'F2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 80, align: 'right' }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['x', 'Mean', 'SD', 'Cumulative', null, 'Result'],
    [115, 100, 15, 'TRUE', null, 0.8413],
  ],
  args: [
    { name: 'x', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 115 — one standard deviation above the mean.' },
    { name: 'mean', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 100, the distribution’s mean — IQ scores are modeled this way.' },
    { name: 'standard_dev', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is 15, the distribution’s standard deviation.' },
    { name: 'cumulative', ref: 'D2', color: 'amber', badgeSide: 'left', note: 'D2 is TRUE — return the cumulative probability, not just the curve’s height.' },
  ],
  result: { ref: 'F2', note: 'NORM.DIST finds 0.8413 — about 84% of scores fall at or below 115, matching the familiar "68% within 1 SD" rule. This is exactly NORM.S.DIST(1, TRUE) on the standardized z-score (115−100)/15 = 1 — NORM.DIST just performs that conversion internally.' },
  arrow: { from: 'D2', to: 'F2' },
};
