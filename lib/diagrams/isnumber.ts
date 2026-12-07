import type { DiagramSpec } from './types';

export const isnumber: DiagramSpec = {
  title: 'ISNUMBER checks whether A2 holds a genuine number — 120 does, so the result is TRUE',
  formula: '=ISNUMBER(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    [120, null, 'TRUE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 120, an actual number.' },
  ],
  result: { ref: 'C2', note: 'ISNUMBER checks whether a cell holds a genuine number — since A2 is 120, the result is TRUE. Text, a text-formatted number like "100", and a blank cell would all return FALSE.' },
  arrow: { from: 'A2', to: 'C2' },
};
