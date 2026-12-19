import type { DiagramSpec } from './types';

export const formulatext: DiagramSpec = {
  title: 'FORMULATEXT reveals the actual formula behind A2 as text — "=SUM(B2:B4)", not the 15 it displays',
  formula: '=FORMULATEXT(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 130, align: 'left' }],
  rows: [
    ['Value', null, 'Result'],
    [15, null, '=SUM(B2:B4)'],
  ],
  args: [
    { name: 'reference', ref: 'A2', color: 'blue', badgeSide: 'left', note: "A2 holds the same formula =SUM(B2:B4) ISFORMULA checks for — it displays 15, the formula's computed result." },
  ],
  result: { ref: 'C2', note: "FORMULATEXT returns the formula itself as text, \"=SUM(B2:B4)\" — not 15, the value it computes to. If A2 held a plain typed value instead of a formula, FORMULATEXT would return the #N/A error." },
  arrow: { from: 'A2', to: 'C2' },
};
