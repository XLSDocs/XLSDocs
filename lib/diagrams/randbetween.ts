import type { DiagramSpec } from './types';

export const randbetween: DiagramSpec = {
  title: 'RANDBETWEEN returns a random whole number between two bounds, inclusive on both ends',
  formula: '=RANDBETWEEN(A2, B2)',
  formulaCell: 'D2',
  columns: [
    { width: 60, align: 'right' },
    { width: 60, align: 'right' },
    { width: 30 },
    { width: 70, align: 'right' },
  ],
  rows: [
    ['Bottom', 'Top', null, 'Result'],
    [1, 100, null, 57],
  ],
  args: [
    { name: 'bottom', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'The lowest whole number RANDBETWEEN can return.' },
    { name: 'top', ref: 'B2', color: 'purple', badgeSide: 'left', note: 'The highest whole number RANDBETWEEN can return.' },
  ],
  result: { ref: 'D2', note: 'RANDBETWEEN returns a whole random integer between bottom and top, inclusive on both ends — a different value every time the sheet recalculates, so 57 here won\'t repeat. Unlike RAND, which only returns decimals between 0 and 1, RANDBETWEEN can return any whole-number range you choose.' },
  arrow: { from: 'B2', to: 'D2' },
};
