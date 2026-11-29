import type { DiagramSpec } from './types';

export const choose: DiagramSpec = {
  title: 'CHOOSE returns the 3rd item — "Gold" — since B2 holds 3',
  formula: '=CHOOSE(B2, "Bronze", "Silver", "Gold", "Platinum")',
  formulaCell: 'D2',
  columns: [{ width: 80 }, { width: 60, align: 'right' }, { width: 30 }, { width: 90 }],
  rows: [
    ['Customer', 'Tier#', null, 'Result'],
    ['Acme', 3, null, 'Gold'],
  ],
  args: [
    { name: 'index_num', ref: 'B2', color: 'blue', badgeSide: 'left', note: 'B2 holds 3.' },
  ],
  result: { ref: 'D2', note: 'CHOOSE counts value1, value2, ... and returns the 3rd one: "Gold" (Bronze=1st, Silver=2nd, Platinum=4th).' },
  arrow: { from: 'B2', to: 'D2' },
};
