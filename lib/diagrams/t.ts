import type { DiagramSpec } from './types';

export const t: DiagramSpec = {
  title: 'T returns "1,234" unchanged — the same text N converts to 0 instead',
  formula: '=T(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 120, align: 'left' }, { width: 30 }, { width: 100, align: 'left' }],
  rows: [
    ['Value', null, 'Result'],
    ['1,234', null, '1,234'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds "1,234" stored as text — the exact same value N and VALUE both use.' },
  ],
  result: { ref: 'C2', note: 'T returns the text unchanged, since A2 genuinely is text. N("1,234") returns 0 on this same cell instead, since N only ever returns a real number or 0 — never the text itself.' },
  arrow: { from: 'A2', to: 'C2' },
};
