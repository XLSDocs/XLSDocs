import type { DiagramSpec } from './types';

export const networkdaysIntl: DiagramSpec = {
  title: 'NETWORKDAYS.INTL repeats NETWORKDAYS’ exact inputs but with a Friday/Saturday weekend (code 7) — counting 9 working days instead of 8',
  formula: '=NETWORKDAYS.INTL(A2, B2, 7, D2:D3)',
  formulaCell: 'E2',
  columns: [{ width: 100 }, { width: 100 }, { width: 30 }, { width: 100 }, { width: 60, align: 'right' }],
  rows: [
    ['Start', 'End', null, 'Holiday', 'Result'],
    ['2026-12-01', '2026-12-14', null, '2026-12-08', 9],
    [null, null, null, '2026-12-11'],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2026-12-01, a Tuesday — the same start date NETWORKDAYS uses.' },
    { name: 'end_date', ref: 'B2', color: 'red', note: 'B2 is 2026-12-14, a Monday — the same end date NETWORKDAYS uses.' },
    { name: 'holidays', ref: 'D2:D3', color: 'purple', note: 'D2:D3 lists the same 2 extra dates NETWORKDAYS also excludes: 2026-12-08 (a Tuesday) and 2026-12-11 (a Friday).' },
  ],
  result: { ref: 'E2', note: 'With weekend set to code 7 (Friday/Saturday instead of Saturday/Sunday), Friday Dec-4 drops out as a workday, but both Sundays in range (Dec-6 and Dec-13) now count instead — a net gain of 1 working day. NETWORKDAYS.INTL finds 9, one more than NETWORKDAYS’ 8 on these exact same inputs.' },
  arrow: { from: 'D2:D3', to: 'E2' },
};
