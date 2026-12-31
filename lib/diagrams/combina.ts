import type { DiagramSpec } from './types';

export const combina: DiagramSpec = {
  title: 'COMBINA finds 35 ways to choose 3 from a group of 5 when repeats are allowed \u2014 COMBIN allows only 10 without repeats',
  formula: '=COMBINA(A2, B2)',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 60, align: 'right' }, { width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Chosen', null, 'Result'],
    [5, 3, null, 35],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 5, the exact same total pool COMBIN(5,3) uses.' },
    { name: 'number_chosen', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 holds 3, the exact same number chosen COMBIN(5,3) uses.' },
  ],
  result: { ref: 'D2', note: 'COMBINA returns 35 \u2014 on this identical 5/3 input, COMBIN(5,3) returns only 10, since COMBIN never lets the same item be chosen twice. Allowing repeats always gives COMBINA a result at least as large as COMBIN\u2019s.' },
  arrow: { from: 'B2', to: 'D2' },
};
