import type { DiagramSpec } from './types';

export const workday: DiagramSpec = {
  title: 'WORKDAY adds 7 working days to 2026-12-01, skipping weekends and the 2 holidays in D2:D3, landing on 2026-12-14',
  formula: '=WORKDAY(A2, B2, D2:D3)',
  formulaCell: 'E2',
  columns: [{ width: 100 }, { width: 60, align: 'right' }, { width: 30 }, { width: 100 }, { width: 100 }],
  rows: [
    ['Start', 'Days', null, 'Holiday', 'Result'],
    ['2026-12-01', 7, null, '2026-12-08', '2026-12-14'],
    [null, null, null, '2026-12-11'],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2026-12-01, a Tuesday.' },
    { name: 'days', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 7 — the number of working days to add, skipping weekends automatically.' },
    { name: 'holidays', ref: 'D2:D3', color: 'purple', note: 'D2:D3 lists 2 extra dates WORKDAY also skips, on top of weekends.' },
  ],
  result: { ref: 'E2', note: 'Counting forward from 2026-12-01 and skipping both weekend days and the 2 holidays, the 7th working day lands on 2026-12-14, a Monday.' },
  arrow: { from: 'D2:D3', to: 'E2' },
};
