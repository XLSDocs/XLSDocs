import type { DiagramSpec } from './types';

export const subtotal: DiagramSpec = {
  title: 'SUBTOTAL propagates the #DIV/0! in this range straight through, just like plain SUM',
  formula: '=SUBTOTAL(9, A2:A5)',
  formulaCell: 'C2',
  columns: [{ width: 90, align: 'left' }, { width: 30 }, { width: 90, align: 'left' }],
  rows: [
    ['Value', null, 'Result'],
    [10, null, '#DIV/0!'],
    [20],
    ['#DIV/0!'],
    [30],
  ],
  args: [
    { name: 'ref1', ref: 'A2:A5', color: 'blue', badgeAt: 'A5', note: 'A2:A5 holds 10, 20, 30, and one #DIV/0! error mixed in — function_num 9 means SUM.' },
  ],
  result: { ref: 'C2', note: 'Since A4 is an error, SUBTOTAL(9, A2:A5) returns #DIV/0! too — the same propagation plain SUM would give. AGGREGATE can skip the error entirely instead, on this exact same data.' },
  arrow: { from: 'A2:A5', to: 'C2' },
};
