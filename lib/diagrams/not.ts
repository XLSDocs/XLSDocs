import type { DiagramSpec } from './types';

export const notFn: DiagramSpec = {
  title: 'NOT flips the result of A2="Approved" — since that test is FALSE, NOT returns TRUE',
  formula: '=NOT(A2="Approved")',
  formulaCell: 'C2',
  columns: [{ width: 110 }, { width: 30 }, { width: 90, align: 'center' }],
  rows: [
    ['Status', null, 'Result'],
    ['Pending', null, 'TRUE'],
  ],
  args: [
    { name: 'logical', ref: 'A2', color: 'blue', note: 'A2 holds "Pending" — the test A2="Approved" evaluates to FALSE.' },
  ],
  result: { ref: 'C2', note: 'NOT reverses whatever its argument evaluates to — since A2="Approved" is FALSE (the status is "Pending", not "Approved"), NOT flips it to TRUE.' },
  arrow: { from: 'A2', to: 'C2' },
};
