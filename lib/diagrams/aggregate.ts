import type { DiagramSpec } from './types';

export const aggregate: DiagramSpec = {
  title: 'AGGREGATE skips the #DIV/0! in the same range and sums 10 + 20 + 30 = 60',
  formula: '=AGGREGATE(A2, B2, D2:D5)',
  formulaCell: 'F2',
  columns: [
    { width: 100, align: 'right' },
    { width: 70, align: 'right' },
    { width: 30 },
    { width: 90, align: 'left' },
    { width: 30 },
    { width: 70, align: 'right' },
  ],
  rows: [
    ['Function_num', 'Options', null, 'Value', null, 'Result'],
    [9, 6, null, 10, null, 60],
    [null, null, null, 20],
    [null, null, null, '#DIV/0!'],
    [null, null, null, 30],
  ],
  args: [
    { name: 'function_num', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 9 — selects SUM as the calculation to run.' },
    { name: 'options', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 6 — tells AGGREGATE to ignore error values while calculating.' },
    { name: 'ref1', ref: 'D2:D5', color: 'purple', badgeAt: 'D5', note: 'D2:D5 holds the exact same 10, 20, #DIV/0!, 30 SUBTOTAL\'s own page uses.' },
  ],
  result: { ref: 'F2', note: 'With option 6 set, AGGREGATE skips the #DIV/0! entirely and sums just the 3 real numbers: 10+20+30 = 60. SUBTOTAL has no option to ignore errors — on this identical data, it returns #DIV/0! instead.' },
  arrow: { from: 'D2:D5', to: 'F2' },
};
