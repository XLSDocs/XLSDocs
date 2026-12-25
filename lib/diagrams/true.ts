import type { DiagramSpec } from './types';

export const trueFn: DiagramSpec = {
  title: 'TRUE() takes no arguments and returns the logical value TRUE',
  formula: '=TRUE()',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 80, align: 'center' }],
  rows: [['TRUE']],
  args: [],
  result: { ref: 'A1', note: 'TRUE() takes no arguments and returns the logical value TRUE — identical to just typing TRUE directly into a cell, with no formula at all. FALSE() is its exact counterpart.' },
};
