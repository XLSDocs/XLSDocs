import type { DiagramSpec } from './types';

export const nFn: DiagramSpec = {
  title: 'N returns 0 on the same "1,234" text VALUE converts to 1234 — N never parses text',
  formula: '=N(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 120, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    ['1,234', null, 0],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds "1,234" stored as text — the exact same value VALUE converts to 1234.' },
  ],
  result: { ref: 'C2', note: 'N follows fixed conversion rules, not parsing — any text becomes 0, no matter how numeric it looks. VALUE("1,234") returns 1234 on this exact same text, since VALUE genuinely parses it instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
