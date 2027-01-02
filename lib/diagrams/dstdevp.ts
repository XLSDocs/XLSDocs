import type { DiagramSpec } from './types';

export const dstdevp: DiagramSpec = {
  title: 'DSTDEVP finds the population standard deviation of the 2 East records, exactly 1900 — precisely how far each one sits from the mean, 4900',
  formula: '=DSTDEVP(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 80, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 90, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 1900],
    ['West', 4400],
    ['East', 6800],
    ['East', 3000],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the same database DVARP uses — header row included, plus 4 records: West (5000, 4400) and East (6800, 3000).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'DSTDEVP is the square root of DVARP on the same data: √3,610,000 = 1,900 — which, with only 2 records, is exactly how far each one (6800, 3000) sits from their mean, 4900. DSTDEV on the same data returns the larger ≈2687.01, since it divides by n−1 instead of n.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
