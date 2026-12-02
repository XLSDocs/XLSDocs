import type { DiagramSpec } from './types';

export const yearfrac: DiagramSpec = {
  title: 'YEARFRAC returns 0.5 for the 6 months between 2026-01-01 and 2026-07-01, a fraction, not a whole count',
  formula: '=YEARFRAC(A2, B2, 0)',
  formulaCell: 'D2',
  columns: [{ width: 100 }, { width: 100 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Start', 'End', null, 'Result'],
    ['2026-01-01', '2026-07-01', null, 0.5],
  ],
  args: [
    { name: 'start_date', ref: 'A2', color: 'blue', note: 'A2 is 2026-01-01.' },
    { name: 'end_date', ref: 'B2', color: 'red', note: 'B2 is 2026-07-01 — exactly 6 months later.' },
  ],
  result: { ref: 'D2', note: 'YEARFRAC returns a decimal fraction of a year, not a whole count like DATEDIF — 6 months is exactly half a year, so it returns 0.5.' },
  arrow: { from: 'B2', to: 'D2' },
};
