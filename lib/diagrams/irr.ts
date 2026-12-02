import type { DiagramSpec } from './types';

export const irr: DiagramSpec = {
  title: 'IRR finds the single rate, about 28.07%, that makes this 5-period cash-flow stream break even',
  formula: '=IRR(B2:B6)',
  formulaCell: 'D2',
  columns: [{ width: 70 }, { width: 90, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [
    ['Period', 'Cash flow', null, 'IRR'],
    ['Year 0', -10000, null, '28.07%'],
    ['Year 1', 3000],
    ['Year 2', 4200],
    ['Year 3', 6800],
    ['Year 4', 5000],
  ],
  args: [
    { name: 'values', ref: 'B2:B6', color: 'blue', badgeSide: 'left', note: 'B2:B6 is the full cash-flow stream: -10000 upfront, then 3000, 4200, 6800, and 5000 returned over the next 4 years.' },
  ],
  result: { ref: 'D2', note: 'IRR solves for the single rate that makes the NPV of this exact stream equal zero — about 28.07%, the investment’s effective annual return.' },
  arrow: { from: 'B2:B6', to: 'D2' },
};
