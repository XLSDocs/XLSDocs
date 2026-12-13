import type { DiagramSpec } from './types';

export const weeknum: DiagramSpec = {
  title: 'WEEKNUM places 2026-12-03, the same date YEAR and MONTH use, in week 49 of the year',
  formula: '=WEEKNUM(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Date', null, 'Result'],
    ['2026-12-03', null, 49],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is the same 2026-12-03 YEAR, MONTH, and DAY use.' },
  ],
  result: { ref: 'C2', note: 'WEEKNUM counts weeks from the week containing January 1st — with no return_type given, weeks start on Sunday by default, and 2026-12-03 falls in week 49. ISOWEEKNUM follows the stricter ISO standard instead, which can land on a different week number.' },
  arrow: { from: 'A2', to: 'C2' },
};
