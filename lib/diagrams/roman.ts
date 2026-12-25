import type { DiagramSpec } from './types';

export const roman: DiagramSpec = {
  title: 'ROMAN(1994) = "MCMXCIV" — one of the most-cited Roman numeral conversions there is',
  formula: '=ROMAN(A2)',
  formulaCell: 'C2',
  columns: [{ width: 70, align: 'right' }, { width: 30 }, { width: 90 }],
  rows: [
    ['Number', null, 'Result'],
    [1994, null, 'MCMXCIV'],
  ],
  args: [
    { name: 'number', ref: 'A2', color: 'blue', badgeSide: 'left', note: 'A2 holds 1994, the Arabic number to convert.' },
  ],
  result: { ref: 'C2', note: 'ROMAN(1994) = "MCMXCIV" in the default Classic style. ARABIC("MCMXCIV") converts it straight back to 1994.' },
  arrow: { from: 'A2', to: 'C2' },
};
