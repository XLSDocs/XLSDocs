import type { DiagramSpec } from './types';

export const stdev: DiagramSpec = {
  title: 'STDEV is the legacy name for STDEV.S — same sample data, same 1.58 result',
  formula: '=STDEV(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, '1.58'],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 5 values STDEV.S and STDEV.P both use.' },
  ],
  result: { ref: 'C2', note: 'STDEV divides the total squared deviation (10) by 4 (n-1) before taking the square root, giving 1.58 — identical to STDEV.S on this exact data, since STDEV is just its older name.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
