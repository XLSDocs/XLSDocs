import type { DiagramSpec } from './types';

export const value: DiagramSpec = {
  title: 'VALUE converts the text "1,234" into the actual number 1234, stripping the comma',
  formula: '=VALUE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 120, align: 'left' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Text', null, 'Result'],
    ['1,234', null, 1234],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "1,234" stored as text, left-aligned the way Excel displays text.' },
  ],
  result: { ref: 'C2', note: 'VALUE converts a text string that looks like a number into an actual number, stripping formatting like the comma along the way — "1,234" becomes 1234. ISNUMBER would return FALSE on A2 itself, but TRUE on this result.' },
  arrow: { from: 'A2', to: 'C2' },
};
