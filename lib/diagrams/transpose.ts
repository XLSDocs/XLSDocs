import type { DiagramSpec } from './types';

export const transpose: DiagramSpec = {
  title: 'TRANSPOSE flips A1:C2 (2 rows × 3 columns) into E1:F3 (3 rows × 2 columns)',
  formula: '=TRANSPOSE(A1:C2)',
  formulaCell: 'E1',
  headerRow: false,
  columns: [{ width: 70, align: 'left' }, { width: 70, align: 'left' }, { width: 70, align: 'left' }, { width: 30 }, { width: 70, align: 'left' }, { width: 60, align: 'right' }],
  rows: [
    ['Jan', 'Feb', 'Mar', null, 'Jan', 100],
    [100, 150, 200, null, 'Feb', 150],
    [null, null, null, null, 'Mar', 200],
  ],
  args: [
    { name: 'array', ref: 'A1:C2', color: 'blue', note: 'A1:C2 is 2 rows by 3 columns.' },
  ],
  result: { ref: 'E1:F3', note: 'TRANSPOSE flips it to 3 rows by 2 columns — each original column becomes a row.' },
  arrow: { from: 'A1:C2', to: 'E1:F3' },
};
