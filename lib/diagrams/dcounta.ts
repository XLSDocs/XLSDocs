import type { DiagramSpec } from './types';

export const dcounta: DiagramSpec = {
  title: 'DCOUNTA counts both matching East records, 2 — where DCOUNT on the same data returns only 1, since it skips the text value "Pending"',
  formula: '=DCOUNTA(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 90, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 2],
    ['West', 4400],
    ['East', 6800],
    ['East', 'Pending'],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the same database DCOUNT uses — header row included, 4 records, with one East row’s Amount as text: "Pending".' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'DCOUNTA counts any non-blank value in Amount, not just numbers — both East rows count, 6800 and "Pending" alike, so the result is 2. DCOUNT on the identical data returns 1, since it only recognizes 6800 as a number.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
