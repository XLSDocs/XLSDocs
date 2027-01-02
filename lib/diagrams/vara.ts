import type { DiagramSpec } from './types';

export const vara: DiagramSpec = {
  title: 'VARA counts "N/A" as 0 instead of skipping it — pushing the sample variance to 4666.67, far above VAR.S’s 1600 on the same genuine numbers',
  formula: '=VARA(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 4666.67],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 is the same five cells AVERAGE, AVERAGEA, MIN, and MINA all use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'VARA counts "N/A" as 0 instead of skipping it, while still ignoring the truly blank cell: 4 counted values (120, 80, 0, 160) average 90, and their squared deviations summed then divided by 3 (n−1) give 4666.67. VAR.S on this exact data skips "N/A" and the blank entirely, leaving just 120, 80, 160 (n=3) and returning 1600 instead.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
