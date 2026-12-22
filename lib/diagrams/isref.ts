import type { DiagramSpec } from './types';

export const isref: DiagramSpec = {
  title: 'ISREF returns TRUE for an actual cell reference — not for text that merely looks like one',
  formula: '=ISREF(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    [42, null, 'TRUE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is passed in as an actual cell reference — what it contains (42) doesn\'t matter, only that A2 itself resolves to a real location.' },
  ],
  result: { ref: 'C2', note: 'ISREF(A2) returns TRUE because A2 is a genuine reference. ISREF("A1") on the literal text "A1" instead returns FALSE — it\'s just a string that looks like a reference. Wrapping it as ISREF(INDIRECT("A1")) makes it a real reference again, returning TRUE.' },
  arrow: { from: 'A2', to: 'C2' },
};
