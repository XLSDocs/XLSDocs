import type { DiagramSpec } from './types';

export const today: DiagramSpec = {
  title: 'TODAY takes no arguments and returns whatever the current date is, recalculating automatically every day',
  formula: '=TODAY()',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 100 }],
  rows: [['2026-12-03']],
  args: [],
  result: { ref: 'A1', note: 'TODAY takes no arguments at all and returns the current date — today it’s 2026-12-03, but the formula recalculates to a new date automatically every day, with no manual input.' },
};
