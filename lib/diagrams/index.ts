import type { DiagramSpec } from './types';
import { dsum } from './dsum';
import { daverage } from './daverage';
import { dcount } from './dcount';
import { dmax } from './dmax';
import { dmin } from './dmin';
import { dget } from './dget';
import { dcounta } from './dcounta';
import { dproduct } from './dproduct';
import { dstdev } from './dstdev';
import { dvar } from './dvar';
import { dvarp } from './dvarp';
import { dstdevp } from './dstdevp';
import { vara } from './vara';
import { varpa } from './varpa';
import { stdeva } from './stdeva';
import { stdevpa } from './stdevpa';
import { workdayIntl } from './workday-intl';
import { networkdaysIntl } from './networkdays-intl';
import { skew } from './skew';
import { skewP } from './skew-p';
import { kurt } from './kurt';
import { percentrankInc } from './percentrank-inc';
import { percentrankExc } from './percentrank-exc';
import { trimmean } from './trimmean';
import { normDist } from './norm-dist';
import { normSDist } from './norm-s-dist';
import { normInv } from './norm-inv';
import { ifFn } from './if';
import { xlookup } from './xlookup';
import { vlookup } from './vlookup';
import { hlookup } from './hlookup';
import { indexMatch } from './index-match';
import { sumifs } from './sumifs';
import { countifs } from './countifs';
import { averageifs } from './averageifs';
import { sumif } from './sumif';
import { countif } from './countif';
import { averageif } from './averageif';
import { maxifs } from './maxifs';
import { minifs } from './minifs';
import { xmatch } from './xmatch';
import { sumproduct } from './sumproduct';
import { filterFn } from './filter';
import { unique } from './unique';
import { sortFn } from './sort';
import { textjoin } from './textjoin';
import { rankEq } from './rank-eq';
import { large } from './large';
import { textsplit } from './textsplit';
import { offset } from './offset';
import { sequence } from './sequence';
import { transpose } from './transpose';
import { switchFn } from './switch';
import { networkdays } from './networkdays';
import { choose } from './choose';
import { mid } from './mid';
import { edate } from './edate';
import { groupby } from './groupby';
import { workday } from './workday';
import { hstack } from './hstack';
import { pmt } from './pmt';
import { vstack } from './vstack';
import { textbefore } from './textbefore';
import { datedif } from './datedif';
import { textafter } from './textafter';
import { eomonth } from './eomonth';
import { npv } from './npv';
import { ifs } from './ifs';
import { substitute } from './substitute';
import { fv } from './fv';
import { left } from './left';
import { date } from './date';
import { irr } from './irr';
import { right } from './right';
import { weekday } from './weekday';
import { pv } from './pv';
import { nper } from './nper';
import { yearfrac } from './yearfrac';
import { proper } from './proper';
import { concat } from './concat';
import { round } from './round';
import { rate } from './rate';
import { small } from './small';
import { len } from './len';
import { mod } from './mod';
import { trim } from './trim';
import { year } from './year';
import { text } from './text';
import { upper } from './upper';
import { ceiling } from './ceiling';
import { today } from './today';
import { andFn } from './and';
import { orFn } from './or';
import { notFn } from './not';
import { sum } from './sum';
import { average } from './average';
import { count } from './count';
import { max } from './max';
import { min } from './min';
import { counta } from './counta';
import { lower } from './lower';
import { find } from './find';
import { search } from './search';
import { roundup } from './roundup';
import { rounddown } from './rounddown';
import { abs } from './abs';
import { isnumber } from './isnumber';
import { istext } from './istext';
import { isblank } from './isblank';
import { month } from './month';
import { day } from './day';
import { now } from './now';
import { replace } from './replace';
import { value } from './value';
import { trunc } from './trunc';
import { int } from './int';
import { exact } from './exact';
import { median } from './median';
import { iserror } from './iserror';
import { isna } from './isna';
import { countblank } from './countblank';
import { power } from './power';
import { sqrt } from './sqrt';
import { product } from './product';
import { hour } from './hour';
import { minute } from './minute';
import { second } from './second';
import { iseven } from './iseven';
import { isodd } from './isodd';
import { islogical } from './islogical';
import { xorFn } from './xor';
import { concatenate } from './concatenate';
import { rept } from './rept';
import { time } from './time';
import { datevalue } from './datevalue';
import { days } from './days';
import { typeFn } from './type';
import { nFn } from './n';
import { na } from './na';
import { isnontext } from './isnontext';
import { timevalue } from './timevalue';
import { weeknum } from './weeknum';
import { iferror } from './iferror';
import { ifna } from './ifna';
import { floor } from './floor';
import { code } from './code';
import { charFn } from './char';
import { sign } from './sign';
import { row } from './row';
import { column } from './column';
import { t } from './t';
import { rankAvg } from './rank-avg';
import { gcd } from './gcd';
import { lcm } from './lcm';
import { lookup } from './lookup';
import { quotient } from './quotient';
import { clean } from './clean';
import { stdevP } from './stdev-p';
import { stdevS } from './stdev-s';
import { varS } from './var-s';
import { varP } from './var-p';
import { unicode } from './unicode';
import { unichar } from './unichar';
import { rows } from './rows';
import { columnsFn } from './columns';
import { modeSngl } from './mode-sngl';
import { fact } from './fact';
import { permut } from './permut';
import { combin } from './combin';
import { combina } from './combina';
import { factdouble } from './factdouble';
import { geomean } from './geomean';
import { correl } from './correl';
import { address } from './address';
import { dollar } from './dollar';
import { fixed } from './fixed';
import { numbervalue } from './numbervalue';
import { isformula } from './isformula';
import { formulatext } from './formulatext';
import { percentileInc } from './percentile-inc';
import { quartileInc } from './quartile-inc';
import { indirect } from './indirect';
import { convertFn } from './convert';
import { percentileExc } from './percentile-exc';
import { quartileExc } from './quartile-exc';
import { mround } from './mround';
import { avedev } from './avedev';
import { slope } from './slope';
import { intercept } from './intercept';
import { even } from './even';
import { odd } from './odd';
import { forecast } from './forecast';
import { devsq } from './devsq';
import { base } from './base';
import { decimal } from './decimal';
import { exp } from './exp';
import { ln } from './ln';
import { log } from './log';
import { ipmt } from './ipmt';
import { ppmt } from './ppmt';
import { iserr } from './iserr';
import { sumsq } from './sumsq';
import { isref } from './isref';
import { sln } from './sln';
import { subtotal } from './subtotal';
import { aggregate } from './aggregate';
import { ddb } from './ddb';
import { take } from './take';
import { drop } from './drop';
import { sortby } from './sortby';
import { regextest } from './regextest';
import { regexextract } from './regexextract';
import { regexreplace } from './regexreplace';
import { choosecols } from './choosecols';
import { chooserows } from './chooserows';
import { tocol } from './tocol';
import { torow } from './torow';
import { wraprows } from './wraprows';
import { wrapcols } from './wrapcols';
import { rank } from './rank';
import { mode } from './mode';
import { percentile } from './percentile';
import { stdev } from './stdev';
import { varFn } from './var';
import { averagea } from './averagea';
import { sin } from './sin';
import { cos } from './cos';
import { tan } from './tan';
import { asin } from './asin';
import { acos } from './acos';
import { atan } from './atan';
import { radians } from './radians';
import { degrees } from './degrees';
import { atan2 } from './atan2';
import { pi } from './pi';
import { roman } from './roman';
import { arabic } from './arabic';
import { expand } from './expand';
import { arraytotext } from './arraytotext';
import { valuetotext } from './valuetotext';
import { rand } from './rand';
import { randbetween } from './randbetween';
import { randarray } from './randarray';
import { trueFn } from './true';
import { falseFn } from './false';
import { log10 } from './log10';
import { sinh } from './sinh';
import { cosh } from './cosh';
import { tanh } from './tanh';
import { asinh } from './asinh';
import { acosh } from './acosh';
import { atanh } from './atanh';
import { cot } from './cot';
import { sec } from './sec';
import { csc } from './csc';
import { acot } from './acot';
import { coth } from './coth';
import { acoth } from './acoth';
import { bitand } from './bitand';
import { bitor } from './bitor';
import { bitxor } from './bitxor';
import { dec2bin } from './dec2bin';
import { dec2hex } from './dec2hex';
import { dec2oct } from './dec2oct';
import { bin2dec } from './bin2dec';
import { bin2hex } from './bin2hex';
import { bin2oct } from './bin2oct';
import { hex2dec } from './hex2dec';
import { hex2bin } from './hex2bin';
import { hex2oct } from './hex2oct';
import { oct2dec } from './oct2dec';
import { oct2bin } from './oct2bin';
import { oct2hex } from './oct2hex';
import { ceilingMath } from './ceiling-math';
import { ceilingPrecise } from './ceiling-precise';
import { isoCeiling } from './iso-ceiling';
import { floorMath } from './floor-math';
import { floorPrecise } from './floor-precise';
import { csch } from './csch';
import { sech } from './sech';
import { sumx2my2 } from './sumx2my2';
import { sumx2py2 } from './sumx2py2';
import { sumxmy2 } from './sumxmy2';
import { mdeterm } from './mdeterm';
import { minverse } from './minverse';
import { mmult } from './mmult';
import { rsq } from './rsq';
import { steyx } from './steyx';
import { covarianceP } from './covariance-p';
import { covarianceS } from './covariance-s';
import { pearson } from './pearson';
import { modeMult } from './mode-mult';
import { maxa } from './maxa';
import { mina } from './mina';
import { harmean } from './harmean';
import { frequency } from './frequency';
import { bitlshift } from './bitlshift';
import { bitrshift } from './bitrshift';

/** Keyed by lowercase function name. Add one line per new spec file. */
export const diagrams: Record<string, DiagramSpec> = {
  if: ifFn,
  xlookup,
  vlookup,
  hlookup,
  'index-match': indexMatch,
  sumifs,
  countifs,
  averageifs,
  sumif,
  countif,
  averageif,
  maxifs,
  minifs,
  xmatch,
  sumproduct,
  filter: filterFn,
  unique,
  sort: sortFn,
  textjoin,
  'rank-eq': rankEq,
  large,
  textsplit,
  offset,
  sequence,
  transpose,
  switch: switchFn,
  networkdays,
  choose,
  mid,
  edate,
  groupby,
  workday,
  hstack,
  pmt,
  vstack,
  textbefore,
  datedif,
  textafter,
  eomonth,
  npv,
  ifs,
  substitute,
  fv,
  left,
  date,
  irr,
  right,
  weekday,
  pv,
  nper,
  yearfrac,
  proper,
  concat,
  round,
  rate,
  small,
  len,
  mod,
  trim,
  year,
  text,
  upper,
  ceiling,
  today,
  and: andFn,
  or: orFn,
  not: notFn,
  sum,
  average,
  count,
  max,
  min,
  counta,
  lower,
  find,
  search,
  roundup,
  rounddown,
  abs,
  isnumber,
  istext,
  isblank,
  month,
  day,
  now,
  replace,
  value,
  trunc,
  int,
  exact,
  median,
  iserror,
  isna,
  countblank,
  power,
  sqrt,
  product,
  hour,
  minute,
  second,
  iseven,
  isodd,
  islogical,
  xor: xorFn,
  concatenate,
  rept,
  time,
  datevalue,
  days,
  type: typeFn,
  n: nFn,
  na,
  isnontext,
  timevalue,
  weeknum,
  iferror,
  ifna,
  floor,
  code,
  char: charFn,
  sign,
  row,
  column,
  t,
  'rank-avg': rankAvg,
  gcd,
  lcm,
  lookup,
  quotient,
  clean,
  'stdev-p': stdevP,
  'stdev-s': stdevS,
  'var-s': varS,
  'var-p': varP,
  unicode,
  unichar,
  rows,
  columns: columnsFn,
  'mode-sngl': modeSngl,
  fact,
  permut,
  combin,
  combina,
  factdouble,
  geomean,
  correl,
  address,
  dollar,
  fixed,
  numbervalue,
  isformula,
  formulatext,
  'percentile-inc': percentileInc,
  'quartile-inc': quartileInc,
  indirect,
  convert: convertFn,
  'percentile-exc': percentileExc,
  'quartile-exc': quartileExc,
  mround,
  avedev,
  slope,
  intercept,
  even,
  odd,
  forecast,
  devsq,
  base,
  decimal,
  exp,
  ln,
  log,
  ipmt,
  ppmt,
  iserr,
  sumsq,
  isref,
  sln,
  subtotal,
  aggregate,
  ddb,
  take,
  drop,
  sortby,
  regextest,
  regexextract,
  regexreplace,
  choosecols,
  chooserows,
  tocol,
  torow,
  wraprows,
  wrapcols,
  rank,
  mode,
  percentile,
  stdev,
  var: varFn,
  averagea,
  sin,
  cos,
  tan,
  asin,
  acos,
  atan,
  radians,
  degrees,
  atan2,
  pi,
  roman,
  arabic,
  expand,
  arraytotext,
  valuetotext,
  rand,
  randbetween,
  randarray,
  true: trueFn,
  false: falseFn,
  log10,
  sinh,
  cosh,
  tanh,
  asinh,
  acosh,
  atanh,
  cot,
  sec,
  csc,
  acot,
  coth,
  acoth,
  bitand,
  bitor,
  bitxor,
  dec2bin,
  dec2hex,
  dec2oct,
  bin2dec,
  bin2hex,
  bin2oct,
  hex2dec,
  hex2bin,
  hex2oct,
  oct2dec,
  oct2bin,
  oct2hex,
  'ceiling-math': ceilingMath,
  'ceiling-precise': ceilingPrecise,
  'iso-ceiling': isoCeiling,
  'floor-math': floorMath,
  'floor-precise': floorPrecise,
  csch,
  sech,
  sumx2my2,
  sumx2py2,
  sumxmy2,
  mdeterm,
  minverse,
  mmult,
  rsq,
  steyx,
  'covariance-p': covarianceP,
  'covariance-s': covarianceS,
  pearson,
  'mode-mult': modeMult,
  maxa,
  mina,
  harmean,
  frequency,
  bitlshift,
  bitrshift,
  dsum,
  daverage,
  dcount,
  dmax,
  dmin,
  dget,
  dcounta,
  dproduct,
  dstdev,
  dvar,
  dvarp,
  dstdevp,
  vara,
  varpa,
  stdeva,
  stdevpa,
  'workday-intl': workdayIntl,
  'networkdays-intl': networkdaysIntl,
  skew,
  'skew-p': skewP,
  kurt,
  'percentrank-inc': percentrankInc,
  'percentrank-exc': percentrankExc,
  trimmean,
  'norm-dist': normDist,
  'norm-s-dist': normSDist,
  'norm-inv': normInv,
};
