import type { DiagramSpec } from './types';

export const harmean: DiagramSpec = {
  title: 'HARMEAN finds 40, the true average speed for a trip driven at 60 then 30 \u2014 not AVERAGE\'s misleading 45',
  formula: '=HARMEAN(A2:A3)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Speed', null, 'Result'],
    [60, null, 40],
    [30],
  ],
  args: [
    { name: 'number1', ref: 'A2:A3', color: 'blue', badgeSide: 'left', note: 'A2:A3 holds 60 and 30 \u2014 the two speeds driven over equal distances on each half of a trip.' },
  ],
  result: { ref: 'C2', note: 'HARMEAN returns 40, the genuine average speed for the whole trip \u2014 more time is spent at the slower 30, so it pulls harder than a simple average. AVERAGE on this same pair gets 45 (too high); GEOMEAN gets 42.43 (also too high) \u2014 HARMEAN is always the smallest of the three.' },
  arrow: { from: 'A2:A3', to: 'C2' },
};
