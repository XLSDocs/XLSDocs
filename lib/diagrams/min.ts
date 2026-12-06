import type { DiagramSpec } from './types';

export const min: DiagramSpec = {
  title: 'MIN finds 80 as the smallest numeric cell in the same A2:A6 range SUM and MAX use',
  formula: '=MIN(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 80],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds the same five cells SUM, AVERAGE, and MAX use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'MIN scans the numeric cells only and returns the smallest one — 80 — the blank cell doesn’t count as a zero, and "N/A" is skipped entirely rather than breaking the comparison.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
