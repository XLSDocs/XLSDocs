import type { DiagramSpec } from './types';

export const convertFn: DiagramSpec = {
  title: 'CONVERT turns 5 miles into 8.04672 kilometers',
  formula: '=CONVERT(A2, B2, C2)',
  formulaCell: 'E2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 70, align: 'center' }, { width: 70, align: 'center' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Number', 'From', 'To', null, 'Result'],
    [5, 'mi', 'km', null, 8.04672],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 5, the value to convert.' },
    { name: 'from_unit', ref: 'B2', color: 'red', note: 'B2 is "mi" — miles, the unit the number is currently in.' },
    { name: 'to_unit', ref: 'C2', color: 'purple', note: 'C2 is "km" — kilometers, the unit to convert into. Both must belong to the same measurement category (distance); mixing "mi" with a weight unit returns #N/A.' },
  ],
  result: { ref: 'E2', note: 'CONVERT returns 8.04672 — 5 miles expressed in kilometers (5 × 1.609344, the mile-to-km factor), without having to look up or type that factor.' },
  arrow: { from: 'C2', to: 'E2' },
};
