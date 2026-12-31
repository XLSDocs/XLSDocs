import type { DiagramSpec } from './types';

export const frequency: DiagramSpec = {
  title: 'FREQUENCY sorts 5 values into 3 bins \u2014 2, 2, 1 \u2014 spilling every count at once into E2:E4',
  formula: '=FREQUENCY(A2:A6, C2:C3)',
  formulaCell: 'E2',
  columns: [{ width: 60, align: 'right' }, { width: 30 }, { width: 50, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Data', null, 'Bins', null, 'Result'],
    [15, null, 50, null, 2],
    [85, null, 90, null, 2],
    [40, null, null, null, 1],
    [95],
    [60],
  ],
  args: [
    { name: 'data_array', ref: 'A2:A6', color: 'blue', badgeSide: 'left', badgeAt: 'A6', note: 'A2:A6 holds 5 values: 15, 85, 40, 95, 60.' },
    { name: 'bins_array', ref: 'C2:C3', color: 'red', badgeSide: 'left', badgeAt: 'C3', note: 'C2:C3 defines 2 boundaries, 50 and 90, which split the data into 3 bins.' },
  ],
  result: { ref: 'E2:E4', note: 'FREQUENCY counts how many values fall at or below each boundary, then everything above the last one: \u2264\u200950 gets 15 and 40 (2), 51\u201390 gets 85 and 60 (2), and >90 gets 95 (1) \u2014 one more count than there are boundaries, spilled all at once into E2:E4.' },
  arrow: { from: 'C2:C3', to: 'E2:E4' },
};
