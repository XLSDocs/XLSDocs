import type { DiagramSpec } from './types';

export const datedif: DiagramSpec = {
  title: 'DATEDIF counts the full elapsed years between 2020-03-15 and 2026-11-30, landing on 6',
  formula: '=DATEDIF(A2, B2, "y")',
  formulaCell: 'D2',
  columns: [{ width: 100 }, { width: 100 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Start', 'End', null, 'Result'],
    ['2020-03-15', '2026-11-30', null, 6],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2020-03-15.' },
    { name: 'end_date', ref: 'B2', color: 'red', note: 'B2 is 2026-11-30.' },
  ],
  result: { ref: 'D2', note: 'With unit "y", DATEDIF counts only full elapsed years — 6 — even though the gap also spans extra months and days past the 6th anniversary.' },
  arrow: { from: 'B2', to: 'D2' },
};
