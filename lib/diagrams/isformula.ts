import type { DiagramSpec } from './types';

export const isformula: DiagramSpec = {
  title: 'ISFORMULA checks whether A2 contains a formula — not what value it displays',
  formula: '=ISFORMULA(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    [15, null, 'TRUE'],
  ],
  args: [
    { name: 'reference', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 displays 15, but the cell actually holds the formula =SUM(B2:B4) — ISFORMULA checks for that formula, not the 15 it happens to show.' },
  ],
  result: { ref: 'C2', note: "ISFORMULA returns TRUE, since A2 genuinely contains a formula. A plain typed-in value like 15 (no formula) would return FALSE instead — the grid can't show that difference visually, since a formula's displayed result looks identical to a typed number." },
  arrow: { from: 'A2', to: 'C2' },
};
