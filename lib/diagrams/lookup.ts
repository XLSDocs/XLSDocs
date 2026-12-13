import type { DiagramSpec } from './types';

export const lookup: DiagramSpec = {
  title: 'LOOKUP finds 75 falls between 70 and 80 in the sorted list, returning "C"',
  formula: '=LOOKUP(D2, A2:A6, B2:B6)',
  formulaCell: 'E2',
  columns: [{ width: 60, align: 'right' }, { width: 50, align: 'left' }, { width: 30 }, { width: 60, align: 'right' }, { width: 60, align: 'left' }],
  rows: [
    ['Score', 'Grade', null, 'Lookup', 'Result'],
    [0, 'F', null, 75, 'C'],
    [60, 'D'],
    [70, 'C'],
    [80, 'B'],
    [90, 'A'],
  ],
  args: [
    { name: 'lookup_value', ref: 'D2', color: 'blue', note: 'D2 holds 75, the value to search for.' },
    { name: 'lookup_vector', ref: 'A2:A6', color: 'red', badgeAt: 'A4', note: 'A2:A6 must be sorted ascending — LOOKUP finds the largest value at or below 75, which is 70 in row 4.' },
    { name: 'result_vector', ref: 'B2:B6', color: 'purple', badgeAt: 'B4', badgeSide: 'left', note: 'It returns the value from the same row in B2:B6.' },
  ],
  match: 'A4:B4',
  result: { ref: 'E2', note: 'LOOKUP returns "C", the grade matching the largest score at or below 75. Unlike VLOOKUP or XLOOKUP, LOOKUP has no exact-match option — it always finds the nearest value at or below the target, never an exact-only match.' },
  arrow: { from: 'B4', to: 'E2' },
};
