import type { DiagramSpec } from './types';

export const mid: DiagramSpec = {
  title: 'MID pulls 4 characters starting at position 5 out of "INV-2024-001", returning "2024"',
  formula: '=MID(A2, 5, 4)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 130 }, { width: 30 }, { width: 70 }],
  rows: [
    ['Code', null, 'Result'],
    ['INV-2024-001', null, '2024'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "INV-2024-001".' },
  ],
  result: { ref: 'C2', note: 'Starting at position 5 and taking 4 characters pulls out "2024" — skipping "INV-" and stopping before "-001".' },
  arrow: { from: 'A2', to: 'C2' },
};
