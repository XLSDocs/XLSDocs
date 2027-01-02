import type { DiagramSpec } from './types';

export const dvarp: DiagramSpec = {
  title: 'DVARP calculates the population variance of the 2 East records, 3,610,000 — exactly half of DVAR’s sample variance on the same data',
  formula: '=DVARP(A1:B5, "Amount", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 70 }, { width: 80, align: 'right' }, { width: 20 }, { width: 70 }, { width: 20 }, { width: 100, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', null, 'Result'],
    ['West', 5000, null, 'East', null, 3610000],
    ['West', 4400],
    ['East', 6800],
    ['East', 3000],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the same database DVAR uses — header row included, plus 4 records: West (5000, 4400) and East (6800, 3000).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Region, with one condition below it: East.' },
  ],
  match: 'A4:B5',
  result: { ref: 'F2', note: 'DVARP treats the 2 matching East records as the entire population: the same squared deviations as DVAR, but divided by n (2) instead of n−1 (1), giving 3,610,000 — exactly half of DVAR’s 7,220,000 here. Unlike DVAR, DVARP works even with a single matching record, returning 0 instead of #DIV/0!.' },
  arrow: { from: 'A4:B5', to: 'F2' },
};
