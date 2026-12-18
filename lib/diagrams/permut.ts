import type { DiagramSpec } from './types';

export const permut: DiagramSpec = {
  title: 'PERMUT finds 60 ways to arrange 3 items chosen from 5, in order — COMBIN ignores the order entirely',
  formula: '=PERMUT(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Chosen', null, 'Result'],
    [5, 3, null, 60],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 5, the total pool of items — the same 5 FACT(5)=120 is built from.' },
    { name: 'number_chosen', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 holds 3, how many of the 5 to arrange in order.' },
  ],
  result: { ref: 'D2', note: "PERMUT returns 60 — 120 (FACT(5)) divided by (5-3)!=2, since order matters: picking A then B is different from B then A. COMBIN(5,3) divides this same 60 further by 3!=6, giving 10, since it treats every ordering of the same 3 items as identical." },
  arrow: { from: 'B2', to: 'D2' },
};
