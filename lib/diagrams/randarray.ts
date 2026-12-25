import type { DiagramSpec } from './types';

export const randarray: DiagramSpec = {
  title: 'RANDARRAY spills a 2×2 grid of random decimals in one formula, with no source data needed',
  formula: '=RANDARRAY(2, 2)',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 80, align: 'right' }, { width: 80, align: 'right' }],
  rows: [
    [0.7134, 0.0825],
    [0.4553, 0.9187],
  ],
  args: [],
  result: { ref: 'A1:B2', note: 'rows=2, columns=2 — RANDARRAY spills a 2×2 grid of random decimals between 0 and 1, one fresh value per cell, with no source data to point at. Every cell recalculates independently, so none of these 4 numbers will repeat next time the sheet updates. RAND returns one decimal at a time; RANDARRAY fills a whole spilled range in a single formula.' },
};
