import type { DiagramSpec } from './types';

export const isna: DiagramSpec = {
  title: 'ISNA returns TRUE only for the #N/A error specifically, not other error types',
  formula: '=ISNA(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    ['#N/A', null, 'TRUE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds #N/A, the error VLOOKUP and MATCH return when nothing matches.' },
  ],
  result: { ref: 'C2', note: 'ISNA returns TRUE only for #N/A specifically. ISERROR would also return TRUE here, since #N/A is still an error — but unlike ISERROR, ISNA would return FALSE on a different error type like #DIV/0!.' },
  arrow: { from: 'A2', to: 'C2' },
};
