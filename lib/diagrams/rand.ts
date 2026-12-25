import type { DiagramSpec } from './types';

export const rand: DiagramSpec = {
  title: 'RAND takes no arguments and returns a brand-new random decimal between 0 and 1 every time the sheet recalculates',
  formula: '=RAND()',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 100 }],
  rows: [['0.4729']],
  args: [],
  result: { ref: 'A1', note: 'RAND takes no arguments and returns a random decimal between 0 (inclusive) and 1 (exclusive) — a brand-new value every time the sheet recalculates, so this exact number will never show up again. RANDBETWEEN and RANDARRAY both build on this same idea.' },
};
