import type { DiagramSpec } from './types';

export const int: DiagramSpec = {
  title: 'INT rounds the same -3.7 TRUNC uses down to -4, always toward negative infinity',
  formula: '=INT(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [-3.7, null, -4],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is -3.7, the same number TRUNC uses.' },
  ],
  result: { ref: 'C2', note: 'INT always rounds toward negative infinity, not toward zero — -3.7 rounds down past -3.7 to the next lower integer, -4. TRUNC would instead just discard the decimal, landing on -3.' },
  arrow: { from: 'A2', to: 'C2' },
};
