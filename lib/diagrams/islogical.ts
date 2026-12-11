import type { DiagramSpec } from './types';

export const islogical: DiagramSpec = {
  title: 'ISLOGICAL confirms A2 holds a genuine TRUE/FALSE value, not just text that looks like one',
  formula: '=ISLOGICAL(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'center' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    ['TRUE', null, 'TRUE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds a genuine boolean TRUE, the result of a real comparison.' },
  ],
  result: { ref: 'C2', note: 'ISLOGICAL returns TRUE because A2 holds an actual logical value. If A2 instead held the text "TRUE" typed as a string, ISLOGICAL would return FALSE — it only recognizes a real boolean, not something that merely looks like one.' },
  arrow: { from: 'A2', to: 'C2' },
};
