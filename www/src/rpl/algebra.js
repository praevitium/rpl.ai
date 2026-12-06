/* Algebraic expressions as small frozen ASTs: parsing, formatting and
   numeric evaluation.  Symbolic work (EXPAND, DERIV, SOLVE, ...) goes to
   Giac through cas/giac-convert.mjs. */

import { formatUnitExpr, parseUnitExpr, uexprEqual } from './units.js';
import { bigGcd } from './types.js';

// A number past 2^53 keeps its exact `digits` (`value` is the nearest
// double).  isNum() is false for it, so numeric folding leaves it alone.
// `real` marks an approximate number such as 2.; a value with a fractional
// part is approximate anyway.
export function Num(v, real = false) {
  const value = Number(v);
  if (typeof v === 'bigint' && !Number.isSafeInteger(value)) {
    return Object.freeze({ kind: 'num', value, digits: v.toString() });
  }
  return Object.freeze(real ? { kind: 'num', value, real: true } : { kind: 'num', value });
}

export const isRealNum = n => n.real === true || (n.digits === undefined && !Number.isInteger(n.value));

// A folded approximate result keeps the HP50's 12 significant digits.
const approxNum = (value, real) => Num(Number.isFinite(value) && (real || !Number.isInteger(value)) ? Number(value.toPrecision(12)) : value, real);

// An approximate whole number keeps its point, as the HP50 shows 2.
export function numText(n) {
  if (n.digits !== undefined) return n.digits;
  const s = String(n.value).replace('e+', 'E').replace('e-', 'E-');
  return n.real && /^-?\d+$/.test(s) ? `${s}.` : s;
}
// A unit object inside an algebraic, 5_m or 9.81_(m/s^2), its number kept to 12 digits like a Unit's.
export function UnitNode(value, uexpr) {
  return Object.freeze({ kind: 'unit', value: Number(Number(value).toPrecision(12)), uexpr });
}

// m, or (m/s^2) for a unit with operators in it, so the text after the _ parses back as one unit.
export function unitSuffix(uexpr) {
  const units = formatUnitExpr(uexpr);
  return /[*/]/.test(units) ? `(${units})` : units;
}

export function unitNodeText(n) {
  return `${numText(Num(n.value, true))}_${unitSuffix(n.uexpr)}`;
}

export function Var(name) {
  return Object.freeze({ kind: 'var', name: String(name) });
}
export function Neg(arg) {
  return Object.freeze({ kind: 'neg', arg });
}
export function Bin(op, l, r) {
  return Object.freeze({ kind: 'bin', op, l, r });
}
// A built-in function's name is upper-cased; a user function keeps its case, as F and f are different variables.
export function Fn(name, args) {
  return Object.freeze({
    kind: 'fn',
    name: isKnownFunction(name) ? String(name).toUpperCase() : String(name),
    args: Object.freeze([...args]),
  });
}

export const isNum = n => n && n.kind === 'num' && n.digits === undefined;

const EXACT_POW_MAX = 4096;

function exactInt(n) {
  if (!n || n.kind !== 'num' || n.real) return null;
  if (n.digits !== undefined) return BigInt(n.digits);
  return Number.isSafeInteger(n.value) ? BigInt(n.value) : null;
}

// Folds two integer leaves in BigInt so a result past 2^53 keeps its digits.
function exactIntFold(op, l, r) {
  const x = exactInt(l);
  const y = exactInt(r);
  if (x === null || y === null) return null;
  switch (op) {
    case '+': return Num(x + y);
    case '-': return Num(x - y);
    case '*': return Num(x * y);
    case '^': return y >= 0n && y <= BigInt(EXACT_POW_MAX) ? Num(x ** y) : null;
    default:  return null;
  }
}
// An exact fraction in the tree: an integer, int/int, or the negative of one, as [n, d].
export function exactRational(n) {
  const x = exactInt(n);
  if (x !== null) return [x, 1n];
  if (n?.kind === 'neg') {
    const r = exactRational(n.arg);
    return r && [-r[0], r[1]];
  }
  if (n?.kind !== 'bin' || n.op !== '/') return null;
  const a = exactInt(n.l);
  const b = exactInt(n.r);
  return a !== null && b !== null && b !== 0n ? [a, b] : null;
}

const bigAbs = (x) => (x < 0n ? -x : x);

function rationalNode(n, d) {
  if (d < 0n) { n = -n; d = -d; }
  const g = bigGcd(bigAbs(n), d);
  n /= g; d /= g;
  if (d === 1n) return Num(n);
  const abs = Bin('/', Num(bigAbs(n)), Num(d));
  return n < 0n ? Neg(abs) : abs;
}

// Fraction arithmetic in EXACT mode, so 1/3+1/6 is 1/2 and 2/4 is 1/2, as on the HP.
function exactRationalFold(op, l, r) {
  const a = exactRational(l);
  const b = exactRational(r);
  if (!a || !b) return null;
  switch (op) {
    case '+': return rationalNode(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
    case '-': return rationalNode(a[0] * b[1] - b[0] * a[1], a[1] * b[1]);
    case '*': return rationalNode(a[0] * b[0], a[1] * b[1]);
    case '/': return b[0] === 0n ? null : rationalNode(a[0] * b[1], a[1] * b[0]);
    case '^': {
      if (b[1] !== 1n || bigAbs(b[0]) > BigInt(EXACT_POW_MAX) || (b[0] < 0n && a[0] === 0n)) return null;
      const e = bigAbs(b[0]);
      return b[0] < 0n ? rationalNode(a[1] ** e, a[0] ** e) : rationalNode(a[0] ** e, a[1] ** e);
    }
    default: return null;
  }
}

export const isVar = n => n && n.kind === 'var';
export const isNeg = n => n && n.kind === 'neg';
export const isBin = n => n && n.kind === 'bin';
export const isFn  = n => n && n.kind === 'fn';

export function astEqual(a, b) {
  if (a === b) return true;
  if (!a || !b || a.kind !== b.kind) return false;
  if (a.kind === 'num') return a.value === b.value && a.digits === b.digits && !a.real === !b.real;
  if (a.kind === 'var') return a.name === b.name;
  if (a.kind === 'unit') return a.value === b.value && uexprEqual(a.uexpr, b.uexpr);
  if (a.kind === 'neg') return astEqual(a.arg, b.arg);
  if (a.kind === 'bin') {
    return a.op === b.op && astEqual(a.l, b.l) && astEqual(a.r, b.r);
  }
  if (a.kind === 'fn') {
    if (a.name !== b.name) return false;
    if (a.args.length !== b.args.length) return false;
    for (let i = 0; i < a.args.length; i++) {
      if (!astEqual(a.args[i], b.args[i])) return false;
    }
    return true;
  }
  return false;
}

const bothIntegers = (a, b) => Number.isInteger(a) && Number.isInteger(b);

function gcd(a, b) {
  let x = Math.abs(a), y = Math.abs(b);
  while (y !== 0) { [x, y] = [y, x % y]; }
  return x;
}

function factorial(n) {
  if (!Number.isInteger(n) || n < 0 || n > 170) return null;
  let acc = 1;
  for (let i = 2; i <= n; i++) acc *= i;
  return acc;
}

// The names the parser reads as NAME(args).  `eval` folds numeric
// arguments and returns null to leave the call symbolic; a spec without
// `arity` takes a variable number of arguments.
export const KNOWN_FUNCTIONS = Object.freeze({
  AND:  { arity: 2, eval: (a, b) => (Number(a) !== 0 && Number(b) !== 0 ? 1 : 0) },
  OR:   { arity: 2, eval: (a, b) => (Number(a) !== 0 || Number(b) !== 0 ? 1 : 0) },
  XOR:  { arity: 2, eval: (a, b) => ((Number(a) !== 0) !== (Number(b) !== 0) ? 1 : 0) },
  NOT:  { arity: 1, eval: a => (Number(a) === 0 ? 1 : 0) },
  LN:   { arity: 1, eval: x => x > 0 ? Math.log(x) : null },
  LOG:  { arity: 1, eval: x => x > 0 ? Math.log10(x) : null },
  EXP:  { arity: 1, eval: x => Math.exp(x) },
  ALOG: { arity: 1, eval: x => Math.pow(10, x) },
  SQRT: { arity: 1, eval: x => x >= 0 ? Math.sqrt(x) : null },
  ABS:  { arity: 1, eval: x => Math.abs(x) },
  // Angle-mode dependent, so callers evaluate these themselves.
  SIN:  { arity: 1 },
  COS:  { arity: 1 },
  TAN:  { arity: 1 },
  ASIN: { arity: 1 },
  ACOS: { arity: 1 },
  ATAN: { arity: 1 },
  SINH:  { arity: 1, eval: Math.sinh },
  COSH:  { arity: 1, eval: Math.cosh },
  TANH:  { arity: 1, eval: Math.tanh },
  ASINH: { arity: 1, eval: Math.asinh },
  ACOSH: { arity: 1, eval: x => x >= 1 ? Math.acosh(x) : null },
  ATANH: { arity: 1, eval: x => (x > -1 && x < 1) ? Math.atanh(x) : null },
  FACT: { arity: 1, eval: factorial },
  XROOT: { arity: 2, eval: (y, x) => {
    if (!Number.isFinite(y) || !Number.isFinite(x) || x === 0) return null;
    if (y >= 0) return Math.pow(y, 1 / x);
    // An odd root of a negative number is real, as XROOT on the stack gives.
    return Number.isInteger(x) && x % 2 !== 0 ? -Math.pow(-y, 1 / x) : null;
  } },
  SUM:   { arity: 1 },
  // Evaluated lazily by evalAst: only the branch the test picks is worked out.
  IFTE:  { arity: 3 },
  INTEG: { },
  DERIV: { arity: 2 },
  'Σ':   { arity: 4 },
  HEAVISIDE: { arity: 1, eval: x => x >= 0 ? 1 : 0 },
  DIRAC:     { arity: 1, eval: x => x === 0 ? null : 0 },
  FLOOR: { arity: 1, eval: x => Number.isFinite(x) ? Math.floor(x) : null },
  CEIL:  { arity: 1, eval: x => Number.isFinite(x) ? Math.ceil(x)  : null },
  IP:    { arity: 1, eval: x => Number.isFinite(x) ? Math.trunc(x) : null },
  FP:    { arity: 1, eval: x => Number.isFinite(x) ? x - Math.trunc(x) : null },
  SIGN:  { arity: 1, eval: x => Number.isFinite(x) ? Math.sign(x) : null },
  ARG:   { arity: 1 },   // angle-mode dependent
  MOD:   { arity: 2, eval: (a, b) => {
    if (!Number.isFinite(a) || !Number.isFinite(b) || b === 0) return null;
    return a - b * Math.floor(a / b);
  } },
  // The percent functions are worked out by evalAst, which keeps exact numbers exact.
  '%':   { arity: 2 },
  '%T':  { arity: 2 },
  '%CH': { arity: 2 },
  MIN:   { arity: 2, eval: (a, b) => {
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    return a <= b ? a : b;
  } },
  MAX:   { arity: 2, eval: (a, b) => {
    if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
    return a >= b ? a : b;
  } },
  GCD: { arity: 2, eval: (a, b) => bothIntegers(a, b) ? gcd(a, b) : null },
  LCM: { arity: 2, eval: (a, b) => {
    if (!bothIntegers(a, b)) return null;
    if (a === 0 || b === 0) return 0;
    return Math.abs(a / gcd(a, b) * b);
  } },
  COMB:  { arity: 2, eval: (n, m) => {
    if (!bothIntegers(n, m)) return null;
    if (n < 0 || m < 0 || m > n) return null;
    let num = 1, den = 1;
    for (let i = 1; i <= m; i++) { num *= (n - m + i); den *= i; }
    return num / den;
  } },
  PERM:  { arity: 2, eval: (n, m) => {
    if (!bothIntegers(n, m)) return null;
    if (n < 0 || m < 0 || m > n) return null;
    let out = 1;
    for (let i = 0; i < m; i++) out *= (n - i);
    return out;
  } },
  IQUOT: { arity: 2, eval: (a, b) => {
    if (!bothIntegers(a, b) || b === 0) return null;
    return Math.trunc(a / b);
  } },
  IREMAINDER: { arity: 2, eval: (a, b) => {
    if (!bothIntegers(a, b) || b === 0) return null;
    return a - Math.trunc(a / b) * b;
  } },
  GAMMA: { arity: 1, eval: x => factorial(x - 1) },
  LNGAMMA: { arity: 1 },
  UTPC: { arity: 2 },
  // Keyed in uppercase because lookups uppercase the name; HP spells it Beta.
  BETA: { arity: 2 },
  ERF:  { arity: 1 },
  ERFC: { arity: 1 },
  UTPF: { arity: 3 },
  UTPT: { arity: 2 },
  CONJ: { arity: 1, eval: x => Number.isFinite(x) ? x : null },
  RE:   { arity: 1, eval: x => Number.isFinite(x) ? x : null },
  IM:   { arity: 1, eval: x => Number.isFinite(x) ? 0 : null },
  LNP1: { arity: 1, eval: x => Number.isFinite(x) && x > -1 ? Math.log1p(x) : null },
  EXPM: { arity: 1, eval: x => Number.isFinite(x) ? Math.expm1(x) : null },
  XPON: { arity: 1, eval: x => {
    if (!Number.isFinite(x)) return null;
    if (x === 0) return 0;
    return Math.floor(Math.log10(Math.abs(x)));
  } },
  MANT: { arity: 1, eval: x => {
    if (!Number.isFinite(x)) return null;
    if (x === 0) return 0;
    const e = Math.floor(Math.log10(Math.abs(x)));
    return x / Math.pow(10, e);
  } },
  TRUNC: { arity: 2 },
  RND:   { arity: 2 },
  TRNC:  { arity: 2 },
  ZETA:    { arity: 1 },
  LAMBERT: { arity: 1 },
  PSI:     { },
  EI:      { arity: 1 },
  SI:      { arity: 1 },
  CI:      { arity: 1 },
});

export function isKnownFunction(name) {
  return Object.prototype.hasOwnProperty.call(KNOWN_FUNCTIONS, String(name).toUpperCase());
}

// Throws on malformed input, and parser.js then keeps the text as a quoted
// Name.  A comparison or logic test is read anywhere, as in IFTE(X>0,X,-X)
// and (X>0 OR Y>0) AND Z; an equation only at the top level and as a
// function argument, so (X=Y)+1 is still refused.  A matrix, vector or list is read among a call's arguments; with operands it is read
// anywhere a number is, [1,2,3]*2, though never alone, since a quoted array is a name.
export function parseAlgebra(src, { arrays = true, operands = false } = {}) {
  const s = String(src);
  let i = 0;
  const n = s.length;

  function skip() { while (i < n && /\s/.test(s[i])) i++; }

  // The text of the array or list from the opening bracket at i to its match, past any strings; -1 when it never closes.
  function matchingBracket() {
    const closers = [];
    for (let k = i; k < n; k++) {
      const c = s[k];
      if (c === '"') { k = s.indexOf('"', k + 1); if (k < 0) return -1; continue; }
      if (c === '[' || c === '{') closers.push(c === '[' ? ']' : '}');
      else if (c === ']' || c === '}') {
        if (closers.pop() !== c) return -1;
        if (!closers.length) return k;
      }
    }
    return -1;
  }
  let callDepth = 0;

  function expect(ch) {
    skip();
    if (s[i] === ch) { i++; return; }
    // A `)` missing at the very end is forgiven, as parser.js closes
    // unterminated lists and programs.
    if (ch === ')' && i >= n) return;
    throw new Error(`Expected '${ch}' at pos ${i}`);
  }

  // The units after 5_: one unit with its power, 5_m^2, or any unit expression in parentheses, 5_(m/s).
  function readUnit() {
    if (s[i] === '(') {
      const close = s.indexOf(')', i);
      if (close < 0) throw new Error(`Unclosed unit at pos ${i}`);
      const text = s.slice(i + 1, close);
      i = close + 1;
      return text;
    }
    const m = s.slice(i).match(/^[A-Za-zΩμ°Å][A-Za-z0-9Ωμ°Å]*(?:\^[-+]?(?:\d+\.?\d*|\.\d+))?/);
    if (!m) throw new Error(`Missing unit after the underscore at pos ${i}`);
    i += m[0].length;
    return m[0];
  }

  // The AUR's where, expr|(name=value,...), binds loosest of all; it is kept as |(expr,name=value,...).
  function parseWhere() {
    let body = parseOr();
    for (;;) {
      skip();
      if (s[i] !== '|') return body;
      i++;
      expect('(');
      const bindings = [];
      for (;;) {
        skip();
        const m = s.slice(i).match(/^[A-Za-zΑ-Ωα-ω][A-Za-zΑ-Ωα-ω0-9]*/);
        if (!m) throw new Error(`Missing name after | at pos ${i}`);
        i += m[0].length;
        expect('=');
        bindings.push(Bin('=', Var(m[0]), parseOr()));
        skip();
        if (s[i] !== ',') break;
        i++;
      }
      expect(')');
      body = Fn('|', [body, ...bindings]);
    }
  }

  // AUR precedence: comparisons bind tighter than AND and NOT, which bind tighter than OR and XOR.
  function parseOr() {
    let left = parseAnd();
    for (;;) {
      skip();
      const word = s.slice(i).match(/^(OR|XOR)\b/i);
      if (!word) return left;
      i += word[0].length;
      left = Fn(word[1].toUpperCase(), [left, parseAnd()]);
    }
  }

  function parseAnd() {
    let left = parseNot();
    for (;;) {
      skip();
      if (!/^AND\b/i.test(s.slice(i))) return left;
      i += 3;
      left = Fn('AND', [left, parseNot()]);
    }
  }

  function parseNot() {
    skip();
    if (!/^NOT\b/i.test(s.slice(i))) return parseEq();
    i += 3;
    return Fn('NOT', [parseNot()]);
  }

  function parseEq() {
    const left = parseE();
    skip();
    if (s[i] === '<' && s[i + 1] === '=') { i += 2; return Bin('≤', left, parseE()); }
    if (s[i] === '>' && s[i + 1] === '=') { i += 2; return Bin('≥', left, parseE()); }
    if (s[i] === '=' && s[i + 1] === '=') { i += 2; return Bin('==', left, parseE()); }
    if ('=≠<>≤≥'.includes(s[i])) {
      const op = s[i]; i++;
      return Bin(op, left, parseE());
    }
    return left;
  }

  function parseE() {
    let left = parseT();
    while (true) {
      skip();
      const op = s[i];
      if (op !== '+' && op !== '-') break;
      i++;
      const right = parseT();
      left = Bin(op, left, right);
    }
    return left;
  }

  function parseT() {
    let left = parseF();
    while (true) {
      skip();
      const op = s[i];
      if (op !== '*' && op !== '/') break;
      i++;
      const right = parseF();
      left = Bin(op, left, right);
    }
    return left;
  }

  function parseF() {
    skip();
    if (s[i] === '-') { i++; return Neg(parseF()); }
    if (s[i] === '+') { i++; return parseF(); }
    return parsePow();
  }

  function parsePow() {
    let left = parseP();
    skip();
    // The HP's postfix factorial binds tighter than ^, so 2^3! is 2^6.
    while (s[i] === '!') {
      i++;
      left = Fn('FACT', [left]);
      skip();
    }
    if (s[i] === '^') {
      i++;
      const right = parseF();              // right-assoc: X^Y^Z = X^(Y^Z)
      return Bin('^', left, right);
    }
    return left;
  }

  function parseP() {
    skip();
    if (i >= n) throw new Error('Unexpected end of expression');
    const c = s[i];

    if (/[0-9.]/.test(c)) {
      const m = s.slice(i).match(/^\d+\.?\d*(?:[eE][-+]?\d+)?|^\.\d+(?:[eE][-+]?\d+)?/);
      if (!m) throw new Error(`Bad number at pos ${i}`);
      i += m[0].length;
      if (s[i] === '_') {
        i++;
        return UnitNode(parseFloat(m[0]), parseUnitExpr(readUnit()));
      }
      const whole = /^\d+$/.test(m[0]);
      return Num(whole ? BigInt(m[0]) : parseFloat(m[0]), !whole);
    }

    if (c === '(') {
      i++;
      const e = parseWhere();
      expect(')');
      if (e.kind === 'bin' && e.op === '=') throw new Error(`An equation cannot be an operand at pos ${i}`);
      return e;
    }

    if (c === '∞' || c === '?') {
      i++;
      return Var(c);
    }

    // An array or list among a call's arguments, DET([[1,2],[3,4]]), is held as a name that is its own text; the command that
    // is called reads it.
    if ((c === '[' || c === '{') && arrays && (callDepth > 0 || operands)) {
      const close = matchingBracket();
      if (close < 0) throw new Error(`Unclosed ${c} at pos ${i}`);
      const text = s.slice(i, close + 1);
      i = close + 1;
      return Var(text);
    }

    if (c === '√') {
      i++;
      return Fn('SQRT', [parseP()]);
    }

    // The AUR's derivative, ∂X(expr), is DERIV(expr,X) inside.
    if (c === '∂') {
      i++;
      const m = s.slice(i).match(/^[A-Za-zΑ-Ωα-ω][A-Za-zΑ-Ωα-ω0-9]*/);
      if (!m) throw new Error(`Missing variable after ∂ at pos ${i}`);
      i += m[0].length;
      expect('(');
      const body = parseOr();
      expect(')');
      return Fn('DERIV', [body, Var(m[0])]);
    }

    // The AUR's definite integral, ∫(lower,upper,integrand,name), is INTEG(integrand,name,lower,upper) inside.
    if (c === '∫') {
      i++;
      expect('(');
      const args = [parseOr()];
      for (let k = 1; k < 4; k++) { expect(','); args.push(parseOr()); }
      expect(')');
      return Fn('INTEG', [args[2], args[3], args[0], args[1]]);
    }

    // NAME(args) is a call, as on the HP 50g: a built-in function, or a user
    // function such as one DEFINE makes.
    // A name may hold % after its first letter, as the TVM solver's I%YR does, and start with &, the wildcard
    // ↓MATCH and ↑MATCH patterns use, or ←, a compiled local's mark. A call may have an arrow in it: D→R(X).
    // The percent functions %(x,y), %T(x,y) and %CH(x,y) are calls too, though their names start with a symbol.
    const m = s.slice(i).match(/^%(?:CH|T)?(?=\s*\()/i)
      ?? s.slice(i).match(/^[&←]?[A-Za-zΑ-Ωα-ω][A-Za-zΑ-Ωα-ω0-9%]*(?:→[A-Za-zΑ-Ωα-ω][A-Za-zΑ-Ωα-ω0-9%]*(?=\s*\())?/);
    if (m) {
      i += m[0].length;
      const ident = m[0];
      skip();
      if (s[i] === '(') {
        i++;
        const args = [];
        callDepth++;
        args.push(parseWhere());
        skip();
        while (s[i] === ',') {
          i++;
          args.push(parseWhere());
          skip();
        }
        callDepth--;
        expect(')');
        // The HP writes a sum Σ(index=initial,final,summand); it is kept as Σ(summand,index,initial,final).
        if (ident === 'Σ' && args.length === 3 && args[0].kind === 'bin' && args[0].op === '=' && isVar(args[0].l)) {
          args.splice(0, 3, args[2], args[0].l, args[0].r, args[1]);
        }
        if (ident.toUpperCase() === 'RATIO') {
          if (args.length !== 2) throw new Error(`RATIO expects 2 argument(s), got ${args.length}`);
          return Bin('/', args[0], args[1]);
        }
        const spec = KNOWN_FUNCTIONS[ident.toUpperCase()];
        if (spec && spec.arity !== undefined && args.length !== spec.arity) {
          throw new Error(
            `${ident.toUpperCase()} expects ${spec.arity} argument(s), got ${args.length}`);
        }
        return Fn(ident, args);
      }
      return Var(ident);
    }

    throw new Error(`Unexpected character '${c}' at pos ${i}`);
  }

  const ast = parseWhere();
  skip();
  if (i !== n) throw new Error(`Trailing input at pos ${i}: '${s.slice(i)}'`);
  if (operands && ast.kind === 'var' && isArrayLiteral(ast.name)) throw new Error('An array on its own is no formula');
  return ast;
}

// What the percent functions come to: %(x,y) is xy/100, %T(x,y) is 100y/x and %CH(x,y) is 100(y-x)/x.
const PERCENT_FORMULAS = Object.freeze({
  '%':   (x, y) => Bin('/', Bin('*', x, y), Num(100n)),
  '%T':  (x, y) => Bin('/', Bin('*', Num(100n), y), x),
  '%CH': (x, y) => Bin('/', Bin('*', Num(100n), Bin('-', y, x)), x),
});

// The percent calls of an algebraic written out as arithmetic, for the CAS, which has no such functions.
export function expandPercent(ast) {
  if (!ast) return ast;
  if (ast.kind === 'neg') return Neg(expandPercent(ast.arg));
  if (ast.kind === 'bin') return Bin(ast.op, expandPercent(ast.l), expandPercent(ast.r));
  if (ast.kind !== 'fn') return ast;
  const args = ast.args.map(expandPercent);
  const formula = PERCENT_FORMULAS[ast.name];
  return formula && args.length === 2 ? formula(...args) : Fn(ast.name, args);
}

// A comparison of two numbers is a truth value, 1. or 0., as the comparison commands give; = stays an equation.
const COMPARISONS = Object.freeze({
  '<': (a, b) => a < b, '>': (a, b) => a > b, '≤': (a, b) => a <= b, '≥': (a, b) => a >= b,
  '≠': (a, b) => a !== b, '==': (a, b) => a === b,
});

function foldNums(op, l, r) {
  if (!isNum(l) || !isNum(r)) return null;
  if (COMPARISONS[op]) return Num(COMPARISONS[op](l.value, r.value) ? 1 : 0, true);
  const real = isRealNum(l) || isRealNum(r);
  let value;
  switch (op) {
    case '+': value = l.value + r.value; break;
    case '-': value = l.value - r.value; break;
    case '*': value = l.value * r.value; break;
    case '/': value = r.value === 0 ? NaN : l.value / r.value; break;
    case '^': value = Math.pow(l.value, r.value); break;
    default:  return null;
  }
  return Number.isNaN(value) ? null : approxNum(value, real);
}

// lookup(name) returns a number or a Num node, and fnEval(name, args, real) a
// number or Num node, or null to leave that part symbolic.  binGate(op, args, folded), when
// given, returns the number a fold of exact numbers should produce, or null to
// keep the operation (EXACT mode keeps 1/3).  A fold with an approximate
// operand always happens and is approximate, as on the HP50.
export function evalAst(ast, lookup, fnEval = defaultFnEval, binGate = null) {
  if (!ast) return ast;
  if (ast.kind === 'num') return ast;
  if (ast.kind === 'var') {
    const b = lookup(ast.name);
    if (b?.kind) return b;
    if (!Number.isFinite(b)) return ast;
    return Num(b);
  }
  if (ast.kind === 'neg') {
    const a = evalAst(ast.arg, lookup, fnEval, binGate);
    if (isNum(a)) return Num(-a.value, a.real);
    return Neg(a);
  }
  if (ast.kind === 'bin') {
    const l = evalAst(ast.l, lookup, fnEval, binGate);
    const r = evalAst(ast.r, lookup, fnEval, binGate);
    const exact = exactIntFold(ast.op, l, r) ?? (binGate ? exactRationalFold(ast.op, l, r) : null);
    if (exact) return exact;
    const folded = foldNums(ast.op, l, r);
    if (!folded) return Bin(ast.op, l, r);
    if (!binGate || COMPARISONS[ast.op] || isRealNum(l) || isRealNum(r)) return folded;
    const gated = binGate(ast.op, [l.value, r.value], folded.value);
    return Number.isFinite(gated) ? approxNum(gated, false) : Bin(ast.op, l, r);
  }
  if (ast.kind === 'fn') {
    if (isWhere(ast)) return evalAst(expandWhere(ast), lookup, fnEval, binGate);
    if (ast.name === 'IFTE' && ast.args.length === 3) return evalIfte(ast.args, lookup, fnEval, binGate);
    const sum = ast.name === 'Σ' ? evalSum(ast.args, lookup, fnEval, binGate) : null;
    if (sum) return sum;
    const calculus = (ast.name === 'DERIV' && ast.args.length === 2) || (ast.name === 'INTEG' && (ast.args.length === 2 || ast.args.length === 4));
    if (calculus && isVar(ast.args[1])) {
      // The variable of a derivative or integral is bound, so a value stored in it stays out of the body.
      const shadow = (name) => (name === ast.args[1].name ? undefined : lookup(name));
      const args = [evalAst(ast.args[0], shadow, fnEval, binGate), ast.args[1], ...ast.args.slice(2).map(a => evalAst(a, lookup, fnEval, binGate))];
      const integral = args.length === 4 && !binGate ? evalInteg(args, lookup, fnEval) : null;
      return integral ?? Fn(ast.name, args);
    }
    const evaldArgs = ast.args.map(a => evalAst(a, lookup, fnEval, binGate));
    const percent = PERCENT_FORMULAS[ast.name];
    if (percent && evaldArgs.length === 2 && evaldArgs.every(isNum) && !(ast.name !== '%' && Number(evaldArgs[0].value) === 0)) {
      return evalAst(percent(...evaldArgs), lookup, fnEval, binGate);
    }
    if (evaldArgs.every(isNum)) {
      const real = evaldArgs.some(isRealNum) || ast.name in LOGIC_ARITY;
      const result = fnEval(ast.name, evaldArgs.map(a => a.value), real);
      if (result?.kind) return result;
      if (Number.isFinite(result)) return approxNum(result, real);
    }
    return Fn(ast.name, evaldArgs);
  }
  return ast;
}

// A test that folds to a number picks one branch, which is all that is worked
// out, so a recursive user function stops at its base case.
function evalIfte([test, then, otherwise], lookup, fnEval, binGate) {
  const t = evalAst(test, lookup, fnEval, binGate);
  if (isNum(t)) return evalAst(t.value !== 0 ? then : otherwise, lookup, fnEval, binGate);
  return Fn('IFTE', [t, then, otherwise]);
}

const SUM_TERMS_MAX = 100000;

// →NUM works a definite integral out by adaptive Simpson's rule; EVAL in EXACT mode leaves it to the CAS.
const INTEG_EVALS_MAX = 200000;

function evalInteg([body, index, from, to], lookup, fnEval) {
  if (!isVar(index)) return null;
  const lo = evalAst(from, lookup, fnEval, null);
  const hi = evalAst(to, lookup, fnEval, null);
  if (!isNum(lo) || !isNum(hi)) return null;
  let evals = 0;
  const f = (x) => {
    evals++;
    const y = evalAst(body, (name) => (name === index.name ? x : lookup(name)), fnEval, null);
    return y?.kind === 'num' ? Number(y.value) : NaN;
  };
  const simpson = (a, b, fa, fm, fb) => (b - a) / 6 * (fa + 4 * fm + fb);
  const refine = (a, b, fa, fm, fb, whole, tol, depth) => {
    const m = (a + b) / 2;
    const flm = f((a + m) / 2), frm = f((m + b) / 2);
    const left = simpson(a, m, fa, flm, fm), right = simpson(m, b, fm, frm, fb);
    const delta = left + right - whole;
    if (depth > 40 || evals > INTEG_EVALS_MAX || Math.abs(delta) <= 15 * tol) return left + right + delta / 15;
    return refine(a, m, fa, flm, fm, left, tol / 2, depth + 1) + refine(m, b, fm, frm, fb, right, tol / 2, depth + 1);
  };
  const a = Number(lo.value), b = Number(hi.value);
  const fa = f(a), fm = f((a + b) / 2), fb = f(b);
  const whole = simpson(a, b, fa, fm, fb);
  const result = refine(a, b, fa, fm, fb, whole, 1e-13 * Math.max(1, Math.abs(whole)), 0);
  return Number.isFinite(result) ? approxNum(result, true) : null;
}

function evalSum([body, index, from, to], lookup, fnEval, binGate) {
  if (!isVar(index)) return null;
  const lo = exactInt(evalAst(from, lookup, fnEval, binGate));
  const hi = exactInt(evalAst(to, lookup, fnEval, binGate));
  if (lo === null || hi === null || hi - lo >= BigInt(SUM_TERMS_MAX)) return null;
  let total = Num(0n);
  for (let k = lo; k <= hi; k++) {
    const term = evalAst(body, (name) => (name === index.name ? Number(k) : lookup(name)), fnEval, binGate);
    if (term?.kind !== 'num') return null;
    total = exactIntFold('+', total, term) ?? approxNum(total.value + term.value, isRealNum(total) || isRealNum(term));
  }
  return total;
}

export function defaultFnEval(name, args) {
  const spec = KNOWN_FUNCTIONS[String(name).toUpperCase()];
  if (!spec || typeof spec.eval !== 'function') return null;
  if (args.length !== (spec.arity || 1)) return null;
  return spec.eval(...args);
}

const isWhere = (ast) => ast.kind === 'fn' && ast.name === '|' && ast.args.length > 1;

// expr|(X=2,Y=3) is expr with 2 for X and 3 for Y, nothing simplified, as the HP's | puts them in.
export function expandWhere(ast) {
  if (!ast || typeof ast !== 'object') return ast;
  switch (ast.kind) {
    case 'neg': return Neg(expandWhere(ast.arg));
    case 'bin': return Bin(ast.op, expandWhere(ast.l), expandWhere(ast.r));
    case 'fn': {
      const args = ast.args.map(expandWhere);
      if (!isWhere(ast)) return Fn(ast.name, args);
      const [body, ...bindings] = args;
      const values = new Map(bindings.map((b) => [b.l.name, b.r]));
      return substituteVars(body, values);
    }
    default: return ast;
  }
}

function substituteVars(ast, values) {
  switch (ast.kind) {
    case 'var': return values.get(ast.name) ?? ast;
    case 'neg': return Neg(substituteVars(ast.arg, values));
    case 'bin': return Bin(ast.op, substituteVars(ast.l, values), substituteVars(ast.r, values));
    case 'fn': return Fn(ast.name, ast.args.map((a) => substituteVars(a, values)));
    default: return ast;
  }
}

export const isArrayLiteral = (name) => name[0] === '[' || name[0] === '{';

export function freeVars(ast, out = new Set()) {
  if (!ast) return out;
  if (isWhere(ast)) return freeVars(expandWhere(ast), out);
  if (ast.kind === 'var') { if (!isArrayLiteral(ast.name)) out.add(ast.name); }
  else if (ast.kind === 'neg') freeVars(ast.arg, out);
  else if (ast.kind === 'bin') { freeVars(ast.l, out); freeVars(ast.r, out); }
  else if (ast.kind === 'fn')  for (const a of ast.args) freeVars(a, out);
  return out;
}

export function hasUnits(ast) {
  if (ast.kind === 'unit') return true;
  if (ast.kind === 'neg') return hasUnits(ast.arg);
  if (ast.kind === 'bin') return hasUnits(ast.l) || hasUnits(ast.r);
  return ast.kind === 'fn' && ast.args.some(hasUnits);
}

// The objects an algebraic holds, as SIZE counts them: X+1 is X 1 +, so 3.
export function astSize(ast) {
  if (ast.kind === 'neg') return 1 + astSize(ast.arg);
  if (ast.kind === 'bin') return 1 + astSize(ast.l) + astSize(ast.r);
  if (ast.kind === 'fn') return 1 + ast.args.reduce((n, a) => n + astSize(a), 0);
  return 1;
}

export function formatAlgebra(ast) {
  return fmt(ast, WHERE_PREC, true);
}

const WHERE_PREC = -3;

// Below every arithmetic and comparison level: X>1 AND X<2 needs no brackets.
export const LOGIC_PREC = Object.freeze({ OR: -2, XOR: -2, AND: -1, NOT: -1 });
export const LOGIC_ARITY = Object.freeze({ AND: 2, OR: 2, XOR: 2, NOT: 1 });

export const PREC = Object.freeze({
  '=': 0, '==': 0, '≠': 0, '<': 0, '>': 0, '≤': 0, '≥': 0,
  '+': 1, '-': 1, '*': 2, '/': 2, '^': 3,
});

// `lead` is true where a minus may start the text with no brackets: the whole expression, an argument, the inside of brackets.
function fmt(ast, parentPrec, lead = false) {
  if (!ast) return '';
  if (ast.kind === 'num') {
    const s = numText(ast);
    // Only a power's base needs it: -3^X would read back as -(3^X).
    return parentPrec > 3 && s.startsWith('-') ? `(${s})` : s;
  }
  if (ast.kind === 'var') return ast.name;
  if (ast.kind === 'unit') {
    // A power's base needs it, so (5._m)^2 doesn't read back as 5 square metres.
    const s = unitNodeText(ast);
    return parentPrec > 3 ? `(${s})` : s;
  }
  if (ast.kind === 'neg') {
    const inner = fmt(ast.arg, 3);
    const s = `-${inner}`;
    return parentPrec >= 2 && !(lead && parentPrec === 2) ? `(${s})` : s;
  }
  if (ast.kind === 'fn') {
    if (isWhere(ast)) {
      const [body, ...bindings] = ast.args;
      const text = `${fmt(body, WHERE_PREC, true)}|(${bindings.map((b) => `${fmt(b.l, 0)}=${fmt(b.r, LOGIC_PREC.OR, true)}`).join(',')})`;
      return parentPrec > WHERE_PREC ? `(${text})` : text;
    }
    const logic = LOGIC_PREC[ast.name];
    if (logic !== undefined && ast.args.length === LOGIC_ARITY[ast.name]) {
      const text = ast.name === 'NOT' ? `NOT ${fmt(ast.args[0], 0)}` : `${fmt(ast.args[0], logic, lead || logic < parentPrec)} ${ast.name} ${fmt(ast.args[1], logic + 1)}`;
      return logic < parentPrec ? `(${text})` : text;
    }
    if (ast.name === 'INTEG' && ast.args.length === 4) return `∫(${[2, 3, 0, 1].map((k) => fmt(ast.args[k], LOGIC_PREC.OR, true)).join(',')})`;
    if (ast.name === 'DERIV' && ast.args.length === 2 && ast.args[1].kind === 'var') return `∂${ast.args[1].name}(${fmt(ast.args[0], LOGIC_PREC.OR, true)})`;
    if (ast.name === 'Σ' && ast.args.length === 4 && ast.args[1].kind === 'var') {
      const [body, index, from, to] = ast.args.map((a) => fmt(a, LOGIC_PREC.OR, true));
      return `Σ(${index}=${from},${to},${body})`;
    }
    const inside = ast.args.map(a => fmt(a, WHERE_PREC, true)).join(',');
    return `${ast.name}(${inside})`;
  }
  if (ast.kind === 'bin') return fmtChain(ast, parentPrec, lead);
  return '?';
}

// A sum built by a loop nests to the left thousands deep, so the left operands are walked in a loop, not by recursion.
function fmtChain(top, parentPrec, lead) {
  const spine = [];
  let node = top, outer = parentPrec, leading = lead;
  while (node?.kind === 'bin') {
    const p = PREC[node.op];
    spine.push({ node, p, outer });
    leading = leading || p < outer;
    outer = node.op === '^' ? p + 1 : p;
    node = node.l;
  }
  let text = fmt(node, outer, leading);
  for (let i = spine.length - 1; i >= 0; i--) {
    const { node: n, p, outer: parent } = spine[i];
    // Comparisons other than = print tight, as the HP 50g shows 'X>Y'.
    const sep = (n.op === '+' || n.op === '-' || n.op === '=') ? ` ${n.op} ` : n.op;
    const s = `${text}${sep}${fmt(n.r, n.op === '^' ? p : p + 1)}`;
    text = p < parent ? `(${s})` : s;
  }
  return text;
}
