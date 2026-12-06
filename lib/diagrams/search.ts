import type { DiagramSpec } from './types';

export const search: DiagramSpec = {
  title: 'SEARCH ignores letter case — the same lowercase "report" matches "Report" at position 9, where FIND returned an error',
  formula: '=SEARCH("report", A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 200 }, { width: 30 }, { width: 90 }],
  rows: [
    ['Within_text', null, 'Result'],
    ['Monthly Report.xlsx', null, 9],
  ],
  args: [
    { name: 'within_text', ref: 'A2', color: 'blue', note: 'A2 holds the same "Monthly Report.xlsx" FIND uses.' },
  ],
  result: { ref: 'C2', note: 'SEARCH ignores letter case entirely — lowercase "report" matches the capitalized "Report" starting at character 9, so SEARCH returns 9. FIND would have returned #VALUE! on this exact same text.' },
  arrow: { from: 'A2', to: 'C2' },
};
