import type { DiagramSpec } from './types';

export const second: DiagramSpec = {
  title: 'SECOND pulls just the second, 52, out of the same 2:35:52 PM HOUR and MINUTE use',
  formula: '=SECOND(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 110 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Time', null, 'Result'],
    ['2:35:52 PM', null, 52],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is the same 2:35:52 PM HOUR and MINUTE use.' },
  ],
  result: { ref: 'C2', note: 'SECOND returns 52, the finest-grained piece of the timestamp, ignoring the hour and minute. HOUR on this same time returns 14, MINUTE returns 35.' },
  arrow: { from: 'A2', to: 'C2' },
};
