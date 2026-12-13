import type { DiagramSpec } from './types';

export const clean: DiagramSpec = {
  title: 'CLEAN removes the invisible line break after "Data" — LEN drops from 5 to 4',
  formula: '=CLEAN(A2)',
  formulaCell: 'D2',
  columns: [{ width: 90, align: 'left' }, { width: 60, align: 'right' }, { width: 30 }, { width: 90, align: 'left' }, { width: 60, align: 'right' }],
  rows: [
    ['Text', 'Length', null, 'Result', 'Length'],
    ['Data', 5, null, 'Data', 4],
  ],
  args: [
    { name: 'text', ref: 'A2', color: 'blue', note: 'A2 displays as "Data" but LEN(A2) is 5 — a non-printable line break (CHAR(10)) sits hidden right after it, invisible in the cell.' },
  ],
  result: { ref: 'D2', note: 'CLEAN strips the hidden line break — D2 looks identical to A2, but LEN(D2) is 4, one character shorter, proving the invisible character is genuinely gone, not just hidden from view.' },
  arrow: { from: 'A2', to: 'D2' },
};
