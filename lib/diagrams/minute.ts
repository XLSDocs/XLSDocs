import type { DiagramSpec } from './types';

export const minute: DiagramSpec = {
  title: 'MINUTE pulls just the minute, 35, out of the same 2:35:52 PM HOUR and SECOND use',
  formula: '=MINUTE(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 110 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Time', null, 'Result'],
    ['2:35:52 PM', null, 35],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is the same 2:35:52 PM HOUR and SECOND use.' },
  ],
  result: { ref: 'C2', note: 'MINUTE returns 35, the minute portion of 2:35:52 PM, ignoring the hour and second entirely. HOUR on this same time returns 14, SECOND returns 52.' },
  arrow: { from: 'A2', to: 'C2' },
};
