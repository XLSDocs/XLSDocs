import type { DiagramSpec } from './types';

export const floorMath: DiagramSpec = {
  title: 'FLOOR.MATH rounds -5.5 to -4 instead of -6, because mode is set to round toward zero',
  formula: '=FLOOR.MATH(A2, B2, C2)',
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
    [-5.5, 2, -1, null, -4],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -5.5, the value to round.' },
    { name: 'significance', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 2 — round down to the nearest multiple of 2.' },
    { name: 'mode', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is -1, a non-zero mode — for a negative number this rounds toward zero instead of the default away from zero. Mode has no effect on positive numbers.' },
  ],
  result: {
    ref: 'E2',
    note: 'With mode set, FLOOR.MATH rounds -5.5 toward zero to -4. Leaving mode out entirely would instead round away from zero to -6 — the opposite default from CEILING.MATH, which rounds toward zero by default and only moves away from zero once mode is set. On this exact same -5.5/2/-1 input, CEILING.MATH returns -6 — the reverse of FLOOR.MATH\u2019s -4.',
  },
  arrow: { from: 'C2', to: 'E2' },
};
