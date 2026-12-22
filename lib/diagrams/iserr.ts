import type { DiagramSpec } from './types';

export const iserr: DiagramSpec = {
  title: 'ISERR returns FALSE for #N/A specifically — the one error type it alone excludes',
  formula: '=ISERR(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    ['#N/A', null, 'FALSE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds the same #N/A error ISNA\'s own page uses — the error VLOOKUP and MATCH return when nothing matches.' },
  ],
  result: { ref: 'C2', note: 'ISERR returns FALSE here — it catches every error type except #N/A. ISERROR and ISNA would both return TRUE on this exact same value: ISERROR because #N/A is still an error, and ISNA because it\'s specifically #N/A.' },
  arrow: { from: 'A2', to: 'C2' },
};
