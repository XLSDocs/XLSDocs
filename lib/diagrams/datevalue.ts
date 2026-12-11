import type { DiagramSpec } from './types';

export const datevalue: DiagramSpec = {
  title: 'DATEVALUE converts the text "2026-12-03" into its real date serial number, 46359',
  formula: '=DATEVALUE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Date text', null, 'Result'],
    ['2026-12-03', null, 46359],
  ],
  args: [
    { name: 'date_text', ref: 'A2', color: 'blue', note: 'A2 holds "2026-12-03" stored as text, not a real date — formulas like YEAR or EDATE can\'t touch it yet.' },
  ],
  result: { ref: 'C2', note: 'DATEVALUE parses the text and returns the real date serial number, 46359 — the same underlying number a genuine date of 2026-12-03 would have. Applying a date format to the result would display it as 2026-12-03 again.' },
  arrow: { from: 'A2', to: 'C2' },
};
