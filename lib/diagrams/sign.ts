import type { DiagramSpec } from './types';

export const sign: DiagramSpec = {
  title: 'SIGN returns -1 for any negative number, discarding its magnitude entirely',
  formula: '=SIGN(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [-8, null, -1],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -8 — any negative number returns the same -1.' },
  ],
  result: { ref: 'C2', note: 'SIGN discards the magnitude of -8 entirely, returning just -1. A positive number would return 1, and 0 would return 0 — SIGN only ever returns one of these three values.' },
  arrow: { from: 'A2', to: 'C2' },
};
