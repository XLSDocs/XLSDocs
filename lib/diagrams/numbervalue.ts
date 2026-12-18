import type { DiagramSpec } from './types';

export const numbervalue: DiagramSpec = {
  title: 'NUMBERVALUE parses "1.234,50" back into the number 1234.5 — the same value DOLLAR and FIXED format as text',
  formula: '=NUMBERVALUE(A2, B2, C2)',
  formulaCell: 'E2',
  headerRow: false,
  columns: [{ width: 110, align: 'left' }, { width: 60, align: 'center' }, { width: 60, align: 'center' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Text', 'Decimal', 'Group', null, 'Result'],
    ['1.234,50', ',', '.', null, 1234.5],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "1.234,50" — a European-style number written as text, period for thousands, comma for decimal.' },
    { name: 'decimal_separator', ref: 'B2', color: 'red', note: 'B2 is ",", telling NUMBERVALUE which character marks the decimal point here.' },
    { name: 'group_separator', ref: 'C2', color: 'purple', note: 'C2 is ".", telling NUMBERVALUE which character is just a thousands separator to ignore.' },
  ],
  result: { ref: 'E2', note: "NUMBERVALUE returns the real number 1234.5 — the exact value DOLLAR and FIXED format as text (\"$1,234.50\" and \"1,234.50\"). Without specifying the separators, Excel's own regional settings would misread this European-style text entirely." },
  arrow: { from: 'C2', to: 'E2' },
};
