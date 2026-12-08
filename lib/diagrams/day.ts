import type { DiagramSpec } from './types';

export const day: DiagramSpec = {
  title: 'DAY pulls just the day, 3, out of the same 2026-12-03 YEAR and MONTH use, ignoring the year and month',
  formula: '=DAY(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Date', null, 'Result'],
    ['2026-12-03', null, 3],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is the same 2026-12-03 YEAR and MONTH use.' },
  ],
  result: { ref: 'C2', note: 'DAY pulls just the day-of-month portion out of the date, ignoring the year and month entirely, returning 3.' },
  arrow: { from: 'A2', to: 'C2' },
};
