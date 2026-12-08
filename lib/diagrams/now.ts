import type { DiagramSpec } from './types';

export const now: DiagramSpec = {
  title: 'NOW takes no arguments and returns the current date and time together, recalculating automatically every time the sheet does',
  formula: '=NOW()',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 150 }],
  rows: [['2026-12-08 14:32']],
  args: [],
  result: { ref: 'A1', note: 'NOW takes no arguments at all and returns the current date and time together — TODAY would return just 2026-12-08, with no time portion. Like TODAY, it recalculates automatically every time the workbook does, with no manual input.' },
};
