import type { DiagramSpec } from './types';

export const quotient: DiagramSpec = {
  title: 'QUOTIENT divides 17 by 5 and keeps only the whole part, 3 — MOD keeps the remainder, 2',
  formula: '=QUOTIENT(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Divisor', null, 'Result'],
    [17, 5, null, 3],
  ],
  args: [
    { name: 'numerator', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 17 — the same pair MOD divides.' },
    { name: 'denominator', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 5.' },
  ],
  result: { ref: 'D2', note: '17 divided by 5 goes in 3 times with 2 left over — QUOTIENT keeps only the 3, discarding the remainder entirely. MOD(17, 5) returns that discarded 2 instead, on this exact same pair.' },
  arrow: { from: 'B2', to: 'D2' },
};
