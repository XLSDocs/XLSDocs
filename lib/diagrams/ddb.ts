import type { DiagramSpec } from './types';

export const ddb: DiagramSpec = {
  title: 'DDB front-loads year 1 of that same $10,000 asset: $4,000, over double SLN\'s flat $1,800',
  formula: '=DDB(A2, B2, C2, D2)',
  formulaCell: 'F2',
  columns: [
    { width: 70, align: 'right' },
    { width: 70, align: 'right' },
    { width: 50, align: 'right' },
    { width: 60, align: 'right' },
    { width: 30 },
    { width: 80, align: 'right' },
  ],
  rows: [
    ['Cost', 'Salvage', 'Life', 'Period', null, 'Result'],
    [10000, 1000, 5, 1, null, 4000],
  ],
  args: [
    { name: 'cost', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is the same $10,000 original cost SLN\'s page uses.' },
    { name: 'salvage', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is the same $1,000 ending value.' },
    { name: 'life', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is the same 5-year useful life.' },
    { name: 'period', ref: 'D2', color: 'amber', badgeSide: 'left', note: 'D2 is 1 — this looks at only the first year.' },
  ],
  result: { ref: 'F2', note: 'DDB applies a 200% declining-balance rate by default: 10,000 × (2 ÷ 5) = 4,000 in year 1 alone — more than double SLN\'s flat $1,800/year on this identical asset. Later years get smaller deductions as the balance shrinks.' },
  arrow: { from: 'D2', to: 'F2' },
};
