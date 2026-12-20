import type { DiagramSpec } from './types';

export const devsq: DiagramSpec = {
  title: 'DEVSQ finds 10, the sum of squared deviations of 1 through 5 — the exact number VAR.P and VAR.S divide',
  formula: '=DEVSQ(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, 10],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 1, 2, 3, 4, 5 dataset used on the STDEV.P/STDEV.S/VAR.P/VAR.S/AVEDEV pages. The mean is 3.' },
  ],
  result: { ref: 'C2', note: 'DEVSQ squares each value\'s distance from the mean and adds them up: (1-3)²+(2-3)²+(3-3)²+(4-3)²+(5-3)² = 4+1+0+1+4 = 10. VAR.P on this exact data is just this 10 divided by 5 (giving 2); VAR.S divides by 4 instead (giving 2.5).' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
