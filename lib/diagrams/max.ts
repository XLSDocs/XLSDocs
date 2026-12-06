import type { DiagramSpec } from './types';

export const max: DiagramSpec = {
  title: 'MAX finds 160 as the largest numeric cell in the same A2:A6 range SUM and AVERAGE use',
  formula: '=MAX(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 160],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds the same five cells SUM, AVERAGE, and COUNT use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'MAX scans the numeric cells only and returns the largest one — 160 — ignoring "N/A" and the blank cell entirely rather than treating either as some kind of minimum.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
