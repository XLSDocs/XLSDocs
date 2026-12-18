import type { DiagramSpec } from './types';

export const fact: DiagramSpec = {
  title: 'FACT returns 120, the factorial of 5 — the building block PERMUT and COMBIN both divide down from',
  formula: '=FACT(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Number', null, 'Result'],
    [5, null, 120],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 5. FACT multiplies 5×4×3×2×1.' },
  ],
  result: { ref: 'C2', note: 'FACT returns 120 (5×4×3×2×1). PERMUT(5,3) divides this by (5-3)! to get 60; COMBIN(5,3) divides it further by 3! to get 10 — both build on this exact same 120.' },
  arrow: { from: 'A2', to: 'C2' },
};
