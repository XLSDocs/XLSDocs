import type { DiagramSpec } from './types';

export const time: DiagramSpec = {
  title: 'TIME builds 2:35:52 PM from 14, 35, and 52 — the exact reverse of HOUR, MINUTE, and SECOND',
  formula: '=TIME(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [{ width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 60, align: 'right' }, { width: 30 }, { width: 100 }],
  rows: [
    ['Hour', 'Minute', 'Second', null, 'Result'],
    [14, 35, 52, null, '2:35:52 PM'],
  ],
  args: [
    { name: 'hour', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 14.' },
    { name: 'minute', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 35.' },
    { name: 'second', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is 52.' },
  ],
  result: { ref: 'E2', note: 'TIME assembles the three numbers into "2:35:52 PM" — the exact reverse of HOUR, MINUTE, and SECOND, which each pull one of these same three numbers back out of this exact timestamp.' },
  arrow: { from: 'C2', to: 'E2' },
};
