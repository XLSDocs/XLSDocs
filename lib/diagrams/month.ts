import type { DiagramSpec } from './types';

export const month: DiagramSpec = {
  title: 'MONTH pulls just the month, 12, out of the same 2026-12-03 YEAR uses, ignoring the year and day',
  formula: '=MONTH(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Date', null, 'Result'],
    ['2026-12-03', null, 12],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is the same 2026-12-03 YEAR and DAY use.' },
  ],
  result: { ref: 'C2', note: 'MONTH pulls just the month portion out of the date, ignoring the year and day entirely, returning 12.' },
  arrow: { from: 'A2', to: 'C2' },
};
