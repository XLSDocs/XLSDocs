import type { DiagramSpec } from './types';

export const iseven: DiagramSpec = {
  title: 'ISEVEN checks whether 7 is even — it is not, so the result is FALSE',
  formula: '=ISEVEN(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Number', null, 'Result'],
    [7, null, 'FALSE'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 7.' },
  ],
  result: { ref: 'C2', note: 'ISEVEN truncates any decimal first, then checks parity — 7 is odd, so the result is FALSE. ISODD on this exact same 7 returns TRUE.' },
  arrow: { from: 'A2', to: 'C2' },
};
