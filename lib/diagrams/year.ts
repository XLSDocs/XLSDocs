import type { DiagramSpec } from './types';

export const year: DiagramSpec = {
  title: 'YEAR pulls just the year, 2026, out of 2026-12-03, ignoring the month and day',
  formula: '=YEAR(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Date', null, 'Result'],
    ['2026-12-03', null, 2026],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is 2026-12-03.' },
  ],
  result: { ref: 'C2', note: 'YEAR pulls just the year portion out of the date, ignoring the month and day entirely, returning 2026.' },
  arrow: { from: 'A2', to: 'C2' },
};
