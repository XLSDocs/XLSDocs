import type { DiagramSpec } from './types';

export const daverage: DiagramSpec = {
  title: 'DAVERAGE averages the 2 East records — (6800 + 3000) ÷ 2 — DSUM’s averaging counterpart',
  formula: '=DAVERAGE(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 80, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 4900],
    ['West', 4400],
    ['East', 6800],
    ['East', 3000],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the same database DSUM uses — header row included, plus 4 records: West (5000, 4400) and East (6800, 3000).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'DAVERAGE averages Amount for the 2 matching East records: (6800 + 3000) ÷ 2 = 4900. With zero matching records, DAVERAGE returns #DIV/0! instead of DSUM’s 0, since there’s nothing to divide by.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
