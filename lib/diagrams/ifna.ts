import type { DiagramSpec } from './types';

export const ifna: DiagramSpec = {
  title: 'IFNA catches the #N/A error in A2 and returns "Not found" instead',
  formula: '=IFNA(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 90 }, { width: 110, align: 'left' }, { width: 30 }, { width: 110, align: 'left' }],
  rows: [
    ['Value', 'Fallback', null, 'Result'],
    ['#N/A', 'Not found', null, 'Not found'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds #N/A, the same error ISNA uses — the result VLOOKUP or MATCH return when nothing matches.' },
    { name: 'value_if_na', ref: 'B2', color: 'red', note: 'B2 holds the fallback text to show instead.' },
  ],
  result: { ref: 'D2', note: 'Since A2 is specifically #N/A, IFNA returns the fallback from B2. Unlike IFERROR, IFNA leaves every other error type — #DIV/0!, #VALUE!, #REF! — to surface normally instead of catching it too.' },
  arrow: { from: 'B2', to: 'D2' },
};
