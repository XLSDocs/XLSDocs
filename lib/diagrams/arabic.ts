import type { DiagramSpec } from './types';

export const arabic: DiagramSpec = {
  title: 'ARABIC("MCMXCIV") = 1994 — inverting ROMAN(1994)\'s own result',
  formula: '=ARABIC(A2)',
  formulaCell: 'C2',
  columns: [{ width: 110 }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Text', null, 'Result'],
    ['MCMXCIV', null, 1994],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "MCMXCIV" — the exact Roman numeral ROMAN(1994) returns on its own page.' },
  ],
  result: { ref: 'C2', note: 'ARABIC("MCMXCIV") = 1994 — converting straight back to the Arabic number, the inverse of ROMAN.' },
  arrow: { from: 'A2', to: 'C2' },
};
