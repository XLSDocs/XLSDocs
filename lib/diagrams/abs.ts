import type { DiagramSpec } from './types';

export const abs: DiagramSpec = {
  title: 'ABS strips the negative sign from -42, returning 42',
  formula: '=ABS(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [-42, null, 42],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -42.' },
  ],
  result: { ref: 'C2', note: 'ABS removes the sign entirely, returning the positive distance from zero — -42 becomes 42. A positive number would pass through unchanged.' },
  arrow: { from: 'A2', to: 'C2' },
};
