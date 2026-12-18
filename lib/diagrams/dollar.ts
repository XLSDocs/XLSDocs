import type { DiagramSpec } from './types';

export const dollar: DiagramSpec = {
  title: 'DOLLAR turns 1234.5 into the text "$1,234.50" — formatted but no longer a real number',
  formula: '=DOLLAR(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 100, align: 'left' }],
  rows: [
    ['Number', null, 'Result'],
    [1234.5, null, '$1,234.50'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 1234.5, a real number.' },
  ],
  result: { ref: 'C2', note: 'DOLLAR returns the text "$1,234.50" — currency symbol, thousands separator, and 2 decimal places by default. It looks like a number but is genuinely text now; =DOLLAR(A2)+1 would error with #VALUE!.' },
  arrow: { from: 'A2', to: 'C2' },
};
