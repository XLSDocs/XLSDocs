import type { DiagramSpec } from './types';

export const dcount: DiagramSpec = {
  title: 'DCOUNT counts only 1 of the 2 matching East records — the other’s Amount is text, "Pending", not a number',
  formula: '=DCOUNT(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 90, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 1],
    ['West', 4400],
    ['East', 6800],
    ['East', 'Pending'],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the database — header row included. The same West/East records DSUM uses, except one East row’s Amount is text: "Pending".' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'Both East rows match the criteria, but DCOUNT only counts a record if Amount holds an actual number — B4 (6800) counts, B5 ("Pending") doesn’t, so the result is 1, not 2. DCOUNTA would count both, since it accepts any non-blank value.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
