import type { DiagramSpec } from './types';

export const factdouble: DiagramSpec = {
  title: 'FACTDOUBLE(7) returns 105 \u2014 7\u00d75\u00d73\u00d71, skipping every other integer down to 1',
  formula: '=FACTDOUBLE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [7, null, 105],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 7. FACTDOUBLE multiplies 7\u00d75\u00d73\u00d71 \u2014 every other integer, not every integer.' },
  ],
  result: { ref: 'C2', note: 'FACTDOUBLE returns 105 (7\u00d75\u00d73\u00d71). Since 7 is odd, the chain stops at 1; for an even number like 6, it would stop at 2 instead (6\u00d74\u00d72=48). This is a different, smaller result than FACT(7)=5040, which multiplies every integer from 7 down to 1.' },
  arrow: { from: 'A2', to: 'C2' },
};
