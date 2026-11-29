import type { DiagramSpec } from './types';

export const groupby: DiagramSpec = {
  title: 'GROUPBY collapses 6 rows into 3 region totals — East 320, North 80, West 300 — spilling the summary into D1:E4',
  formula: '=GROUPBY(A1:A7, B1:B7, SUM)',
  formulaCell: 'D1',
  columns: [{ width: 70 }, { width: 70, align: 'right' }, { width: 30 }, { width: 70 }, { width: 70, align: 'right' }],
  rows: [
    ['Region', 'Amount', null, 'Region', 'Total'],
    ['West', 100, null, 'East', 320],
    ['East', 200, null, 'North', 80],
    ['West', 150, null, 'West', 300],
    ['North', 80],
    ['East', 120],
    ['West', 50],
  ],
  args: [
    { name: 'row_fields', ref: 'A1:A7', color: 'blue', badgeAt: 'A2', note: 'A1:A7 has a header plus 6 rows — 3 distinct regions, some repeated.' },
    { name: 'values', ref: 'B1:B7', color: 'red', badgeAt: 'B2', badgeSide: 'left', note: 'B1:B7 holds the amounts SUM adds up for each region.' },
  ],
  result: { ref: 'D1:E4', note: 'GROUPBY collapses the 6 rows into 3 — one per distinct region — summing Amount for each: East 320, North 80, West 300, sorted alphabetically with a header row kept.' },
  arrow: { from: 'B1:B7', to: 'D1:E4' },
};
