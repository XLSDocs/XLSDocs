import type { DiagramSpec } from './types';

export const count: DiagramSpec = {
  title: 'COUNT returns 3, not 5 — it only counts cells holding actual numbers',
  formula: '=COUNT(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 3],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds the same five cells SUM and AVERAGE use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'COUNT only counts cells holding actual numbers — 120, 80, and 160 — skipping the text "N/A" and the blank cell entirely, so the result is 3, not 5.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
