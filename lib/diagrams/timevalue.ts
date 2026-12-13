import type { DiagramSpec } from './types';

export const timevalue: DiagramSpec = {
  title: 'TIMEVALUE converts the text "2:35:52 PM" into its real time serial number, 0.608241',
  formula: '=TIMEVALUE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 100 }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Time text', null, 'Result'],
    ['2:35:52 PM', null, 0.608241],
  ],
  args: [
    { name: 'time_text', ref: 'A2', color: 'blue', note: 'A2 holds "2:35:52 PM" stored as text, not a real time — the same timestamp TIME, HOUR, MINUTE, and SECOND all use.' },
  ],
  result: { ref: 'C2', note: 'TIMEVALUE parses the text and returns the real time serial number, 0.608241 — a fraction of a full day, since 2:35:52 PM is about 60.8% of the way through the day. DATEVALUE works the same way for a date instead of a time.' },
  arrow: { from: 'A2', to: 'C2' },
};
