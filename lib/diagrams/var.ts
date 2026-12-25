import type { DiagramSpec } from './types';

export const varFn: DiagramSpec = {
  title: 'VAR is the legacy name for VAR.S — same sample data, same 2.5 result',
  formula: '=VAR(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [1, null, 2.5],
    [2],
    [3],
    [4],
    [5],
  ],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds the same 5 values VAR.S and VAR.P both use.' },
  ],
  result: { ref: 'C2', note: 'VAR divides the total squared deviation (10) by 4 (n-1), giving 2.5 — identical to VAR.S on this exact data, since VAR is just its older name.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
