import type { DiagramSpec } from './types';

export const forecast: DiagramSpec = {
  title: 'FORECAST predicts 8 for X=4, extending the same line SLOPE and INTERCEPT describe',
  formula: '=FORECAST(D2, B2:B4, A2:A4)',
  formulaCell: 'F2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'x', null, 'Result'],
    [1, 2, null, 4, null, 8],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'x', ref: 'D2', color: 'purple', badgeSide: 'left', note: 'D2 is 4, the new X value to predict a Y for — one step past the known data.' },
    { name: 'known_ys', ref: 'B2:B4', color: 'blue', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 2, 4, 6 — the same known Y values SLOPE and INTERCEPT use.' },
    { name: 'known_xs', ref: 'A2:A4', color: 'red', badgeSide: 'left', badgeAt: 'A2', note: 'A2:A4 holds 1, 2, 3 — the same known X values.' },
  ],
  result: { ref: 'F2', note: 'FORECAST returns 8 — following SLOPE\'s line (Y = 2X + 0) one step past the known data, to X=4. It\'s the same calculation as the newer FORECAST.LINEAR.' },
  arrow: { from: 'D2', to: 'F2' },
};
