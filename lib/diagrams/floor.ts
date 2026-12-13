import type { DiagramSpec } from './types';

export const floor: DiagramSpec = {
  title: 'FLOOR rounds 22 down to 20, the next multiple of 5 — not the nearest one, always down',
  formula: '=FLOOR(A2, B2)',
  formulaCell: 'D2',
  columns: [{ width: 70, align: 'right' }, { width: 80, align: 'right' }, { width: 30 }, { width: 60, align: 'right' }],
  rows: [
    ['Number', 'Significance', null, 'Result'],
    [22, 5, null, 20],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 22 — the same value CEILING uses.' },
    { name: 'significance', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is 5 — round down to the nearest multiple of this.' },
  ],
  result: { ref: 'D2', note: 'FLOOR rounds 22 down to 20, the next multiple of 5 — 25 is too big, so it drops to the nearest multiple below instead of the nearest overall. CEILING rounds this same 22 up to 25 instead.' },
  arrow: { from: 'B2', to: 'D2' },
};
