import type { DiagramSpec } from './types';

export const maxa: DiagramSpec = {
  title: 'MAXA finds 1 \u2014 a stray TRUE outranks every negative number, where MAX would have ignored it and returned -5',
  formula: '=MAXA(A2:A5)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Value', null, 'Result'],
    [-10, null, 1],
    [-5],
    ['TRUE'],
    [-20],
  ],
  args: [
    { name: 'value1', ref: 'A2:A5', color: 'blue', badgeSide: 'left', note: 'A2:A5 holds -10, -5, TRUE, -20 \u2014 MAX would skip TRUE entirely and return -5, the largest genuine number.' },
  ],
  result: { ref: 'C2', note: 'MAXA counts TRUE as 1 instead of skipping it \u2014 and since every real number here is negative, that 1 becomes the largest value, 1. This only matters when a logical value could plausibly outrank the actual numbers, which is rare outside small or negative-number ranges.' },
  arrow: { from: 'A2:A5', to: 'C2' },
};
