import type { DiagramSpec } from './types';

export const falseFn: DiagramSpec = {
  title: 'FALSE() takes no arguments and returns the logical value FALSE',
  formula: '=FALSE()',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 80, align: 'center' }],
  rows: [['FALSE']],
  args: [],
  result: { ref: 'A1', note: 'FALSE() takes no arguments and returns the logical value FALSE — identical to just typing FALSE directly into a cell, with no formula at all. TRUE() is its exact counterpart.' },
};
