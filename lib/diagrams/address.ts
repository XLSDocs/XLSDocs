import type { DiagramSpec } from './types';

export const address: DiagramSpec = {
  title: 'ADDRESS turns row 2, column 3 into the text "$C$2" — a reference built from numbers, not a real link to that cell',
  formula: '=ADDRESS(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'left' }],
  rows: [
    ['Row', 'Column', null, 'Result'],
    [2, 3, null, '$C$2'],
  ],
  args: [
    { name: 'row_num', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2, the row number.' },
    { name: 'column_num', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 holds 3, the column number — column C.' },
  ],
  result: { ref: 'D2', note: 'ADDRESS returns the text "$C$2" — the cell address built from row 2 and column 3, with dollar signs marking an absolute reference by default. It\'s plain text, not a working link; wrap it in INDIRECT to actually read that cell\'s value.' },
  arrow: { from: 'B2', to: 'D2' },
};
