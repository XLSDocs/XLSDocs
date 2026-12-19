import type { DiagramSpec } from './types';

export const mround: DiagramSpec = {
  title: 'MROUND rounds 22 to 20, the nearest multiple of 5 — CEILING always rounds this up to 25 instead',
  formula: '=MROUND(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 80, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Multiple', null, 'Result'],
    [22, 5, null, 20],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 22 — the same value CEILING and FLOOR use.' },
    { name: 'multiple', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 5 — round to the nearest multiple of this, in either direction.' },
  ],
  result: { ref: 'D2', note: 'MROUND returns 20, because 22 is only 2 away from 20 but 3 away from 25 — the nearer multiple wins. It matches FLOOR\'s result here, but for a different reason: FLOOR(22, 5) always rounds down regardless of distance. At 23 instead, MROUND would switch to 25, matching CEILING, since 25 would then be the nearer multiple.' },
  arrow: { from: 'B2', to: 'D2' },
};
