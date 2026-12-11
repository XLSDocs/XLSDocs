import type { DiagramSpec } from './types';

export const countblank: DiagramSpec = {
  title: 'COUNTBLANK finds just 1 truly empty cell in the same A2:A6 range COUNT and COUNTA use',
  formula: '=COUNTBLANK(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 1],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'range', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds the same five cells COUNT and COUNTA use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'COUNTBLANK counts only the genuinely empty cell — A6 — ignoring every cell that holds something, even the text "N/A". COUNT returned 3 (numbers only) and COUNTA returned 4 (anything non-blank) on this exact same range; all three numbers add up to the 5 total cells.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
