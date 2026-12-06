import type { DiagramSpec } from './types';

export const average: DiagramSpec = {
  title: 'AVERAGE divides the same 360 total by 3 — the count of numeric cells, not all 5 rows',
  formula: '=AVERAGE(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 70, align: 'right' }],
  rows: [
    ['Amount', null, 'Result'],
    [120, null, 120],
    [80],
    ['N/A'],
    [160],
    [null],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds the same five cells SUM uses: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'AVERAGE divides the sum of the numeric cells by how many numeric cells there are — 120 + 80 + 160 = 360, divided by 3 (not 5) — giving 120. "N/A" and the blank cell count toward neither the sum nor the divisor.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
