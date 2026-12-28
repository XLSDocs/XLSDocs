import type { DiagramSpec } from './types';

export const ceilingMath: DiagramSpec = {
  title: 'CEILING.MATH rounds -5.5 to -6 instead of -4, because mode is set to round away from zero',
  formula: '=CEILING.MATH(A2, B2, C2)',
  formulaCell: 'E2',
  headerRow: false,
  columns: [
    { width: 70, align: 'right' },
    { width: 90, align: 'right' },
    { width: 70, align: 'right' },
    { width: 30 },
    { width: 70, align: 'right' },
  ],
  rows: [
    ['Number', 'Significance', 'Mode', null, 'Result'],
    [-5.5, 2, -1, null, -6],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -5.5, the value to round.' },
    { name: 'significance', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 2 — round up to the nearest multiple of 2.' },
    { name: 'mode', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is -1, a non-zero mode — for a negative number this rounds away from zero instead of the default toward zero. Mode has no effect on positive numbers.' },
  ],
  result: { ref: 'E2', note: 'With mode set, CEILING.MATH rounds -5.5 away from zero to -6. Leaving mode out entirely would instead round toward zero to -4 — the same answer CEILING.PRECISE and ISO.CEILING always give, since neither one has a mode argument at all.' },
  arrow: { from: 'C2', to: 'E2' },
};
