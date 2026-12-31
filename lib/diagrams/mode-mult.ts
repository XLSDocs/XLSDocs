import type { DiagramSpec } from './types';

export const modeMult: DiagramSpec = {
  title: 'MODE.MULT spills both tied modes, 3 and 8, into C2:C3 \u2014 where MODE.SNGL could only return one',
  formula: '=MODE.MULT(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [3, null, 3],
    [3, null, 8],
    [8],
    [8],
    [15],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds 3, 3, 8, 8, 15 \u2014 both 3 and 8 appear twice, tied for most frequent; 15 appears only once.' },
  ],
  result: { ref: 'C2:C3', note: 'MODE.MULT spills both tied values, 3 and 8, into C2:C3, in the order each first appears. MODE.SNGL on this same data would return only 3, the first one \u2014 silently dropping 8 from the answer.' },
  arrow: { from: 'A2:A6', to: 'C2:C3' },
};
