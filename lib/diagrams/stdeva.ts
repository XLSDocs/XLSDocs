import type { DiagramSpec } from './types';

export const stdeva: DiagramSpec = {
  title: 'STDEVA is the square root of VARA on the same data, ≈68.31 — far above STDEV.S’s 40 on the same genuine numbers',
  formula: '=STDEVA(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 68.31],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'value1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 is the same five cells VARA uses: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'STDEVA is the square root of VARA’s 4666.67 on this exact data: ≈68.31. STDEV.S on the same data skips "N/A" and the blank entirely, leaving just 120, 80, 160 (n=3) and returning 40 instead — the square root of VAR.S’s 1600.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
