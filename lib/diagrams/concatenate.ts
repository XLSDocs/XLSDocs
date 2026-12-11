import type { DiagramSpec } from './types';

export const concatenate: DiagramSpec = {
  title: 'CONCATENATE joins "Jane", a literal space, and "Smith" into "Jane Smith" — the same result CONCAT gives on this same data',
  formula: '=CONCATENATE(A2, " ", B2)',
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
  result: { ref: 'D2', note: 'CONCATENATE joins A2, a literal space, and B2 into "Jane Smith" — the exact same result CONCAT gives on this same data. CONCATENATE is the older function; CONCAT replaces it and can also accept a whole range as one argument, which CONCATENATE cannot.' },
  arrow: { from: 'B2', to: 'D2' },
};
