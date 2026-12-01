import type { DiagramSpec } from './types';

export const substitute: DiagramSpec = {
  title: 'SUBSTITUTE replaces only the 2nd "2024" in a string, leaving the first one untouched',
  formula: '=SUBSTITUTE(A2, "2024", "2025", 2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 220 }, { width: 30 }, { width: 220 }],
  rows: [
    ['Text', null, 'Result'],
    ['Report-2024-Draft-2024', null, 'Report-2024-Draft-2025'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "Report-2024-Draft-2024" — "2024" appears twice.' },
  ],
  result: { ref: 'C2', note: 'instance_num=2 tells SUBSTITUTE to replace only the 2nd occurrence of "2024" with "2025", leaving the first one untouched: "Report-2024-Draft-2025".' },
  arrow: { from: 'A2', to: 'C2' },
};
