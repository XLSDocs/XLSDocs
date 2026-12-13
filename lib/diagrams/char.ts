import type { DiagramSpec } from './types';

export const charFn: DiagramSpec = {
  title: 'CHAR converts the code 65 back into "A" — the exact reverse of CODE',
  formula: '=CHAR(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'left' }],
  rows: [
    ['Number', null, 'Result'],
    [65, null, 'A'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 65, the same code CODE("A") returns.' },
  ],
  result: { ref: 'C2', note: 'CHAR converts 65 back into the character "A". CODE("A") reverses this exactly, pulling the code 65 back out.' },
  arrow: { from: 'A2', to: 'C2' },
};
