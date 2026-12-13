import type { DiagramSpec } from './types';

export const lcm: DiagramSpec = {
  title: 'LCM finds 36 is the least common multiple of 12 and 18',
  formula: '=LCM(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number 1', 'Number 2', null, 'Result'],
    [12, 18, null, 36],
  ],
  args: [
    { name: 'number1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 12 — the same pair GCD uses.' },
    { name: 'number2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 18.' },
  ],
  result: { ref: 'D2', note: 'LCM finds 36, the smallest number both 12 and 18 divide into evenly. GCD(12, 18) finds 6 on this same pair instead — the largest number that divides both.' },
  arrow: { from: 'B2', to: 'D2' },
};
