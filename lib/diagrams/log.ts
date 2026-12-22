import type { DiagramSpec } from './types';

export const log: DiagramSpec = {
  title: 'LOG asks what power of 16 gives 4 — the exact inverse of POWER(16, 0.5)',
  formula: '=LOG(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', 'Base', null, 'Result'],
    [4, 16, null, 0.5],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 4 — the exact result POWER(16, 0.5) returns on its own page.' },
    { name: 'base', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 16, the same base POWER raises there.' },
  ],
  result: { ref: 'D2', note: 'LOG asks "16 to what power gives 4?" and answers 0.5 — exactly inverting POWER(16, 0.5) = 4. Without a base argument, LOG defaults to base 10, same as LOG10.' },
  arrow: { from: 'B2', to: 'D2' },
};
