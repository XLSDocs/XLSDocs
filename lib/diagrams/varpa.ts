import type { DiagramSpec } from './types';

export const varpa: DiagramSpec = {
  title: 'VARPA treats the same 4 counted values as the entire population, giving 3500 — below VARA’s 4666.67 on the identical data',
  formula: '=VARPA(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 3500],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 is the same five cells VARA uses: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'VARPA counts "N/A" as 0 exactly like VARA, but divides by n (4) instead of n−1 (3), giving 3500 instead of VARA’s 4666.67 on the same 4 counted values. VAR.P on this exact data skips "N/A" and the blank entirely, leaving just 120, 80, 160 (n=3) and returning 1066.67 instead.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
