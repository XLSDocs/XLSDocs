import type { DiagramSpec } from './types';

export const edate: DiagramSpec = {
  title: 'EDATE shifts 2027-01-31 forward 1 month, landing on 2027-02-28 since February has no 31st day',
  formula: '=EDATE(A2, 1)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 100 }],
  rows: [
    ['Start date', null, 'Result'],
    ['2027-01-31', null, '2027-02-28'],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2027-01-31, the last day of January.' },
  ],
  result: { ref: 'C2', note: 'Shifting 1 month forward would be "February 31", which doesn’t exist — EDATE lands on 2027-02-28, the last valid day of February instead.' },
  arrow: { from: 'A2', to: 'C2' },
};
