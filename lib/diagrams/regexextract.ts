import type { DiagramSpec } from './types';

export const regexextract: DiagramSpec = {
  title: 'REGEXEXTRACT pulls "4521" out of "SKU-4521-RED" — the part matching \\d+',
  formula: '=REGEXEXTRACT(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 150 }, { width: 70 }, { width: 30 }, { width: 70, align: 'left' }],
  rows: [
    ['Text', 'Pattern', null, 'Result'],
    ['SKU-4521-RED', '\\d+', null, '4521'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds the same "SKU-4521-RED" REGEXTEST’s own page confirmed matches.' },
    { name: 'pattern', ref: 'B2', color: 'red', note: 'B2 holds the same \\d+ pattern — one or more digits.' },
  ],
  result: { ref: 'D2', note: 'return_mode 0, the default, returns just the first match as text: "4521". Even though it looks numeric, REGEXEXTRACT always returns text — wrap it in VALUE() to use it in arithmetic.' },
  arrow: { from: 'B2', to: 'D2' },
};
