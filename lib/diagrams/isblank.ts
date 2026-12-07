import type { DiagramSpec } from './types';

export const isblank: DiagramSpec = {
  title: 'ISBLANK checks whether A2 is completely empty — it is, so the result is TRUE',
  formula: '=ISBLANK(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    [null, null, 'TRUE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 is empty — nothing has ever been entered in it.' },
  ],
  result: { ref: 'C2', note: 'ISBLANK checks whether a cell is completely empty — since A2 has nothing in it at all, the result is TRUE. A cell holding 0, an empty-looking formula result like "", or any text would all return FALSE.' },
  arrow: { from: 'A2', to: 'C2' },
};
