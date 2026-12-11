import type { DiagramSpec } from './types';

export const product: DiagramSpec = {
  title: 'PRODUCT multiplies 120 x 80 x 160 into 1,536,000, skipping the text and blank cell the same way SUM does',
  formula: '=PRODUCT(A2:A6)',
  formulaCell: 'C2',
  columns: [{ width: 80, align: 'right' }, { width: 30 }, { width: 90, align: 'right' }],
  rows: [['Amount', null, 'Result'], [120, null, 1536000], [80], ['N/A'], [160], [null]],
  args: [
    { name: 'number1', ref: 'A2:A6', color: 'blue', badgeSide: 'left', note: 'A2:A6 holds the same five cells SUM and the others use: 120, 80, the text "N/A", 160, and one blank cell.' },
  ],
  result: { ref: 'C2', note: 'PRODUCT multiplies only the numeric cells together — 120 x 80 x 160 = 1,536,000 — skipping the text "N/A" and the blank cell entirely, the same way SUM skips them. SUM on this exact same range returns 360.' },
  arrow: { from: 'A2:A6', to: 'C2' },
};
