import type { DiagramSpec } from './types';

export const arraytotext: DiagramSpec = {
  title: 'ARRAYTOTEXT flattens an array into one comma-separated text string',
  formula: '=ARRAYTOTEXT(A1:B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 50, align: 'right' }, { width: 50, align: 'right' }, { width: 30 }, { width: 170 }],
  rows: [
    [10, 30],
    [20, 40, null, '10, 30, 20, 40'],
  ],
  args: [
    { name: 'array', ref: 'A1:B2', color: 'blue', badgeSide: 'left', note: 'A1:B2 is the same 2×2 grid TOROW and TOCOL both reshape.' },
  ],
  result: { ref: 'D2', note: 'ARRAYTOTEXT flattens the whole array into one comma-separated string, in the same row-by-row scan order TOCOL uses: "10, 30, 20, 40". format=1 would return a formula-literal instead: {10,30;20,40}.' },
  arrow: { from: 'A1:B2', to: 'D2' },
};
