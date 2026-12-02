import type { DiagramSpec } from './types';

export const nper: DiagramSpec = {
  title: 'NPER confirms it takes 24 periods to pay a 4512.59 balance down to zero at $200/period',
  formula: '=NPER(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [
    { width: 70, align: 'right' },
    { width: 80, align: 'right' },
    { width: 90, align: 'right' },
    { width: 30 },
    { width: 90, align: 'right' },
  ],
  rows: [
    ['Rate', 'Pmt', 'PV', null, 'Nper'],
    ['0.5%', -200, 4512.59, null, 24],
  ],
  args: [
    { name: 'rate', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 0.5% — the same monthly rate PV and FV used.' },
    { name: 'pmt', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is -200 — the same $200 monthly payment.' },
    { name: 'pv', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is 4512.59 — exactly the present value PV calculated for this same payment stream.' },
  ],
  result: { ref: 'E2', note: 'Given the same rate, payment, and present value PV already computed, NPER confirms it takes exactly 24 periods to pay the balance down to zero — the same 24 months PV and FV both assumed.' },
  arrow: { from: 'C2', to: 'E2' },
};
