import type { DiagramSpec } from './types';

export const concat: DiagramSpec = {
  title: 'CONCAT joins "Jane", a literal space, and "Smith" directly into "Jane Smith"',
  formula: '=CONCAT(A2, " ", B2)',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 70 }, { width: 30 }, { width: 100 }],
  rows: [
    ['First', 'Last', null, 'Result'],
    ['Jane', 'Smith', null, 'Jane Smith'],
  ],
  args: [
    { name: 'text1', ref: 'A2', color: 'blue', note: 'A2 holds "Jane".' },
    { name: 'text2', ref: 'B2', color: 'red', note: 'B2 holds "Smith".' },
  ],
  result: { ref: 'D2', note: 'CONCAT joins A2, a literal space, and B2 directly — unlike TEXTJOIN, there’s no delimiter argument, so every separator has to be typed in as its own piece: "Jane Smith".' },
  arrow: { from: 'B2', to: 'D2' },
};
