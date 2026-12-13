import type { DiagramSpec } from './types';

export const isnontext: DiagramSpec = {
  title: 'ISNONTEXT returns FALSE on the same "Pending" text ISTEXT returns TRUE for',
  formula: '=ISNONTEXT(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    ['Pending', null, 'FALSE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds "Pending", a text string — the same value ISTEXT uses.' },
  ],
  result: { ref: 'C2', note: 'ISNONTEXT is the exact logical opposite of ISTEXT — since A2 genuinely is text, ISNONTEXT returns FALSE (ISTEXT returns TRUE on this same cell). A number, a blank cell, TRUE/FALSE, or an error would all make ISNONTEXT return TRUE instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
