import type { DiagramSpec } from './types';

export const text: DiagramSpec = {
  title: 'TEXT applies a currency format code to 1234.5, turning the number into the string "$1,234.50"',
  formula: '=TEXT(A2, "$#,##0.00")',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 100 }],
  rows: [
    ['Number', null, 'Result'],
    [1234.5, null, '$1,234.50'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 1234.5, a plain number.' },
  ],
  result: { ref: 'C2', note: 'TEXT applies the format code "$#,##0.00" to turn the number into a formatted string — "$1,234.50" — with a dollar sign, thousands comma, and 2 decimal places, as text rather than a number.' },
  arrow: { from: 'A2', to: 'C2' },
};
