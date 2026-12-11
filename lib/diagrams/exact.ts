import type { DiagramSpec } from './types';

export const exact: DiagramSpec = {
  title: 'EXACT treats "West" and "west" as different because it compares case, unlike every other text comparison in Excel',
  formula: '=EXACT(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 70 }, { width: 70 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Text1', 'Text2', null, 'Result'],
    ['West', 'west', null, 'FALSE'],
  ],
  args: [
    { name: 'text1', ref: 'A2', color: 'blue', note: 'A2 holds "West", capitalized.' },
    { name: 'text2', ref: 'B2', color: 'red', note: 'B2 holds "west", all lowercase.' },
  ],
  result: { ref: 'D2', note: 'EXACT compares case as well as content — "West" and "west" differ only in capitalization, so EXACT returns FALSE. The = operator, VLOOKUP, COUNTIF, and MATCH would all treat these as equal and return TRUE.' },
  arrow: { from: 'B2', to: 'D2' },
};
