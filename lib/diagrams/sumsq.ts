import type { DiagramSpec } from './types';

export const sumsq: DiagramSpec = {
  title: 'SUMSQ finds 55, the sum of 1 through 5 squared — contrast DEVSQ\'s 10 on the same data',
  formula: '=SUMSQ(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, 55],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 1, 2, 3, 4, 5 dataset used on the DEVSQ/STDEV/VAR/AVEDEV pages.' },
  ],
  result: { ref: 'C2', note: 'SUMSQ squares each raw value and adds them up: 1²+2²+3²+4²+5² = 1+4+9+16+25 = 55. DEVSQ on this exact same data returns 10 instead — it squares each value\'s distance from the mean (3) first, not the raw value itself.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
