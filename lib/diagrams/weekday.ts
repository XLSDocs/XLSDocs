import type { DiagramSpec } from './types';

export const weekday: DiagramSpec = {
  title: 'WEEKDAY counts 2026-12-02, a Wednesday, as the 3rd day of a Monday-starting week',
  formula: '=WEEKDAY(A2, 2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 70 }],
  rows: [
    ['Date', null, 'Result'],
    ['2026-12-02', null, 3],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is 2026-12-02, a Wednesday.' },
  ],
  result: { ref: 'C2', note: 'With return_type 2 (Monday=1 ... Sunday=7), WEEKDAY counts Wednesday as the 3rd day of the week, returning 3.' },
  arrow: { from: 'A2', to: 'C2' },
};
