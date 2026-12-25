import type { DiagramSpec } from './types';

export const averagea: DiagramSpec = {
  title: 'AVERAGEA counts the same "N/A" text as 0 instead of skipping it — 90, not AVERAGE\'s 120',
  formula: '=AVERAGEA(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 90],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 is the same five cells AVERAGE uses: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'AVERAGEA counts "N/A" as 0 instead of skipping it, but still ignores the truly blank cell — (120 + 80 + 0 + 160) / 4 = 90. AVERAGE on this exact data skips "N/A" entirely and gets 120 instead.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
