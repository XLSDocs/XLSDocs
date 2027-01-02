import type { DiagramSpec } from './types';

export const skewP: DiagramSpec = {
  title: 'SKEW.P finds 0.66 on the same data SKEW scores 0.8185 — smaller in magnitude since it uses the population form of standard deviation',
  formula: '=SKEW.P(A2:A9)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [2, null, 0.66],
    [4],
    [4],
    [4],
    [5],
    [5],
    [7],
    [9],
  ],
  args: [
    { name: 'number1', ref: 'A2:A9', color: 'blue', badgeSide: 'left', badgeAt: 'A9', note: 'A2:A9 holds the same 8 values SKEW measures: 2, 4, 4, 4, 5, 5, 7, 9.' },
  ],
  result: { ref: 'C2', note: 'SKEW.P shares SKEW’s idea of measuring right-skew from that single high outlier (9), but uses population standard deviation instead of sample — giving a smaller magnitude here: 0.66 vs SKEW’s 0.8185 on the exact same data.' },
  arrow: { from: 'A2:A9', to: 'C2' },
};
