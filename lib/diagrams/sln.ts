import type { DiagramSpec } from './types';

export const sln: DiagramSpec = {
  title: 'SLN spreads a $9,000 depreciable amount evenly across 5 years: $1,800 per year',
  formula: '=SLN(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [
    { width: 70, align: 'right' },
    { width: 70, align: 'right' },
    { width: 50, align: 'right' },
    { width: 30 },
    { width: 80, align: 'right' },
  ],
  rows: [
    ['Cost', 'Salvage', 'Life', null, 'Result'],
    [10000, 1000, 5, null, 1800],
  ],
  args: [
    { name: 'cost', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is $10,000, the asset\'s original purchase cost.' },
    { name: 'salvage', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is $1,000, what the asset is still worth at the end of its life.' },
    { name: 'life', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is 5 — the number of years over which it depreciates.' },
  ],
  result: { ref: 'E2', note: 'SLN divides the $9,000 that gets depreciated (10,000 − 1,000) evenly across 5 years: 9,000 ÷ 5 = 1,800 every year, unlike DDB which front-loads larger deductions into the earlier years.' },
  arrow: { from: 'C2', to: 'E2' },
};
