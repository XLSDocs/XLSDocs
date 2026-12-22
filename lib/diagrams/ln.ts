import type { DiagramSpec } from './types';

export const ln: DiagramSpec = {
  title: 'LN undoes EXP, turning 7.389056099 back into the exponent 2',
  formula: '=LN(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [7.389056099, null, 2],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 7.389056099 — the exact result EXP(2) returns on its own page.' },
  ],
  result: { ref: 'C2', note: 'LN undoes EXP exactly: the natural log of e² is 2, confirming the round trip. LOG generalizes this further, inverting any power of any base.' },
  arrow: { from: 'A2', to: 'C2' },
};
