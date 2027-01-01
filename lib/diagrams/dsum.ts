import type { DiagramSpec } from './types';

export const dsum: DiagramSpec = {
  title: 'DSUM sums Amount for the 2 East records — 6800 + 3000 — using a separate criteria range instead of inline conditions',
  formula: '=DSUM(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 80, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 9800],
    ['West', 4400],
    ['East', 6800],
    ['East', 3000],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the database — header row included, plus 4 records: West (5000, 4400) and East (6800, 3000).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'DSUM matches the criteria range’s Region header to the database’s, then sums Amount for every record where Region is East: 6800 + 3000 = 9800. field is passed as the text "Amount" rather than a range — it just names which database column to total.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
