import type { DiagramSpec } from './types';

export const rept: DiagramSpec = {
  title: 'REPT repeats "★" 4 times in a row, building "★★★★" directly inside the formula',
  formula: '=REPT(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 60 }, { width: 90, align: 'right' }, { width: 30 }, { width: 100 }],
  rows: [
    ['Text', 'Times', null, 'Result'],
    ['★', 4, null, '★★★★'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds a single "★" character.' },
    { name: 'number_times', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 4 — repeat it 4 times.' },
  ],
  result: { ref: 'D2', note: 'REPT repeats A2 exactly B2 times in a row, with nothing inserted between repetitions — "★" repeated 4 times becomes "★★★★", a quick way to build an in-cell bar without a chart object.' },
  arrow: { from: 'B2', to: 'D2' },
};
