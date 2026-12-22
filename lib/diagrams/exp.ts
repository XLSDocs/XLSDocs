import type { DiagramSpec } from './types';

export const exp: DiagramSpec = {
  title: 'EXP raises e, Euler\'s number, to the power 2, returning 7.389056099',
  formula: '=EXP(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 100, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [2, null, 7.389056099],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 2 — the power to raise e (≈2.71828) to.' },
  ],
  result: { ref: 'C2', note: 'EXP(2) returns 7.389056099, which is e². LN of this exact same number, below, returns 2 right back — EXP and LN are true inverses.' },
  arrow: { from: 'A2', to: 'C2' },
};
