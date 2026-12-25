import type { DiagramSpec } from './types';

export const valuetotext: DiagramSpec = {
  title: 'VALUETOTEXT with format=1 wraps a text value in quotes, like it would be typed into a formula',
  formula: '=VALUETOTEXT(A1, 1)',
  formulaCell: 'C1',
  headerRow: false,
  columns: [{ width: 90, align: 'right' }, { width: 30 }, { width: 100 }],
  rows: [['Apple', null, '"Apple"']],
  args: [
    { name: 'value', ref: 'A1', color: 'blue', badgeSide: 'left', note: 'A1 holds the text Apple.' },
  ],
  result: { ref: 'C1', note: 'format=1 wraps a text value in quotes, exactly as it would need to be typed into a formula: "Apple". format=0 (the default) returns it unquoted instead — just Apple. VALUETOTEXT is ARRAYTOTEXT\'s single-value counterpart.' },
  arrow: { from: 'A1', to: 'C1' },
};
