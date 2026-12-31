import type { DiagramSpec } from './types';

export const mina: DiagramSpec = {
  title: 'MINA counts the same "N/A" text as 0 instead of skipping it \u2014 0, not MIN\u2019s 80',
  formula: '=MINA(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 0],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 is the same five cells MIN, AVERAGE, and AVERAGEA all use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'MINA counts "N/A" as 0 instead of skipping it, and since every genuine number here is positive, that 0 becomes the smallest value \u2014 0, not MIN\u2019s 80. The truly blank cell is still ignored, not counted as 0.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
