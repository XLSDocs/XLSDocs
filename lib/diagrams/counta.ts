import type { DiagramSpec } from './types';

export const counta: DiagramSpec = {
  title: 'COUNTA returns 4, not COUNT’s 3 — it counts the text "N/A" too, skipping only the truly blank cell',
  formula: '=COUNTA(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 4],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds the same five cells COUNT uses: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'COUNTA counts any non-blank cell, numbers and text alike — 120, 80, "N/A", and 160 all count, so the result is 4. Only the truly empty cell is skipped. COUNT would have returned 3 here, since it ignores the text.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
