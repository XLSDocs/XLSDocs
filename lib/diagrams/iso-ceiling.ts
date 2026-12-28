import type { DiagramSpec } from './types';

export const isoCeiling: DiagramSpec = {
  title: 'ISO.CEILING rounds -5.5 up to -4 — the exact same answer as CEILING.PRECISE on identical inputs',
  formula: '=ISO.CEILING(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', 'Significance', null, 'Result'],
    [-5.5, 2, null, -4],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -5.5 — the same value used in the CEILING.PRECISE and CEILING.MATH diagrams.' },
    { name: 'significance', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 2 — round up to the nearest multiple of 2.' },
  ],
  result: { ref: 'D2', note: 'ISO.CEILING returns -4, identical to CEILING.PRECISE(-5.5, 2) on this exact same input — the two functions are functionally interchangeable, with ISO.CEILING added purely for Open Document Format compatibility.' },
  arrow: { from: 'B2', to: 'D2' },
};
