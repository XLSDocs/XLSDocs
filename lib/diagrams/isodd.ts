import type { DiagramSpec } from './types';

export const isodd: DiagramSpec = {
  title: 'ISODD checks whether 7 is odd — it is, so the result is TRUE',
  formula: '=ISODD(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Number', null, 'Result'],
    [7, null, 'TRUE'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 7, the same number ISEVEN uses.' },
  ],
  result: { ref: 'C2', note: 'ISODD truncates any decimal first, then checks parity — 7 is odd, so the result is TRUE. ISEVEN on this exact same 7 returns FALSE.' },
  arrow: { from: 'A2', to: 'C2' },
};
