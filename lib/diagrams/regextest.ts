import type { DiagramSpec } from './types';

export const regextest: DiagramSpec = {
  title: 'REGEXTEST reports TRUE because "SKU-4521-RED" contains at least one digit, matching the pattern \\d+',
  formula: '=REGEXTEST(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 150 }, { width: 70 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Text', 'Pattern', null, 'Result'],
    ['SKU-4521-RED', '\\d+', null, 'TRUE'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "SKU-4521-RED".' },
    { name: 'pattern', ref: 'B2', color: 'red', note: 'B2 holds \\d+ — one or more digits, matching anywhere in the string.' },
  ],
  result: { ref: 'D2', note: 'REGEXTEST only answers yes or no — "SKU-4521-RED" contains digits somewhere, so the result is TRUE, regardless of where the match falls or what it actually contains. REGEXEXTRACT’s own page pulls out that exact match next.' },
  arrow: { from: 'B2', to: 'D2' },
};
