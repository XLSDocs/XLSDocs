import type { DiagramSpec } from './types';

export const indirect: DiagramSpec = {
  title: 'INDIRECT turns the text "C2" into a live reference, reading C2\'s real value, 99',
  formula: '=INDIRECT(A2)',
  formulaCell: 'E2',
  headerRow: false,
  columns: [{ width: 80, align: 'left' }, { width: 30 }, { width: 50, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['ref_text', null, 'C2', null, 'Result'],
    ['C2', null, 99, null, 99],
  ],
  args: [
    { name: 'ref_text', ref: 'A2', color: 'blue', note: 'A2 holds the text "C2" — just two characters, not yet a working reference.' },
  ],
  result: { ref: 'E2', note: 'INDIRECT reads A2\'s text as a live reference and returns C2\'s actual value, 99. Change A2 to say "C5" or "Sheet2!B1" instead, and the result follows — without editing the formula itself. ADDRESS builds a text reference like this one; INDIRECT is the function that turns it back into a real value.' },
  arrow: { from: 'A2', to: 'E2' },
};
