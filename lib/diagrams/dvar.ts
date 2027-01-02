import type { DiagramSpec } from './types';

export const dvar: DiagramSpec = {
  title: 'DVAR estimates the sample variance of the 2 East records, 7,220,000 — the squared-dollar number DSTDEV’s square root turns back into plain dollars',
  formula: '=DVAR(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 80, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 100, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 7220000],
    ['West', 4400],
    ['East', 6800],
    ['East', 3000],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the same database DSUM, DMAX, DMIN, and DSTDEV use — header row included, plus 4 records: West (5000, 4400) and East (6800, 3000).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'DVAR treats the 2 matching East records (6800, 3000) as a sample: mean 4900, each record 1,900 away, squared and summed, then divided by n−1 (1) = 7,220,000. DSTDEV on the same data is its square root, ≈2687.01. DVAR needs at least 2 matching records; with only 1, it returns #DIV/0!.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
