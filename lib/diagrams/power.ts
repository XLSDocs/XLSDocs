import type { DiagramSpec } from './types';

export const power: DiagramSpec = {
  title: 'POWER raises 16 to the 0.5 power — the same as a square root — giving 4',
  formula: '=POWER(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 90, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', 'Power', null, 'Result'],
    [16, 0.5, null, 4],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 16, the base.' },
    { name: 'power', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 0.5 — a fractional exponent computes a root instead of a whole power.' },
  ],
  result: { ref: 'D2', note: 'POWER raises 16 to the 0.5 power, which is the same operation as a square root — giving 4. SQRT(16) returns the exact same 4, using a dedicated function instead of a fractional exponent.' },
  arrow: { from: 'B2', to: 'D2' },
};
