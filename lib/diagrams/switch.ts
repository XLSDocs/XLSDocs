import type { DiagramSpec } from './types';

export const switchFn: DiagramSpec = {
  title: 'SWITCH compares B2 ("M") against each value in order and returns "Medium" on the 2nd match',
  formula: '=SWITCH(B2, "L", "Large", "M", "Medium", "S", "Small", "Unknown")',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 50 }, { width: 30 }, { width: 90 }],
  rows: [
    ['Order', 'Size', null, 'Result'],
    ['#1001', 'M', null, 'Medium'],
  ],
  args: [
    { name: 'expression', ref: 'B2', color: 'blue', note: 'B2 holds "M", the value being matched.' },
  ],
  result: { ref: 'D2', note: '"M" matches the 2nd value/result pair, so SWITCH returns "Medium" — skipping "L"/"Large" and never reaching the "Unknown" default.' },
  arrow: { from: 'B2', to: 'D2' },
};
