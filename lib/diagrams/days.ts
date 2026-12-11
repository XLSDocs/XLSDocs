import type { DiagramSpec } from './types';

export const days: DiagramSpec = {
  title: 'DAYS takes end_date first, then start_date — counting 7 days between 2026-12-03 and 2026-12-10',
  formula: '=DAYS(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 115 }, { width: 115 }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['End', 'Start', null, 'Result'],
    ['2026-12-10', '2026-12-03', null, 7],
  ],
  args: [
    { name: 'end_date', ref: 'A2', color: 'blue', note: 'A2 is 2026-12-10, the later date — end_date comes first in the argument list.' },
    { name: 'start_date', ref: 'B2', color: 'red', note: 'B2 is 2026-12-03, the earlier date — start_date comes second.' },
  ],
  result: { ref: 'D2', note: 'DAYS subtracts start_date from end_date, returning 7 — the same answer as A2-B2 directly. The argument order is the opposite of DATEDIF, which takes start_date first and end_date second.' },
  arrow: { from: 'B2', to: 'D2' },
};
