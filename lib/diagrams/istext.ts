import type { DiagramSpec } from './types';

export const istext: DiagramSpec = {
  title: 'ISTEXT checks whether A2 holds text — "Pending" does, so the result is TRUE',
  formula: '=ISTEXT(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    ['Pending', null, 'TRUE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds "Pending", a text string.' },
  ],
  result: { ref: 'C2', note: 'ISTEXT checks whether a cell holds text — since A2 is the string "Pending", the result is TRUE. A number or a blank cell would both return FALSE.' },
  arrow: { from: 'A2', to: 'C2' },
};
