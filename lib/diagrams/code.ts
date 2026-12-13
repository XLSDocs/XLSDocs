import type { DiagramSpec } from './types';

export const code: DiagramSpec = {
  title: 'CODE returns 65, the character code for "A" — the exact reverse of CHAR',
  formula: '=CODE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Text', null, 'Result'],
    ['A', null, 65],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds the text "A".' },
  ],
  result: { ref: 'C2', note: 'CODE returns 65, the numeric code for "A". CHAR(65) reverses this exactly, converting the code 65 back into "A".' },
  arrow: { from: 'A2', to: 'C2' },
};
