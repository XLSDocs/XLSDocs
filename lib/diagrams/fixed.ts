import type { DiagramSpec } from './types';

export const fixed: DiagramSpec = {
  title: "FIXED turns the same 1234.5 into \"1,234.50\" — identical to DOLLAR's output but without the currency symbol",
  formula: '=FIXED(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100, align: 'right' }, { width: 30 }, { width: 100, align: 'left' }],
  rows: [
    ['Number', null, 'Result'],
    [1234.5, null, '1,234.50'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 1234.5 — the exact same value DOLLAR formats.' },
  ],
  result: { ref: 'C2', note: 'FIXED returns "1,234.50" — the same thousands separator and 2 decimal places DOLLAR uses, just without the currency symbol. Like DOLLAR, the result is text, not a number.' },
  arrow: { from: 'A2', to: 'C2' },
};
