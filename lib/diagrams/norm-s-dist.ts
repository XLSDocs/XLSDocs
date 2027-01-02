import type { DiagramSpec } from './types';

export const normSDist: DiagramSpec = {
  title: 'NORM.S.DIST finds 0.8413 at z=1 — identical to NORM.DIST’s result on its standardized IQ example',
  formula: '=NORM.S.DIST(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 80, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['z', 'Cumulative', null, 'Result'],
    [1, 'TRUE', null, 0.8413],
  ],
  args: [
    { name: 'z', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 1 — the standardized form of NORM.DIST’s x=115, mean=100, standard_dev=15 example: (115−100)/15 = 1.' },
    { name: 'cumulative', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is TRUE — return the cumulative probability, not just the curve’s height.' },
  ],
  result: { ref: 'D2', note: 'NORM.S.DIST finds 0.8413 — identical to NORM.DIST(115, 100, 15, TRUE) on the original-scale IQ example, since z=1 is exactly that example’s standardized value. NORM.S.DIST always assumes mean 0 and standard deviation 1; NORM.DIST handles any other mean and standard_dev directly.' },
  arrow: { from: 'B2', to: 'D2' },
};
