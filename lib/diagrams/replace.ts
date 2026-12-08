import type { DiagramSpec } from './types';

export const replace: DiagramSpec = {
  title: 'REPLACE swaps whatever sits at positions 8-11 for "2025", regardless of what text is actually there',
  formula: '=REPLACE(A2, 8, 4, "2025")',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 140 }, { width: 30 }, { width: 140 }],
  rows: [
    ['Text', null, 'Result'],
    ['Report-2024', null, 'Report-2025'],
  ],
  args: [
    { name: 'old_text', ref: 'A2', color: 'blue', note: 'A2 holds "Report-2024" — REPLACE doesn’t look at the content, just the position.' },
  ],
  result: { ref: 'C2', note: 'REPLACE swaps out exactly 4 characters starting at position 8, regardless of what text is actually sitting there — positions 8-11 hold "2024", so the result is "Report-2025". Unlike SUBSTITUTE, which searches for matching text, REPLACE only cares about position and length.' },
  arrow: { from: 'A2', to: 'C2' },
};
