import type { DiagramSpec } from './types';

export const ceilingPrecise: DiagramSpec = {
  title: 'CEILING.PRECISE rounds -5.5 up to -4 — always toward positive infinity, with no mode argument',
  formula: '=CEILING.PRECISE(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', 'Significance', null, 'Result'],
    [-5.5, 2, null, -4],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -5.5 — the same value used in the CEILING.MATH diagram.' },
    { name: 'significance', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 2 — round up to the nearest multiple of 2.' },
  ],
  result: { ref: 'D2', note: 'CEILING.PRECISE always rounds toward positive infinity, so -5.5 becomes -4, not -6 — there is no mode argument to reverse that. CEILING.MATH(-5.5, 2) with mode left out gives this exact same -4; only setting mode to a non-zero value makes CEILING.MATH round to -6 instead.' },
  arrow: { from: 'B2', to: 'D2' },
};
