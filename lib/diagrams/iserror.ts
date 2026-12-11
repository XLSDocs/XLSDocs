import type { DiagramSpec } from './types';

export const iserror: DiagramSpec = {
  title: 'ISERROR returns TRUE for any error type at all — here, a #DIV/0!',
  formula: '=ISERROR(A2)',
  formulaCell: 'C2',
  headerRow: false,
  columns: [{ width: 90 }, { width: 30 }, { width: 70, align: 'center' }],
  rows: [
    ['Value', null, 'Result'],
    ['#DIV/0!', null, 'TRUE'],
  ],
  args: [
    { name: 'value', ref: 'A2', color: 'blue', note: 'A2 holds a #DIV/0! error, the result of a formula like =10/0.' },
  ],
  result: { ref: 'C2', note: 'ISERROR returns TRUE for any error type at all — #DIV/0!, #VALUE!, #REF!, #N/A, every one of them. ISNA would return FALSE here, since this isn’t specifically a #N/A error.' },
  arrow: { from: 'A2', to: 'C2' },
};
