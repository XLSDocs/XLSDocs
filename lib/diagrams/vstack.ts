import type { DiagramSpec } from './types';

export const vstack: DiagramSpec = {
  title: 'VSTACK stacks A1:A3 (3 rows) on top of C1:C2 (2 rows) into one 5-row column spilling into E1:E5',
  formula: '=VSTACK(A1:A3, C1:C2)',
  formulaCell: 'E1',
  headerRow: false,
  columns: [
    { width: 60, align: 'left' },
    { width: 30 },
    { width: 60, align: 'left' },
    { width: 30 },
    { width: 60, align: 'left' },
  ],
  rows: [
    ['Pear', null, 'Kiwi', null, 'Pear'],
    ['Lime', null, 'Plum', null, 'Lime'],
    ['Fig', null, null, null, 'Fig'],
    [null, null, null, null, 'Kiwi'],
    [null, null, null, null, 'Plum'],
  ],
  args: [
    { name: 'array1', ref: 'A1:A3', color: 'blue', note: 'A1:A3 is one column of 3 fruit names.' },
    { name: 'array2', ref: 'C1:C2', color: 'red', note: 'C1:C2 is a second column of 2 more — VSTACK doesn’t need equal row counts, just the same number of columns.' },
  ],
  result: { ref: 'E1:E5', note: 'VSTACK stacks array1 on top of array2, in order, into one 5-row column — 3 rows from A1:A3 followed by 2 from C1:C2.' },
  arrow: { from: 'C1:C2', to: 'E1:E5' },
};
