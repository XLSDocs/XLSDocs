import type { DiagramSpec } from './types';

export const workdayIntl: DiagramSpec = {
  title: 'WORKDAY.INTL repeats WORKDAY’s exact inputs but with a Friday/Saturday weekend (code 7) — landing a day earlier, on Sunday 2026-12-13',
  formula: '=WORKDAY.INTL(A2, B2, 7, D2:D3)',
  formulaCell: 'E2',
  columns: [{ width: 100 }, { width: 60, align: 'right' }, { width: 30 }, { width: 100 }, { width: 100 }],
  rows: [
    ['Start', 'Days', null, 'Holiday', 'Result'],
    ['2026-12-01', 7, null, '2026-12-08', '2026-12-13'],
    [null, null, null, '2026-12-11'],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2026-12-01, a Tuesday — the same start date WORKDAY uses.' },
    { name: 'days', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 7 — the same number of working days WORKDAY adds.' },
    { name: 'holidays', ref: 'D2:D3', color: 'purple', note: 'D2:D3 lists the same 2 extra dates WORKDAY also skips: 2026-12-08 (a Tuesday) and 2026-12-11 (a Friday).' },
  ],
  result: { ref: 'E2', note: 'With weekend set to code 7 (Friday/Saturday instead of Saturday/Sunday), Sunday now counts as an ordinary workday. Counting forward and skipping Fridays, Saturdays, and the Dec-8 holiday (Dec-11 is already a Friday, so it has no extra effect here), the 7th working day lands on 2026-12-13, a Sunday — one day earlier than WORKDAY’s 2026-12-14 on these exact same inputs.' },
  arrow: { from: 'D2:D3', to: 'E2' },
};
