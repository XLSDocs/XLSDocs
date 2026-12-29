import type { DiagramSpec } from './types';

export const floorPrecise: DiagramSpec = {
  title: 'FLOOR.PRECISE rounds -5.5 down to -6 — always toward negative infinity, with no mode argument',
  formula: '=FLOOR.PRECISE(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [['Number', 'Significance', null, 'Result'], [-5.5, 2, null, -6]],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -5.5 — the same value used in the FLOOR.MATH and CEILING.PRECISE diagrams.' },
    { name: 'significance', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 2 — round down to the nearest multiple of 2.' },
  ],
  result: {
    ref: 'D2',
    note: 'FLOOR.PRECISE always rounds toward negative infinity, so -5.5 becomes -6, not -4 — there is no mode argument to reverse that. On this exact same -5.5/2 input, CEILING.PRECISE returns -4 instead, since it always rounds toward positive infinity \u2014 the two functions are mirror images of each other.',
  },
  arrow: { from: 'B2', to: 'D2' },
};
