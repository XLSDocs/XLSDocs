import type { DiagramSpec } from './types';

export const stdevpa: DiagramSpec = {
  title: 'STDEVPA is the square root of VARPA on the same data, ≈59.16 — above STDEV.P’s 32.66 on the same genuine numbers',
  formula: '=STDEVPA(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 59.16],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 is the same five cells VARA and VARPA use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'STDEVPA is the square root of VARPA’s 3500 on this exact data: ≈59.16. STDEV.P on the same data skips "N/A" and the blank entirely, leaving just 120, 80, 160 (n=3) and returning ≈32.66 instead — the square root of VAR.P’s 1066.67.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
