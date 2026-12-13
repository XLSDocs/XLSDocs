import type { DiagramSpec } from './types';

export const iferror: DiagramSpec = {
  title: 'IFERROR catches the #DIV/0! error in A2 and returns "Check input" instead',
  formula: '=IFERROR(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 90 }, { width: 110, align: 'left' }, { width: 30 }, { width: 110, align: 'left' }],
  rows: [
    ['Value', 'Fallback', null, 'Result'],
    ['#DIV/0!', 'Check input', null, 'Check input'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds a #DIV/0! error — the same error ISERROR uses.' },
    { name: 'value_if_error', ref: 'B2', color: 'red', note: 'B2 holds the fallback text to show instead.' },
  ],
  result: { ref: 'D2', note: 'Since A2 is an error — any error type counts — IFERROR returns the fallback from B2 instead of letting #DIV/0! surface. ISERROR(A2) would just return TRUE on this same cell, without replacing the error itself.' },
  arrow: { from: 'B2', to: 'D2' },
};
