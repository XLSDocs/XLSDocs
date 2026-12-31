import type { DiagramSpec } from './types';

export const combin: DiagramSpec = {
  title: 'COMBIN finds 10 unique groups of 3 chosen from 5, with order ignored — PERMUT counts each ordering separately',
  formula: '=COMBIN(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Chosen', null, 'Result'],
    [5, 3, null, 10],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 5, the same total pool PERMUT uses.' },
    { name: 'number_chosen', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 holds 3, the same number chosen PERMUT uses.' },
  ],
  result: { ref: 'D2', note: 'COMBIN returns 10 — PERMUT(5,3)=60 divided by 3!=6, since COMBIN treats every ordering of the same 3 items as one single group. FACT(5)=120 is the common starting point both functions divide down from. On this identical 5/3 input, COMBINA (which allows the same item to be chosen more than once) returns 35.' },
  arrow: { from: 'B2', to: 'D2' },
};
