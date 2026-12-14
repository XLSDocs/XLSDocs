import type { DiagramSpec } from './types';

export const unichar: DiagramSpec = {
  title: 'UNICHAR converts the code 20320 back into "你" — a code CHAR can\'t reach past the ANSI range',
  formula: '=UNICHAR(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 70, align: 'left' }],
  rows: [
    ['Number', null, 'Result'],
    [20320, null, '你'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 20320, the same code UNICODE("你") returns.' },
  ],
  result: { ref: 'C2', note: 'UNICHAR converts 20320 back into the character "你" — a code CHAR can\'t handle, since CHAR only covers the ANSI range (0-255). UNICODE("你") reverses this exactly, pulling the code 20320 back out.' },
  arrow: { from: 'A2', to: 'C2' },
};
