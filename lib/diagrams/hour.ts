import type { DiagramSpec } from './types';

export const hour: DiagramSpec = {
  title: 'HOUR pulls just the hour, 14, out of the same 2:35:52 PM MINUTE and SECOND use',
  formula: '=HOUR(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 110 }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Time', null, 'Result'],
    ['2:35:52 PM', null, 14],
  ],
  args: [
    { name: 'serial_number', ref: 'A2', color: 'blue', note: 'A2 is the same 2:35:52 PM MINUTE and SECOND use.' },
  ],
  result: { ref: 'C2', note: 'HOUR reads the fractional time portion and returns 14, always on a 24-hour clock — 2:35:52 PM is 14 hours into the day, not 2. MINUTE on this same time returns 35, SECOND returns 52.' },
  arrow: { from: 'A2', to: 'C2' },
};
