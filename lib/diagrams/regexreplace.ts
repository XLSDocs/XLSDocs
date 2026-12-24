import type { DiagramSpec } from './types';

export const regexreplace: DiagramSpec = {
  title: 'REGEXREPLACE swaps the \\d+ match in "SKU-4521-RED" for "0000", leaving the rest of the text untouched',
  formula: '=REGEXREPLACE(A2, B2, "0000")',
  formulaCell: 'D2',
  headerRow: false,
  columns: [{ width: 150 }, { width: 70 }, { width: 30 }, { width: 150, align: 'left' }],
  rows: [
    ['Text', 'Pattern', null, 'Result'],
    ['SKU-4521-RED', '\\d+', null, 'SKU-0000-RED'],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 holds the same "SKU-4521-RED" from REGEXTEST and REGEXEXTRACT’s own pages.' },
    { name: 'pattern', ref: 'B2', color: 'red', note: 'B2 holds the same \\d+ pattern, matching the "4521" REGEXEXTRACT pulled out.' },
  ],
  result: { ref: 'D2', note: 'Every match of \\d+ is replaced with the literal "0000" — here just the one match, "4521" — producing "SKU-0000-RED". The text outside the match, "SKU-" and "-RED", is left completely untouched.' },
  arrow: { from: 'B2', to: 'D2' },
};
