import type { DiagramSpec } from './types';

export const dproduct: DiagramSpec = {
  title: 'DPRODUCT compounds 3 successive growth multipliers for Store A — 1.05 × 1.1 × 1.08 — into a single factor, 1.2474',
  formula: '=DPRODUCT(A1:B5, "Multiplier", D1:D2)',
  formulaCell: 'F2',
  columns: [{ width: 60 }, { width: 80, align: 'right' }, { width: 20 }, { width: 60 }, { width: 20 }, { width: 80, align: 'right' }],
  rows: [
    ['Store', 'Multiplier', null, 'Store', null, 'Result'],
    ['A', 1.05, null, 'A', null, 1.2474],
    ['A', 1.1],
    ['A', 1.08],
    ['B', 1.2],
  ],
  args: [
    { name: 'database', ref: 'A1:B5', color: 'blue', badgeAt: 'A5', note: 'A1:B5 is the database — header row included, plus 4 records: Store A’s 3 successive rates (1.05, 1.1, 1.08) and Store B’s single rate (1.2).' },
    { name: 'criteria', ref: 'D1:D2', color: 'red', badgeAt: 'D2', note: 'D1:D2 is a separate criteria range — a header matching the database exactly, Store, with one condition below it: A.' },
  ],
  match: 'A2:B4',
  result: { ref: 'F2', note: 'DPRODUCT multiplies Multiplier across the 3 matching Store A records: 1.05 × 1.1 × 1.08 = 1.2474 — useful for chaining rates that need to compound, not add. With zero matching records, DPRODUCT returns 1, the multiplicative identity, the same reason an empty PRODUCT() returns 1.' },
  arrow: { from: 'A2:B4', to: 'F2' },
};
