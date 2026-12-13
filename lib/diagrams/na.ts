import type { DiagramSpec } from './types';

export const na: DiagramSpec = {
  title: 'NA takes no arguments and always returns #N/A, deliberately',
  formula: '=NA()',
  formulaCell: 'A1',
  headerRow: false,
  columns: [{ width: 100, align: 'center' }],
  rows: [['#N/A']],
  args: [],
  result: { ref: 'A1', note: 'NA takes no arguments and always returns #N/A, on purpose — a chart skips a point that holds #N/A entirely, instead of plotting it as zero. ISNA(NA()) returns TRUE, since this is a genuine #N/A error, not just text that looks like one.' },
};
