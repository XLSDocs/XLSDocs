import type { DiagramSpec } from './types';

export const find: DiagramSpec = {
  title: 'FIND is case-sensitive — searching for lowercase "report" inside "Monthly Report.xlsx" finds no exact match',
  formula: '=FIND("report", A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 200 }, { width: 30 }, { width: 90 }],
  rows: [
    ['Within_text', null, 'Result'],
    ['Monthly Report.xlsx', null, '#VALUE!'],
  ],
  args: [
    { name: 'within_text', ref: 'A2', color: 'blue', note: 'A2 holds "Monthly Report.xlsx" — the capital R in "Report" doesn’t match the lowercase "report" being searched for.' },
  ],
  result: { ref: 'C2', note: 'FIND is case-sensitive — since the formula searches for lowercase "report" but the text only contains capitalized "Report", no exact match exists and FIND returns the #VALUE! error.' },
  arrow: { from: 'A2', to: 'C2' },
};
