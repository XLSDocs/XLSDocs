import type { DiagramSpec } from './types';

export const rate: DiagramSpec = {
  title: 'RATE solves backward for the 0.5% periodic rate behind the same 24/-200/4512.59 payment stream',
  formula: '=RATE(A2, B2, C2)',
  formulaCell: 'E2',
  columns: [
    { width: 60, align: 'right' },
    { width: 80, align: 'right' },
    { width: 90, align: 'right' },
    { width: 30 },
    { width: 90, align: 'right' },
  ],
  rows: [
    ['Nper', 'Pmt', 'PV', null, 'Rate'],
    [24, -200, 4512.59, null, '0.5%'],
  ],
  args: [
    { name: 'nper', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 is 24 — the same 24 monthly payments PV, FV, and NPER all used.' },
    { name: 'pmt', ref: 'B2', color: 'red', badgeSide: 'left', note: 'B2 is -200 — the same $200 monthly payment.' },
    { name: 'pv', ref: 'C2', color: 'purple', badgeSide: 'left', note: 'C2 is 4512.59 — the same present value PV calculated.' },
  ],
  result: { ref: 'E2', note: 'Given the same nper, payment, and present value every other function in this family used, RATE solves backward for the one piece none of them were given directly: a 0.5% periodic rate.' },
  arrow: { from: 'C2', to: 'E2' },
};
