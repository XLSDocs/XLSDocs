import type { DiagramSpec } from './types';

export const sum: DiagramSpec = {
  title: 'SUM adds the 3 numeric cells in A2:A6 and silently skips the text and the blank cell',
  formula: '=SUM(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 360],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds five cells: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'SUM adds every numeric cell and silently skips the rest — 120 + 80 + 160 = 360, ignoring "N/A" and the blank cell entirely.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
