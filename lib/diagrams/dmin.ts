import type { DiagramSpec } from './types';

export const dmin: DiagramSpec = {
  title: 'DMIN finds the smallest Amount among the 2 East records, 3000 — DMAX’s counterpart at the other end of the scale',
  formula: '=DMIN(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 80, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 3000],
    ['West', 4400],
    ['East', 6800],
    ['East', 3000],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the same database DSUM and DMAX use — header row included, plus 4 records: West (5000, 4400) and East (6800, 3000).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'DMIN finds the smallest Amount among the 2 matching East records: min(6800, 3000) = 3000 — DMAX on the same data returns 6800, the largest of the same pair.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
