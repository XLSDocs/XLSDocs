import type { DiagramSpec } from './types';

export const pi: DiagramSpec = {
  title: 'PI takes no arguments and always returns 3.14159265358979, Excel\'s precision limit for this constant',
  formula: '=PI()',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 120 }],
  rows: [['3.14159265358979']],
  args: [],
  result: { ref: 'A1', note: 'PI takes no arguments at all and always returns 3.14159265358979 — unlike TODAY or NOW, this value never changes, since it\'s not volatile.' },
};
