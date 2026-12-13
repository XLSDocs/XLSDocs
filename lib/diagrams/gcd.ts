import type { DiagramSpec } from './types';

export const gcd: DiagramSpec = {
  title: 'GCD finds 6 is the greatest common divisor of 12 and 18',
  formula: '=GCD(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number 1', 'Number 2', null, 'Result'],
    [12, 18, null, 6],
  ],
  args: [
    { name: 'number1', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 12.' },
    { name: 'number2', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 18 — the same pair LCM uses.' },
  ],
  result: { ref: 'D2', note: 'GCD finds 6, the largest number that divides both 12 and 18 evenly. LCM(12, 18) finds 36 on this same pair instead — the smallest number both divide into.' },
  arrow: { from: 'B2', to: 'D2' },
};
