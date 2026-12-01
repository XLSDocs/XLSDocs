import type { DiagramSpec } from './types';

export const npv: DiagramSpec = {
  title: 'NPV discounts 4 future cash flows at 8% per period and sums them into a single value of 15452.11',
  formula: '=NPV(A2, C2:C5)',
  formulaCell: 'E2',
  columns: [
    { width: 70, align: 'right' },
    { width: 30 },
    { width: 90, align: 'right' },
    { width: 30 },
    { width: 90, align: 'right' },
  ],
  rows: [
    ['Rate', null, 'Cash flow', null, 'NPV'],
    ['8%', null, 3000, null, 15452.11],
    [null, null, 4200],
    [null, null, 6800],
    [null, null, 5000],
  ],
  args: [
    { name: 'rate', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 8%, the discount rate applied to each future cash flow.' },
    { name: 'value1', ref: 'C2:C5', color: 'red', badgeSide: 'left', note: 'C2:C5 lists 4 end-of-period cash flows: 3000, 4200, 6800, 5000.' },
  ],
  result: { ref: 'E2', note: 'NPV discounts each cash flow back to today at 8% per period and sums them — 2777.78 + 3600.31 + 5398.87 + 3675.15 = 15452.11.' },
  arrow: { from: 'C2:C5', to: 'E2' },
};
