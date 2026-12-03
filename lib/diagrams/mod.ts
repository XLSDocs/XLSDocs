import type { DiagramSpec } from './types';

export const mod: DiagramSpec = {
  title: 'MOD divides 17 by 5 and keeps only the remainder, 2',
  formula: '=MOD(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Divisor', null, 'Result'],
    [17, 5, null, 2],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 17.' },
    { name: 'divisor', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 5.' },
  ],
  result: { ref: 'D2', note: 'MOD divides 17 by 5, which goes in 3 times with 2 left over — the remainder, 2, is what MOD returns.' },
  arrow: { from: 'B2', to: 'D2' },
};
