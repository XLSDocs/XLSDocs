import type { DiagramSpec } from './types';

export const mmult: DiagramSpec = {
  title: 'MMULT multiplies a matrix by its own inverse (from MINVERSE) and gets back the identity matrix',
  formula: '=MMULT(A1:B2, D1:E2)',
  formulaCell: 'G1',
  headerRow: false,
  columns: [
    { width: 60, align: 'right' },
    { width: 60, align: 'right' },
    { width: 30 },
    { width: 80, align: 'right' },
    { width: 80, align: 'right' },
    { width: 30 },
    { width: 50, align: 'right' },
    { width: 50, align: 'right' },
  ],
  rows: [
    [4, 7, null, '0.6', '-0.7', null, 1, 0],
    [2, 6, null, '-0.2', '0.4', null, 0, 1],
  ],
  args: [
    { name: 'array1', ref: 'A1:B2', color: 'blue', badgeSide: 'left', badgeAt: 'B2', note: 'A1:B2 is the same matrix MDETERM and MINVERSE both already worked with.' },
    { name: 'array2', ref: 'D1:E2', color: 'red', badgeSide: 'left', badgeAt: 'E2', note: 'D1:E2 is MINVERSE\u2019s own spilled result \u2014 array1\u2019s inverse.' },
  ],
  result: {
    ref: 'G1:H2',
    note: 'MMULT returns the identity matrix [[1,0],[0,1]] \u2014 real matrix multiplication (row\u00d7column, not an element-by-element product like SUMPRODUCT), confirming array2 really is array1\u2019s inverse. In real Excel, tiny floating-point noise (like 4.44E-16 instead of exactly 0) can show up here, the same precision caveat MDETERM\u2019s own page already notes.',
  },
  arrow: { from: 'D1:E2', to: 'G1:H2' },
};
