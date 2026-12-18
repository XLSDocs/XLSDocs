import type { DiagramSpec } from './types';

export const correl: DiagramSpec = {
  title: 'CORREL finds 1.00, a perfect positive correlation between A2:A4 and B2:B4',
  formula: '=CORREL(A2:A4, B2:B4)',
  formulaCell: 'D2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['X', 'Y', null, 'Result'],
    [1, 2, null, 1],
    [2, 4],
    [3, 6],
  ],
  args: [
    { name: 'array1', ref: 'A2:A4', color: 'blue', badgeSide: 'left', badgeAt: 'A4', note: 'A2:A4 holds 1, 2, 3.' },
    { name: 'array2', ref: 'B2:B4', color: 'red', badgeSide: 'left', badgeAt: 'B4', note: 'B2:B4 holds 2, 4, 6 — exactly double each X value.' },
  ],
  result: { ref: 'D2', note: "CORREL returns 1.00 (shown as 1) — a perfect positive correlation, since every Y value is exactly double its matching X value. A real-world dataset rarely lines up this perfectly; values closer to 0 mean little to no linear relationship." },
  arrow: { from: 'B2:B4', to: 'D2' },
};
