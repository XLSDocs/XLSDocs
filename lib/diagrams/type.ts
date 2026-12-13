import type { DiagramSpec } from './types';

export const typeFn: DiagramSpec = {
  title: 'TYPE returns 2, the numeric code for text, since A2 holds "Pending"',
  formula: '=TYPE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90 }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    ['Pending', null, 2],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds the text "Pending".' },
  ],
  result: { ref: 'C2', note: 'TYPE returns 2, the code for text — 1 means number, 4 means logical (TRUE/FALSE), 16 means error, 64 means array. ISTEXT, ISNUMBER, and ISLOGICAL usually read more clearly than memorizing these codes.' },
  arrow: { from: 'A2', to: 'C2' },
};
