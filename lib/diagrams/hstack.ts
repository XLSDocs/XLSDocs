import type { DiagramSpec } from './types';

export const hstack: DiagramSpec = {
  title: 'HSTACK lays A1:A3 and C1:C3 side by side into one 3-row, 2-column block spilling into E1:F3',
  formula: '=HSTACK(A1:A3, C1:C3)',
  formulaCell: 'E1',
  headerRow: false,
  columns: [
    { width: 60, align: 'left' },
    { width: 30 },
    { width: 60, align: 'right' },
    { width: 30 },
    { width: 60, align: 'left' },
    { width: 60, align: 'right' },
  ],
  rows: [
    ['Pear', null, 12, null, 'Pear', 12],
    ['Lime', null, 5, null, 'Lime', 5],
    ['Fig', null, 9, null, 'Fig', 9],
  ],
  args: [
    { name: 'array1', ref: 'A1:A3', color: 'blue', note: 'A1:A3 is one column of 3 fruit names.' },
    { name: 'array2', ref: 'C1:C3', color: 'red', badgeSide: 'left', note: 'C1:C3 is a separate column of 3 quantities — it doesn’t need to sit next to A1:A3 on the sheet.' },
  ],
  result: { ref: 'E1:F3', note: 'HSTACK joins the two ranges side by side into a single 3×2 array, with no helper cells or manual copy-pasting.' },
  arrow: { from: 'C1:C3', to: 'E1:F3' },
};
