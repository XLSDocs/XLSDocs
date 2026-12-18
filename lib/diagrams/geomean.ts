import type { DiagramSpec } from './types';

export const geomean: DiagramSpec = {
  title: "GEOMEAN finds 6, the geometric mean of 4 and 9 — smaller than AVERAGE's 6.5 since it multiplies instead of adds",
  formula: '=GEOMEAN(A2:A3)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [4, null, 6],
    [9],
  ],
  args: [
    { name: 'number1', ref: 'A2:A3', color: 'blue', badgeSide: 'left', note: 'A2:A3 holds 4 and 9 — the same two values AVERAGE would use.' },
  ],
  result: { ref: 'C2', note: 'GEOMEAN multiplies 4×9=36, then takes the square root (since there are 2 values): 6. AVERAGE on this same pair returns 6.5 instead, since it adds and divides rather than multiplies and roots.' },
  arrow: { from: 'A2:A3', to: 'C2' },
};
