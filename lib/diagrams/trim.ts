import type { DiagramSpec } from './types';

export const trim: DiagramSpec = {
  title: 'TRIM strips the leading and trailing spaces and collapses the double space in the middle down to one',
  formula: '=TRIM(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 170 }, { width: 30 }, { width: 110 }],
  rows: [
    ['Text', null, 'Result'],
    ['"  Excel   Tips  "', null, 'Excel Tips'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "  Excel   Tips  ", with extra spaces at both ends and between words.' },
  ],
  result: { ref: 'C2', note: 'TRIM removes the leading and trailing spaces entirely and collapses the multiple spaces between "Excel" and "Tips" down to one, returning "Excel Tips".' },
  arrow: { from: 'A2', to: 'C2' },
};
