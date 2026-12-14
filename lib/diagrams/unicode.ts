import type { DiagramSpec } from './types';

export const unicode: DiagramSpec = {
  title: 'UNICODE returns 20320, the code point for "你" — a character CODE can\'t reach past the ANSI range',
  formula: '=UNICODE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 70, align: 'left' }, { width: 30 }, { width: 80, align: 'right' }],
  rows: [
    ['Text', null, 'Result'],
    ['你', null, 20320],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds "你" — a character far outside the 0-255 ANSI range CODE is limited to.' },
  ],
  result: { ref: 'C2', note: 'UNICODE returns 20320, the real Unicode code point for "你". CODE on this same cell can\'t represent it correctly, since CODE only understands the ANSI character set (0-255). UNICHAR(20320) reverses this exactly, converting the code back into "你".' },
  arrow: { from: 'A2', to: 'C2' },
};
