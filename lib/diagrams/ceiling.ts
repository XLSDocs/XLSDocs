import type { DiagramSpec } from './types';

export const ceiling: DiagramSpec = {
  title: 'CEILING rounds 22 up to 25, the next multiple of 5 — not the nearest one, always up',
  formula: '=CEILING(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 80, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Significance', null, 'Result'],
    [22, 5, null, 25],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 22.' },
    { name: 'significance', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 5 — round up to the nearest multiple of this.' },
  ],
  result: { ref: 'D2', note: 'CEILING rounds 22 up to 25, the next multiple of 5 — 20 is too small, so it jumps to the next one up instead of the nearest.' },
  arrow: { from: 'B2', to: 'D2' },
};
