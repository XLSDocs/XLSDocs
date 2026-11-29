import type { DiagramSpec } from './types';

export const networkdays: DiagramSpec = {
  title: 'NETWORKDAYS counts 8 working days between 2026-12-01 and 2026-12-14, after excluding weekends and the 2 holidays in D2:D3',
  formula: '=NETWORKDAYS(A2, B2, D2:D3)',
  formulaCell: 'E2',
  columns: [{ width: 100 }, { width: 100 }, { width: 30 }, { width: 100 }, { width: 60, align: 'right' }],
  rows: [
    ['Start', 'End', null, 'Holiday', 'Result'],
    ['2026-12-01', '2026-12-14', null, '2026-12-08', 8],
    [null, null, null, '2026-12-11'],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2026-12-01, a Tuesday.' },
    { name: 'end_date', ref: 'B2', color: 'red', note: 'B2 is 2026-12-14, a Monday — 14 calendar days, including 2 full weekends.' },
    { name: 'holidays', ref: 'D2:D3', color: 'purple', note: 'D2:D3 lists 2 extra dates to exclude, on top of weekends.' },
  ],
  result: { ref: 'E2', note: '14 days minus 4 weekend days leaves 10 weekdays; subtracting the 2 holidays (both weekdays) leaves 8 working days.' },
  arrow: { from: 'D2:D3', to: 'E2' },
};
