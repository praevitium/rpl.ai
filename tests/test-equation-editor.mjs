import { readFileSync } from 'node:fs';
import { assert, assertThrows } from './helpers.mjs';
import {
  emptyEquation, equationFromValue, fromAst, toAst, targetAst, EQW_INSERTS,
  pressEquationKey, keypadFace, physicalFace, isEquationFace,
  completeWord, holePath, replaceWhole, wrapTarget, collapseSelection, isBlankEquation,
  equationInsights, variablesOf, primaryVariable, renameVariable,
  equationToSymbolic, valueToEquationDraft, valueFromEquation,
  EQW_CMDS, EQW_APP_FACES, EQW_UNAVAILABLE_FACES, applyOpsToAst,
  cutTarget, pasteText, replaceTarget, EquationEditor, readsAsFormula,
} from '../www/src/ui/equation-editor.js';
import { Symbolic, Name, Integer, Matrix, isSymbolic, isInteger } from '../www/src/rpl/types.js';
import { parseAlgebra, formatAlgebra, astEqual } from '../www/src/rpl/algebra.js';
import { eqwToSvg } from '../www/src/rpl/pretty.js';
import { SOFT_KEYS, NAV_KEYS, ARROW_KEYS, MAIN_KEYS } from '../www/src/ui/keyboard.js';
import { lookup } from '../www/src/rpl/ops.js';
import { giac } from '../www/src/rpl/cas/giac-engine.mjs';
import { buildGiacCmd } from '../www/src/rpl/cas/giac-convert.mjs';
import { setApproxMode, getApproxMode } from '../www/src/rpl/state.js';
import { format } from '../www/src/rpl/formatter.js';

function press(state, ...faces) {
  return faces.reduce((next, face) => pressEquationKey(next, face), state);
}

function textOf(state) {
  return formatAlgebra(toAst(state.root));
}

function same(state, source, label) {
  const got = toAst(state.root);
  const want = parseAlgebra(source);
  assert(astEqual(got, want), `${label} (got ${formatAlgebra(got)})`);
}

{
  const state = press(emptyEquation(), '5', '÷', '5', '+', '2');
  same(state, '5/(5+2)', 'EQW ÷ after a leaf makes it the numerator and moves the cursor to the denominator (5÷5+2 → 5/(5+2))');
  assert(state.target.mode === 'insert', 'EQW ÷ denominator cursor stays in the denominator');
  assert(state.target.path[1] === 1, 'EQW ÷ cursor slot is the denominator');
}

{
  const state = press(emptyEquation(), '÷');
  assert(state.root[0].t === 'frac', 'EQW ÷ on an empty box opens ■/■ with the cursor in the numerator');
  assert(state.root[0].slots[0][0].t === 'hole' && state.root[0].slots[1][0].t === 'hole',
    'EQW ÷ on an empty box opens two holes');
  assert(state.target.mode === 'insert' && state.target.path[1] === 0,
    'EQW ÷ on an empty box leaves the cursor in the numerator');
}

{
  const state = press(emptyEquation(), 'π', 'yˣ', '2', '▶');
  assert(state.target.mode === 'select', 'EQW yˣ then ► with nothing after the cursor selects the power (π²)');
  same(state, 'π^2', 'EQW yˣ then ► keeps π^2');
  assert(state.target.from === 0 && state.target.to === 0, 'EQW yˣ then ► selects the power item');
}

{
  const built = press(emptyEquation(), '√x', '3', '×', '( )', '5', '−', '1', '÷', '3', '×', '3');
  let state = built;
  for (let i = 0; i < 6; i++) state = pressEquationKey(state, '▲');
  const before = formatAlgebra(targetAst(state));
  state = pressEquationKey(state, '▲');
  assert(formatAlgebra(targetAst(state)) === '3*(5 - 1/(3*3))',
    `EQW ▲ from the last 3 of √3·(5−1/(3·3)) reaches 3·(…) in exactly 7 presses (got ${formatAlgebra(targetAst(state))} after ${before})`);
}

{
  let state = press(emptyEquation(), '5', '+', '3', '.', '2', '▶', '÷', '7', '−', '2', '.', '2');
  const walks = [];
  for (let i = 0; i < 4; i++) {
    state = pressEquationKey(state, '▲');
    walks.push(formatAlgebra(targetAst(state)));
  }
  assert(walks.join(' | ') === '2.2 | -2.2 | 7 - 2.2 | (5 + 3.2)/(7 - 2.2)',
    `EQW ▲ from 2.2 in (5+3.2)/(7−2.2) walks 2.2, −2.2, 7−2.2, fraction (got ${walks.join(' | ')})`);
}

{
  let state = press(emptyEquation(), 'x', '+', '2', 'μ', '×', 'Δ', 'y');
  const walks = [];
  for (let i = 0; i < 3; i++) {
    state = pressEquationKey(state, '▲');
    walks.push(formatAlgebra(targetAst(state)));
  }
  assert(walks.join(' | ') === 'Δy | 2*μ*Δy | x + 2*μ*Δy',
    `EQW ▲ from Δy walks Δy, 2·μ·Δy, x+2·μ·Δy (got ${walks.join(' | ')})`);
}

{
  let state = press(emptyEquation(), '7', '−', '2', '.', '2', '▲');
  assert(formatAlgebra(targetAst(state)) === '2.2', 'EQW a subtracted term starts at its leaf');
  state = pressEquationKey(state, '▲');
  assert(formatAlgebra(targetAst(state)) === '-2.2', 'EQW a subtracted term is its own selectable node');
}

{
  const loaded = equationFromValue(Symbolic(parseAlgebra('A*(B+C)')));
  let state = press(loaded, '▲', '▲');
  assert(formatAlgebra(targetAst(state)) === 'B + C',
    'EQW precedence parentheses of a loaded expression are not an ▲ stop (App E A2→A3)');
  state = pressEquationKey(state, '▲');
  assert(formatAlgebra(targetAst(state)) === 'A*(B + C)',
    'EQW ▲ from a loaded product skips the precedence parentheses');
  let typed = press(emptyEquation(), '( )', 'B', '+', 'C', '▲', '▲', '▲');
  assert(typed.target.mode === 'select' && typed.root[0].t === 'paren' && typed.root[0].typed,
    'EQW typed parentheses are a ▲ stop');
}

{
  let state = press(emptyEquation(), 'x', '+', '1', 'RS▲', '▼');
  assert(formatAlgebra(targetAst(state)) === 'x', 'EQW ▼ selects the first child');
  state = pressEquationKey(state, '▼');
  assert(state.target.mode === 'clear', 'EQW ▼ on a selected leaf switches to the clear cursor');
}

{
  let state = press(emptyEquation(), '1', '÷', '2', '◀', '◀');
  assert(state.target.mode === 'clear' && state.target.path[1] === 0,
    'EQW clear-cursor ◀ walks from the denominator back to the numerator');
  state = pressEquationKey(state, '▶');
  assert(state.target.mode === 'clear' && state.target.path[1] === 1,
    'EQW clear-cursor ▶ walks leaves in reading order across structures');
  const hole = press(emptyEquation(), '1', '÷', '◀');
  assert(hole.target.mode === 'clear' && hole.target.path[1] === 0,
    'EQW clear-cursor ◀ from ■ steps to the previous leaf');
}

{
  let state = equationFromValue(Symbolic(parseAlgebra('X^2+2*X*Y+Y^2-A^2+B^2')));
  state = press(state, 'RS▲', '▼', 'RS▶', 'RS▶');
  assert(formatAlgebra(targetAst(state)) === 'X^2 + 2*X*Y + Y^2',
    'EQW RS▶ extends a sum run');
  let neg = equationFromValue(Symbolic(parseAlgebra('-(A^2)+B^2')));
  neg = press(neg, '▲', '▲', 'RS◀');
  const selected = formatAlgebra(targetAst(neg));
  assert(selected.startsWith('-') && selected.includes('B^2'),
    `EQW RS▶ extends a run starting with a subtracted term and includes its minus (got ${selected})`);
}

{
  const state = press(emptyEquation(), '5', '÷', '1', 'RS▲');
  assert(state.target.mode === 'select' && state.target.row === '' && state.target.from === 0,
    'EQW RS▲ selects the whole expression from any state');
}

{
  const state = press(emptyEquation(), '∫', '0', '▶', '1', '▶', 't', '×', 'SIN', 't', '▶', 't');
  same(state, '∫(0,1,t*SIN(t),t)',
    'EQW ► fills ∫ slots in lower, upper, integrand, variable order and SIN(t◄)► reaches d■');
}

{
  const state = press(emptyEquation(), 'Σ', 'K', '▶', '1', '▶', 'N', '▶', 'K', 'yˣ', '2');
  same(state, 'Σ(K^2,K,1,N)', 'EQW Σ slots are index, start, end, summand and toAst builds Σ(body,var,lo,hi)');
}

{
  const state = press(emptyEquation(), '∂', 't', '▶', 'α', '×', 't', 'yˣ', '2', '▶', '▶', '+', 'β', '×', 't', '+', 'δ');
  same(state, 'DERIV(α*t^2+β*t+δ,t)', 'EQW ∂ template yields DERIV(α*t^2+β*t+δ,t)');
}

{
  let state = press(emptyEquation(), '5', '+', '1', 'RS▲');
  const before = textOf(state);
  state = pressEquationKey(state, '⌫');
  assert(textOf(state) === before && state.target.mode === 'insert',
    'EQW DEL on a selection becomes the insertion cursor at its last leaf and deletes nothing');
}

{
  const state = press(emptyEquation(), '1', '÷', '3', '⌫', '⌫');
  same(state, '1', 'EQW DEL in an emptied denominator removes the fraction and keeps the numerator (UG 2-12)');
}

{
  const state = press(emptyEquation(), '5', '÷', '1', '▶', '+', '⌫');
  assert(state.target.mode === 'select' && state.root[0].t === 'frac',
    'EQW DEL on ■ after an operator removes the operator and selects the structure to its left (UG 2-19)');
}

{
  const state = press(emptyEquation(), 'X', 'RS▲', '+', '1');
  same(state, 'X+1', 'EQW an operator on a selection uses it as the left operand');
}

{
  let state = press(emptyEquation(), '2', '×', 'x', '◀', '◀', '▲', '+');
  assert(state.root[0].t === 'paren' && state.root[0].typed === false && state.root[1].op === '*',
    'EQW + on a selected factor groups as (2+■)·x');
}

{
  const state = press(emptyEquation(), 'X', 'RS▲', 'SIN');
  assert(state.target.mode === 'select', 'EQW a function key on a selection wraps it and leaves the result selected');
  same(state, 'SIN(X)', 'EQW a function key on a selection wraps the target');
}

{
  const state = press(emptyEquation(), 's', 'i', 'n', '( )');
  assert(state.root[0].t === 'fn' && state.root[0].name === 'SIN',
    'EQW sin( converts the name into SIN(■)');
  const unknown = press(emptyEquation(), 'f', '( )');
  assert(unknown.root.some(item => item.t === 'op' && item.op === '*') && unknown.root.some(item => item.t === 'paren'),
    'EQW an unknown name followed by ( multiplies');
}

{
  const juxta = press(emptyEquation(), '2', 'x');
  same(juxta, '2*x', 'EQW a letter after a number inserts an explicit ·');
  const name = press(emptyEquation(), 'Δ', 'y');
  assert(name.root[0].t === 'name' && name.root[0].text === 'Δy', 'EQW Δ then y is one name');
}

{
  const neg = press(emptyEquation(), '5', '+/-');
  same(neg, '-5', 'EQW +/- toggles a Neg box');
  const back = press(neg, '+/-');
  same(back, '5', 'EQW +/- unwraps a Neg box');
  const exp = press(emptyEquation(), '1', 'EEX', '+/-');
  assert(exp.root[0].text === '1E-', 'EQW +/- after EEX types the exponent sign');
}

{
  assertThrows(() => toAst(emptyEquation().root), /Incomplete Subexpression/,
    'EQW toAst refuses ■ with Incomplete Subexpression');
}

{
  const samples = [
    'X^2+2*X*Y+Y^2-(A^2-B^2)', '1/(X+1)', 'A-(B-C)', 'A+(B+C)', 'A*(B*C)',
    'A/(B*C)', '(-X)^2', '-X*Y', 'SIN(X)^2', 'SQRT(X)', 'XROOT(X,3)', 'EXP(X)',
    'FACT(X)', 'A=B', 'DERIV(X^2,X)', 'INTEG(X,X,0,1)', 'Σ(K^2,K,1,N)',
    '12345678901234567890',
    'X>1 AND X<5', 'NOT (A AND B)', '(A OR B) AND C', 'A XOR B', '(X<Y)+1',
    'X^2+Y|(X=2,Y=3)',
  ];
  for (const source of samples) {
    const ast = parseAlgebra(source);
    const round = toAst(fromAst(ast));
    assert(astEqual(round, ast), `EQW fromAst/toAst round-trips parser output (${source} → ${formatAlgebra(round)})`);
  }
  const where = eqwToSvg(fromAst(parseAlgebra('X+1|(X=2)')), { size: 24 }).svg;
  assert(where.includes('<line') && !where.includes('>|<') && where.includes('>X<'),
    'EQW draws the where operator as a bar with its bindings, not as a call named |');
  const negative = parseAlgebra('-2');
  const back = toAst(fromAst(negative));
  assert(astEqual(back, negative) || (back.kind === 'neg' && back.arg.kind === 'num'),
    'EQW negative numeric literals come back as Neg(Num)');
}

{
  const prev = getApproxMode();
  setApproxMode(true);
  try {
    let state = equationFromValue(Symbolic(parseAlgebra('X*(2+3)')));
    state = press(state, '▲', '▲');
    assert(formatAlgebra(targetAst(state)) === '2 + 3', `EQW EVAL setup selects 2+3 (got ${formatAlgebra(targetAst(state))})`);
    const result = applyOpsToAst(targetAst(state), ['EVAL', 'SIMPLIFY']);
    assert(result.kind === 'num' && result.value === 5, 'EQW EVAL replaces only the selected subtree and leaves it selected');
    state = replaceSelection(state, result);
    assert(state.target.mode === 'select', 'EQW EVAL leaves the replacement selected');
    assert(textOf(state) === 'X*5', `EQW EVAL of 2+3 inside X*(2+3) yields X*5 (got ${textOf(state)})`);
  } finally {
    setApproxMode(prev);
  }
}

{
  let state = equationFromValue(Symbolic(parseAlgebra('X^2+2*X*Y+Y^2-A^2+B^2')));
  state = press(state, 'RS▲', '▼', 'RS▶', 'RS▶');
  const ast = targetAst(state);
  const cmd = buildGiacCmd(ast, (expr) => `factor(${expr})`);
  giac._setFixture(cmd, '(X+Y)^2');
  try {
    const factored = applyOpsToAst(ast, ['FACTOR']);
    state = replaceSelection(state, factored);
    assert(textOf(state).includes('(X + Y)^2') && textOf(state).includes('A^2'),
      `EQW FACTOR on the run X²+2·X·Y+Y² replaces only the run (UG 2-24) (got ${textOf(state)})`);
  } finally {
    giac._clear();
  }
}

{
  let state = press(emptyEquation(), '2', '×', 'x', '▲');
  state = cutTarget(state);
  assert(state.root.some(item => item.t === 'hole') && state.target.mode === 'clear',
    'EQW CUT leaves ■ under the clear cursor');
  let product = press(emptyEquation(), 'λ', 'RS▲');
  product = pasteText(product, 'x+2');
  assert(product.root[0].t === 'paren' || textOf(product).includes('x + 2'),
    'EQW a pasted sum inside a product gets parentheses (UG 2-27)');
  const latex = pasteText(emptyEquation(), String.raw`\frac{-b+\sqrt{b^{2}-4ac}}{2a}`);
  assert(textOf(latex) === '(-b + SQRT(b^2 - 4*a*c))/(2*a)', 'EQW pasted LaTeX is read as the formula it spells');
  assert(textOf(pasteText(emptyEquation(), String.raw`$\int_{0}^{1}x^{2}\,dx$`)) === '∫(0,1,x^2,x)', 'EQW pasted LaTeX may keep its dollar signs');
  assertThrows(() => pasteText(emptyEquation(), String.raw`\lim_{x\to 0}x`), /Can't read/, 'EQW pasting LaTeX it cannot read raises an error to report');
}

{
  let digits = press(emptyEquation(), '1', '2', '3');
  digits = pressEquationKey(digits, 'UNDO');
  assertThrows(() => toAst(digits.root), /Incomplete/,
    'EQW consecutive digits undo as one step');
  let state = press(emptyEquation(), '1', '2', '3', '+', '4');
  state = pressEquationKey(state, 'UNDO');
  state = pressEquationKey(state, 'UNDO');
  assert(textOf(state) === '123' && state.target.mode === 'insert',
    `EQW UNDO restores the previous tree and target (got ${textOf(state)})`);
}

{
  const state = equationFromValue(Symbolic(parseAlgebra('X+1')));
  assert(state.target.mode === 'insert' && state.target.path.join('.') === '2',
    'EQW equationFromValue opens a Symbolic with the insertion cursor after its last leaf');
  assertThrows(() => equationFromValue(Matrix([[Integer(1)]])), /not an algebraic/,
    'EQW equationFromValue refuses a Matrix');
}

{
  const sqrt = MAIN_KEYS.find(key => key.primary === '√x');
  const up = ARROW_KEYS.find(key => key.primary === '▲');
  const letter = NAV_KEYS[0];
  assert(keypadFace(sqrt, 'shiftR') === 'ⁿ√y', 'EQW keypadFace resolves √x+RS to ⁿ√y');
  assert(keypadFace(up, 'shiftR') === 'RS▲', 'EQW keypadFace resolves ▲+RS to RS▲');
  assert(keypadFace(letter, 'alpha') === 'a', 'EQW keypadFace resolves alpha to the letter');
}

{
  const labels = new Set();
  for (const key of [...SOFT_KEYS, ...NAV_KEYS, ...ARROW_KEYS, ...MAIN_KEYS]) {
    for (const [label, action] of [[key.primary], [key.shiftL, key.shiftLAction], [key.shiftR, key.shiftRAction], [key.alpha]]) {
      if (label && !action?.opensMenu) labels.add(label);
    }
  }
  const bad = [...labels].filter((label) => {
    const hits = [isEquationFace(label), EQW_APP_FACES.has(label), EQW_UNAVAILABLE_FACES.has(label)]
      .filter(Boolean).length;
    return hits !== 1;
  });
  assert(bad.length === 0,
    `EQW every keypad label is an EQW face, an app face or listed unavailable${bad.length ? ` (${bad.join(', ')})` : ''}`);
}

{
  assert(physicalFace({ key: '^', ctrlKey: false, metaKey: false, altKey: false, shiftKey: false }) === 'yˣ',
    'EQW physicalFace maps ^ to yˣ');
  assert(physicalFace({ key: '/', ctrlKey: false, metaKey: false, altKey: false, shiftKey: false }) === '÷',
    'EQW physicalFace maps / to ÷');
  const face = (key) => physicalFace({ key, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false });
  assert(['\u2013', '\u2014', '\u2010'].every((k) => face(k) === '−') && ['\u22c5', '\u2217', '\u2219'].every((k) => face(k) === '×')
    && ['\u2215', '\u2044'].every((k) => face(k) === '÷') && face('\u00ba') === '°' && face('\u02da') === '°' && face('\uff0b') === '+'
    && face('\uff11') === '1' && face('\u0663') === '3' && face('\u2126') === 'Ω' && face('\u212b') === 'Å' && face('\u200b') === 'NOOP'
    && face('\u2032') === 'UNAVAILABLE' && face('x') === 'x',
    'EQW physicalFace reads the characters other keyboards and pasted text have as the command line does: dashes, dots, slashes, º, full-width and Arabic-Indic digits, the ohm and angstrom signs, an invisible space');
  assert(physicalFace({ key: 'ArrowUp', ctrlKey: false, metaKey: false, altKey: false, shiftKey: true }) === 'RS▲',
    'EQW physicalFace maps Shift+ArrowUp to RS▲');
  assert(physicalFace({ key: 'z', ctrlKey: true, metaKey: false, altKey: false, shiftKey: false }) === null,
    'EQW physicalFace leaves Ctrl and Cmd chords to the app keymap');
  assert(physicalFace({ key: 'Tab', ctrlKey: false, metaKey: false, altKey: false, shiftKey: false }) === '▶'
    && physicalFace({ key: 'Tab', ctrlKey: false, metaKey: false, altKey: false, shiftKey: true }) === '◀',
    'EQW physicalFace: Tab leaves the box, Shift+Tab goes back');
  assert(physicalFace({ key: 'Enter', ctrlKey: false, metaKey: false, altKey: false, shiftKey: false }) === null
    && physicalFace({ key: 'Escape', ctrlKey: false, metaKey: false, altKey: false, shiftKey: false }) === null,
    'EQW physicalFace leaves Enter and Escape to the app, which commits and cancels');
}

{
  for (const name of EQW_CMDS) {
    assert(lookup(name), `EQW_CMDS are all registered ops (${name})`);
  }
}

{
  const symbolic = equationToSymbolic('SIN(X)^2');
  assert(isSymbolic(symbolic), 'equationToSymbolic: Symbolic');
  assertThrows(() => equationToSymbolic(''), /Empty/, 'equationToSymbolic: empty');
  assert(valueToEquationDraft(Symbolic(parseAlgebra('X+1'))) === 'X + 1',
    'valueToEquationDraft: symbolic');
  assert(valueToEquationDraft(Name('foo')) === 'foo', 'valueToEquationDraft: name');
  assert(valueToEquationDraft(Integer(4)) === '4', 'valueToEquationDraft: integer');
  assert(valueToEquationDraft(Matrix([[Integer(1)]])) === null,
    'valueToEquationDraft: matrix is not an expression');
  const pushed = valueFromEquation(fromAst(parseAlgebra('X+1')));
  assert(isSymbolic(pushed), 'valueFromEquation pushes a compound expression as a Symbolic');
  const four = valueFromEquation(fromAst(parseAlgebra('4')));
  assert(isInteger(four) && four.value === 4n, 'valueFromEquation pushes an integer leaf as an Integer');
}

{
  const dead = EQW_INSERTS.filter((item) => !isEquationFace(item.face)).map((item) => item.label);
  assert(dead.length === 0, `EQW insert menu entries are equation faces${dead.length ? ` (${dead.join(', ')})` : ''}`);
  for (const [face, kind] of [['∂', 'deriv'], ['∫', 'integ'], ['Σ', 'sigma'], ['÷', 'frac'], ['yˣ', 'pow'], ['√x', 'sqrt'], ['ⁿ√y', 'xroot'], ['eˣ', 'exp']]) {
    const state = press(emptyEquation(), face);
    assert(state.root[0]?.t === kind, `EQW ${face} opens a ${kind} (got ${state.root[0]?.t})`);
  }
}

{
  same(press(emptyEquation(), 'p', 'i', '×', '2'), 'π*2', 'EQW a typed Greek word becomes the letter once the word is done (pi × 2 → π·2)');
  same(press(emptyEquation(), 't', 'h', 'e', 't', 'a', '+', '1'), 'θ+1', 'EQW theta becomes θ');
  same(press(emptyEquation(), 'p', 'i', 'x'), 'pix', 'EQW a longer name is left alone');
  const open = press(emptyEquation(), 'a', 'l', 'p', 'h', 'a');
  assert(textOf(open) === 'alpha' && textOf(completeWord(open)) === 'α', 'EQW completeWord finishes the word at the caret (on commit)');
  same(press(emptyEquation(), 'p', 'i', '⌫'), 'p', 'EQW backspace edits the word instead of finishing it');
}

{
  const half = press(emptyEquation(), '1', '÷');
  assert(holePath(half.root)?.join('.') === '0.1.0', 'EQW holePath finds the empty denominator');
  assert(holePath(press(half, '2').root) === null, 'EQW holePath is null once every box is filled');
  assert(isBlankEquation(emptyEquation()) && !isBlankEquation(half), 'EQW isBlankEquation is true only for the untouched box');
}

{
  const start = press(emptyEquation(), 'x', '+', 'x');
  const replaced = replaceWhole(start, parseAlgebra('2*x'));
  same(replaced, '2*x', 'EQW replaceWhole swaps in a new expression');
  same(pressEquationKey(replaced, 'UNDO'), 'x+x', 'EQW replaceWhole is one undo step');
  const one = press(emptyEquation(), 'x', '+', '1', '⇧◀');
  assert(one.target.mode === 'select' && one.target.from === 2 && one.target.to === 2, 'EQW Shift+Left selects the item at the caret');
  const selected = pressEquationKey(one, '⇧◀');
  assert(selected.target.mode === 'select' && selected.target.from === 0 && selected.target.to === 2, 'EQW Shift+Left again widens to the neighbouring term');
  const wrapped = wrapTarget(press(emptyEquation(), 'x', '+', '1', '◀', '◀', '⇧◀'), 'sqrt');
  assert(textOf(wrapped).includes('√') || textOf(wrapped).includes('SQRT'), `EQW wrapTarget puts the selection under a root (got ${textOf(wrapped)})`);
  assert(collapseSelection(selected).target.mode === 'insert', 'EQW collapseSelection turns a selection back into a caret');
}

{
  assert(variablesOf(parseAlgebra('π*X+e^i')).join() === 'X', 'EQW variablesOf skips π, e and i');
  assert(variablesOf(parseAlgebra('MAXR-X+MINR')).join() === 'X', 'EQW variablesOf skips MAXR and MINR, the HP\'s largest and smallest reals, so a level menu offers no Solve for MAXR');
  assert(primaryVariable(parseAlgebra('a*t^2+x'), 'x') === 'x' && primaryVariable(parseAlgebra('a*k'), 'x') === 'a',
    'EQW primaryVariable prefers the CAS variable, then the first name');
  assert(primaryVariable(parseAlgebra('A*T^2+V*T')) === 'T' && primaryVariable(parseAlgebra('R*COS(θ)')) === 'θ' && primaryVariable(parseAlgebra('a*t+x')) === 'x' && primaryVariable(parseAlgebra('a*t'), 'a') === 'a',
    'EQW primaryVariable takes x, then t, then θ before the first name, and the CAS variable before them all');
  assert(formatAlgebra(renameVariable(parseAlgebra('t^2+t'), 't', 'X')) === 'X^2 + X', 'EQW renameVariable renames every use');
  const value = equationInsights(parseAlgebra('2+3*4'), { cas: false });
  assert(value.length === 1 && value[0].kind === 'value' && value[0].value === 14, 'EQW insights: a number-only expression shows its value');
  const plot = equationInsights(parseAlgebra('X^2-1'), { cas: false });
  assert(plot.some((i) => i.kind === 'plot' && i.variable === 'X'), 'EQW insights: one variable offers a plot');
  const eq = equationInsights(parseAlgebra('2=3'), { cas: false });
  assert(eq[0]?.label === 'Left − right' && eq[0].value === -1, 'EQW insights: a numeric equation shows left minus right');
  giac._clear();
  const twice = parseAlgebra('X+X');
  giac._setFixture(buildGiacCmd(twice, (e) => `simplify(${e})`), '2*X');
  const cas = equationInsights(twice, { cas: true });
  const simp = cas.find((i) => i.label === 'Simplifies to');
  assert(simp && formatAlgebra(simp.ast) === '2*X', 'EQW insights: the CAS simplification is offered');
  assert(!cas.some((i) => i.label === 'Factors as'), 'EQW insights: a CAS command that fails leaves no card');
  giac._clear();
}

{
  const empty = emptyEquation();
  const drawn = eqwToSvg(empty.root, { caret: '0', size: 24 });
  assert(drawn.rects.has('0'), 'eqwToSvg records a rect for every item key');
  assert(drawn.svg.includes('eqw-caret') && drawn.svg.includes('eqw-slot') && !drawn.svg.includes('eqw-hole'),
    'eqwToSvg draws the box under the caret as the active slot, not as a hole');
  const other = eqwToSvg(press(emptyEquation(), '1', '÷').root, { caret: '0.0.0', size: 24 });
  assert(other.svg.includes('eqw-hole') && other.svg.includes('eqw-caret'),
    'eqwToSvg draws an empty box for the hole that does not hold the caret');
  const boxed = eqwToSvg(press(emptyEquation(), '1').root, { boxed: '0', size: 24 });
  assert(boxed.svg.includes('eqw-clear'), 'eqwToSvg draws the clear cursor as an outline');
  const selected = eqwToSvg(press(emptyEquation(), '1', '+', '2').root, {
    selected: { row: '', from: 0, to: 2 }, size: 24, clipId: 'eqw-test',
  });
  assert(selected.svg.includes('eqw-inverse') && selected.svg.includes('clipPath'),
    'eqwToSvg draws the selection as an inverse clip over exactly the selected items');
  assert(selected.selection && selected.selection.w > 0, 'eqwToSvg reports the selection bounds for the toolbar');
  assert(!eqwToSvg(press(emptyEquation(), '2', 'x').root, { size: 24 }).svg.includes('·'), 'eqwToSvg writes 2·x as 2x');
  assert(eqwToSvg(press(emptyEquation(), 'x', '×', 'y').root, { size: 24 }).svg.includes('·'), 'eqwToSvg keeps the dot between two names');
}

function replaceSelection(state, ast) {
  return replaceTarget(state, [...fromAst(ast)]);
}

{
  const typed = (faces) => formatAlgebra(toAst(faces.reduce((s, f) => pressEquationKey(s, f), emptyEquation()).root));
  assert(typed(['( )', 'x', 'yˣ', '5', '-', '1', ')', '÷', '( )', 'x', '-', '1', ')']) === '(x^5 - 1)/(x - 1)',
    'equation writer: - after a filled exponent continues after the power, so (x^5-1)/(x-1) types as written');
  assert(typed(['3', 'x', 'yˣ', '2', '+', '1']) === '3*x^2 + 1' && typed(['x', 'yˣ', '2', '=', '4']) === 'x^2 = 4',
    'equation writer: + and = leave the exponent without regrouping a product');
  assert(typed(['x', 'yˣ', '-', '2', '+', '1']) === 'x^(-2) + 1',
    'equation writer: - in an empty exponent stays there, and + after it leaves');
  assert(typed(['x', 'yˣ', '2', '×', 'n']) === 'x^(2*n)' && typed(['x', 'yˣ', '( )', 'n', '+', '1', ')']) === 'x^(n + 1)',
    'equation writer: × and a group keep typing inside the exponent');
}

{
  assert(textOf(press(emptyEquation(), '8', 'B', '▲', '=', '1')) === '8*B = 1',
    'EQW = with a factor selected ends the row, so 8B with B selected then =1 is 8*B = 1, not an equation inside a product');
  assert(textOf(press(emptyEquation(), '2', '7', '−', '8', 'π', '◀', '=', '7')) === '27 - 8*π = 7',
    'EQW = after ◀ over the last factor is the equation of the whole row');
  assertThrows(() => press(emptyEquation(), '3', '−', '0', '=', 'i', '▶', ')', 'x²'), /one side of the equation/,
    'EQW x² on a selection holding the = is refused in words, since an equation cannot be raised to a power');
  assertThrows(() => press(emptyEquation(), 'x', '=', '3', 'RS▲', '1/x'), /one side of the equation/,
    'EQW 1/x on the whole equation selected is refused as well');
  assertThrows(() => press(emptyEquation(), 'x', 'yˣ', '=', '4'), /between the two sides of the whole formula/,
    'EQW = typed inside an exponent says that an = goes between the two sides of the whole formula');
  assertThrows(() => press(emptyEquation(), 'x', '<', '3', '='), /Only one = or comparison/,
    'EQW a second kind of comparison says that only one fits');
}

{
  const typed = (...faces) => {
    try { return textOf(press(emptyEquation(), ...faces)); } catch (error) { return error.message; }
  };
  assert(typed('IFTE', 'x', '<', '0', ',', '−', 'x', ',', 'x') === 'IFTE(x<0,-x,x)',
    'EQW a comparison goes in a function argument, so IFTE(x<0,-x,x) types as written');
  assert(typed('IFTE', 'x', '<', '=', '1', ',', '1', ',', '0') === 'IFTE(x≤1,1,0)'
    && typed('IFTE', 'x', '>', '=', '1', ',', '1', ',', '0') === 'IFTE(x≥1,1,0)'
    && typed('IFTE', 'x', '≠', '0', ',', '1', ',', '0') === 'IFTE(x≠0,1,0)',
    'EQW < then = makes ≤ inside an argument as well, and ≠ types there');
  assert(typed('y', '=', 'IFTE', 'x', '<', '0', ',', '−', 'x', ',', 'x') === 'y = IFTE(x<0,-x,x)'
    && typed('IFTE', 'x', '<', '0', ',', '−', 'x', ',', 'x', ')', '<', '5') === 'IFTE(x<0,-x,x)<5',
    'EQW an argument holding a comparison sits beside the formula\'s own = or comparison');
  assert(typed('2', 'yˣ', '( )', 'x', '<', '1', ')') === '2^(x<1)',
    'EQW a comparison goes in a group as well');
  assert(/An = goes between the two sides of the whole formula/.test(typed('IFTE', 'x', '=', '0')),
    'EQW an = inside a function argument is still refused, since only the whole formula is an equation');
  assert(/Only one = or comparison/.test(typed('IFTE', 'x', '<', '0', '>', '1')),
    'EQW a second comparison in the same argument is refused');
}

{
  const second = (...faces) => {
    try { return textOf(press(emptyEquation(), 'MAX', 'x', ',', ...faces)); } catch (error) { return error.message; }
  };
  assert(second('−', 'y') === 'MAX(x,-y)' && second('+/-', 'y') === 'MAX(x,-y)',
    'EQW a minus in the empty argument after a comma negates it, as in the first argument');
  assert(second('π') === 'MAX(x,π)' && second('const:i') === 'MAX(x,i)' && second('∞') === 'MAX(x,∞)' && second('½') === 'MAX(x,1/2)',
    'EQW a constant or ½ typed after a comma fills the argument instead of multiplying an empty one');
  assert(second('( )', 'y', ')') === 'MAX(x,y)' && second('EXP', 'y') === 'MAX(x,EXP(y))' && second('ABS', 'y') === 'MAX(x,ABS(y))',
    'EQW a group or a function after a comma fills the argument');
  assert(second('3') === 'MAX(x,3)' && second('y') === 'MAX(x,y)',
    'EQW digits and letters after a comma still fill the argument');
}

{
  const typed = (...faces) => {
    try { return textOf(press(emptyEquation(), ...faces)); } catch (error) { return error.message; }
  };
  assert(typed('2', '×', '3', '+/-', '+/-', '4') === '2*34' && typed('x', '+', '5', '+/-', '+/-', 'y') === 'x + 5*y',
    'EQW +/- twice takes the negation off and leaves the cursor after the number, so typing goes on there');
  assert(typed('2', '+', '3', '×', 'x', '+/-', '+/-', 'y') === '2 + 3*xy',
    'EQW +/- twice on a later factor leaves the cursor on it too');
  assert(typed('eˣ', '3', '×', '4', '+/-', '7', 'eˣ', '4', '+/-', '5') === 'EXP(3*47*EXP(45))',
    'EQW +/- inside a deeper negation keeps the cursor in the part it was in');
}

{
  const typed = (...faces) => {
    try { return textOf(press(emptyEquation(), ...faces)); } catch (error) { return error.message; }
  };
  assert(/Only one = or comparison/.test(typed('x', '≥', '1', '+', 'y', '≥')) && /Only one = or comparison/.test(typed('x', '=', '3', '=')),
    'EQW a second = or comparison is refused as it is typed, even the same one, instead of leaving two in a row');
  const row = press(emptyEquation(), 'ABS', '≥', '+');
  assertThrows(() => press(row, '≥'), /Only one = or comparison/, 'EQW ≥ typed again inside an argument is refused, and the cursor keys still work after it');
  assert(press(row, '⇧◀').target != null, 'EQW the cursor keys work on the row after the refusal');
}

{
  const typed = (...faces) => {
    try { return textOf(press(emptyEquation(), ...faces)); } catch (error) { return error.message; }
  };
  assert(typed('2', 'π', 'r') === '2*π*r' && typed('π', 'r', 'x²') === 'π*r^2' && typed('x', 'π', 'y') === 'x*π*y',
    'EQW a letter typed after π starts a name of its own, so 2πr is 2*π*r and not the name πr');
  assert(typed('const:i', 'x') === 'i*x' && typed('const:i', '2') === 'i*2' && typed('∞', 'm') === '∞*m',
    'EQW the same after i and ∞, and a digit after i multiplies as well');
  assert(typed('x', '2') === 'x2' && typed('A', 'B') === 'AB' && typed('e', 'x') === 'ex',
    'EQW letters and digits still join a name typed with the letter keys');
}

{
  const typed = (...faces) => {
    try { return textOf(press(emptyEquation(), ...faces)); } catch (error) { return error.message; }
  };
  const sum = ['x', '+', 'y', '▲', '▲'];
  assert(typed(...sum, 'z') === '(x + y)*z' && typed(...sum, '2') === '(x + y)*2' && typed(...sum, 'π') === '(x + y)*π'
    && typed(...sum, '½') === '(x + y)*(1/2)',
    'EQW a letter, digit, π or fraction typed after a selected sum multiplies the whole sum, as ×, ÷ and ^ do');
  assert(typed('x', '−', 'y', '▲', '▲', 'z') === 'x - y*z' && typed('x', '−', 'y', '▲', '▲', '×', '2') === 'x - y*2'
    && typed('2', '×', 'x', '▲', '▲', 'z') === '2*x*z' && typed('x', '+', 'y', '▲', 'z') === 'x + y*z',
    'EQW one term with its minus, a product and a lone last item take the factor without a group');
  assert(/one side of the equation/.test(typed('x', '=', 'y', '+', '1', '▲', '▲', '▲', 'π'))
    && /one side of the equation/.test(typed('x', '=', 'y', '+', '1', '▲', '▲', '▲', '×', '2'))
    && typed('x', '=', 'y', '+', '1', '▲', '▲', 'π') === 'x = (y + 1)*π',
    'EQW a whole equation selected refuses a factor, as it refuses ÷ and ^, instead of building (x = y)*2, which cannot be read back');
}

{
  assertThrows(() => toAst(press(emptyEquation(), 'x', '=', '3', '=', '4').root), /Only one = or comparison/,
    'EQW refuses x=3=4 instead of pushing x=3');
  assert(textOf(press(emptyEquation(), 'x', '1')) === 'x1' && textOf(press(emptyEquation(), 'x', '1', '2', '+', 'y')) === 'x12 + y',
    'EQW digits typed after a name join it, so x1 is a name as on the HP, not x*1');
  assert(textOf(press(emptyEquation(), '2', 'x')) === '2*x', 'EQW a name typed after a number still multiplies');
  const point = toAst(press(emptyEquation(), '3', '.').root);
  assert(point.kind === 'num' && point.value === 3 && point.real === true, 'EQW a number ending in a point is the real 3.');
  const eex = toAst(press(emptyEquation(), '2', 'EEX', '3').root);
  assert(eex.kind === 'num' && eex.value === 2000 && eex.real === true, 'EQW 2 EEX 3 is the real 2000., as 2E3 is on the command line');
}

{
  assert(textOf(press(emptyEquation(), '5', '_', 'm', '+', '3', '_', 'f', 't')) === '5._m + 3._ft',
    'EQW _ after a number starts its unit and the letters after it spell the unit');
  assert(textOf(press(emptyEquation(), '5', '_', 'm', 'yˣ', '2')) === '5._m^2' && textOf(press(emptyEquation(), '5', '_', 's', 'yˣ', '−', '1')) === '5._(1/s)',
    'EQW yˣ and − after a unit give the unit its power, so 5_m^2 is five square metres');
  assert(textOf(press(emptyEquation(), '9', '.', '8', '_', '( )', 'm', '÷', 's', 'yˣ', '2', ')', '×', 'T')) === '9.8_(m/s^2)*T',
    'EQW a unit in parentheses takes ÷ and yˣ until it closes, then × multiplies again');
  assert(textOf(press(emptyEquation(), '5', '_', 'm', '×', 'x')) === '5._m*x' && textOf(press(emptyEquation(), '5', '_', 'm', '+/-')) === '-5._m',
    'EQW × after a unit multiplies, and +/- negates the quantity');
  assertThrows(() => press(emptyEquation(), '_'), /A unit goes right after a number/, 'EQW _ with no number before it is refused');
  assertThrows(() => press(emptyEquation(), 'x', '_'), /A unit goes right after a number/, 'EQW _ after a name is refused');
  assertThrows(() => toAst(press(emptyEquation(), '5', '_', 'f', 'o', 'o').root), /Unknown unit: foo/, 'EQW an unknown unit is named when the equation is read');
  assertThrows(() => toAst(press(emptyEquation(), '5', '_').root), /Missing unit/, 'EQW a bare underscore is a missing unit');
  for (const src of ['5_m + 3_ft', '(-5_m)*X', 'X*9.81_(m/s^2)', '(5_m)^2', 'SIN(30_°)']) {
    same(equationFromValue(Symbolic(parseAlgebra(src))), src, `EQW edits ${src} and gives it back unchanged`);
  }
  assert(format(valueFromEquation(press(emptyEquation(), '5', '_', 'm').root)) === '5._m',
    'EQW a lone unit quantity goes to the stack as a unit object');
  assert(!equationInsights(parseAlgebra('9.81_(m/s^2)*T'), { cas: false }).some((insight) => insight.kind === 'plot'),
    'EQW offers no plot for an expression with units, which a plot cannot show');
  assert(physicalFace({ key: '_', ctrlKey: false, metaKey: false, altKey: false, shiftKey: true }) === '_' && physicalFace({ key: 'µ', ctrlKey: false, metaKey: false, altKey: false, shiftKey: false }) === 'μ',
    'EQW the keyboard types _ and the micro sign for units');
}

{
  assert(textOf(press(emptyEquation(), '1', '+', '2', 'RS▲', '×', '3')) === '(1 + 2)*3' && textOf(press(emptyEquation(), 'x', '+', '1', '▲', '▲', '×', '3')) === '(x + 1)*3',
    'EQW × on a selected sum multiplies the whole sum, not its last term');
  const lifted = (src, ...keys) => textOf(press(equationFromValue(Symbolic(parseAlgebra(src))), ...keys));
  assert(lifted('(x+1)/4*5', '◀', '◀', '⌫', '⌫', '⌫') === '(x + 1)*5' && lifted('3-(x+1)/4', '⌫', '⌫') === '3 - (x + 1)',
    'EQW removing a fraction keeps its sum together next to × or after −');
  assert(lifted('2+(x+1)/4', '⌫', '⌫') === '2 + x + 1', 'EQW a sum lifted out after + needs no brackets');
  const eex = toAst(press(emptyEquation(), '2', 'EEX', '−', '3').root);
  assert(eex.kind === 'num' && eex.value === 0.002, 'EQW − straight after EEX makes the exponent negative, as 2E-3');
}

{
  const sci = (...keys) => toAst(press(emptyEquation(), ...keys).root);
  assert(sci('2', 'e', '−', '3').value === 0.002 && sci('2', 'e', '3').value === 2000 && sci('2', 'E', '+', '3').value === 2000,
    'EQW 2e-3, 2e3 and 2E+3 typed with the letter key read as scientific notation (W-M11)');
  assert(textOf(press(emptyEquation(), '2', 'e', '×', 'x')) === '2*e*x' && textOf(press(emptyEquation(), 'x', 'e', '3')) === 'xe3' && textOf(press(emptyEquation(), '2', 'e', '−', '3', '+', '1')) === '0.002 + 1',
    'EQW 2e stays 2·e until a digit follows, and xe3 is a name');
}

{
  const value = (src) => equationInsights(parseAlgebra(src), { cas: false }).find((i) => i.label === 'Value');
  assert(formatAlgebra(value('5_m+3_ft').ast) === '19.4041994751_ft' && formatAlgebra(value('SIN(30_°)').ast) === '0.5',
    'EQW the insight strip works a quantity with units out as EVAL does');
  assert(!value('5_m+3_s') && !value('5_m*X') && !value('5_m'), 'EQW no value insight for inconsistent units, a formula with a name, or a plain quantity');
}


/* A real at or past 1E21 keeps the E spelling through the writer, and a whole real stays a real (W-L19). */
{
  const back = (src) => format(valueFromEquation(fromAst(parseAlgebra(src))));
  assert(back('2.5E22') === '2.5E22' && back('1E21') === '1.E21' && back('-3E25') === '-3.E25' && back('2.5E22*X') === '`2.5E22*X`',
    'EQW pushes back a real of 1E21 or more as the HP spells it');
  assert(back('5.') === '5.' && back('5') === '5' && back('123456789012345678901234') === '123456789012345678901234',
    'EQW keeps 5. a real, 5 an integer and a long integer exact');
}

/* Pasting at a caret follows the item there as a factor (W-L21), and ▶ past the last leaf of a box steps out of it (W-L22). */
{
  const typed = press(emptyEquation(), 'x', '+', '2');
  assert(textOf(pasteText(typed, 'y')) === 'x + 2*y' && textOf(pasteText(typed, 'a+b')) === 'x + 2*(a + b)' && textOf(pasteText(emptyEquation(), 'a+b')) === 'a + b',
    'EQW a paste at the caret keeps the item before it, bracketing a pasted sum');
  assert(textOf(pasteText(press(emptyEquation(), 'a', '×', 'b', '◀'), 'c')) === 'a*c', 'EQW a paste over a cleared item still replaces it');
  const pasted = pasteText(emptyEquation(), '2*x+1');
  assert(textOf(pasteText(pasted, '33', { selectionAsCaret: true })) === '2*x + 1*33' && textOf(pasteText(pasted, '33')) === '2*x + 33',
    'EQW a second paste follows the first at the caret drawn after it, and replaces it only when the selection shows');
  const inBox = press(emptyEquation(), 'x', '÷', '2', '◀', '◀', '◀', '▶');
  assert(inBox.target.mode === 'clear' && textOf(press(inBox, '▶', '+', '1')) === 'x/2 + 1', 'EQW ▶ at the last leaf of a denominator steps out to the fraction, so + 1 follows it');
  assert(textOf(press(press(emptyEquation(), 'x', '÷', '2'), '▶', '+', '1')) === 'x/2 + 1', 'EQW ▶ from the caret in a denominator does the same');
}

/* Option on a Mac and AltGr elsewhere type the writer's symbols; Alt with a plain letter stays a shortcut (W-L23). */
{
  const key = (k, mods = {}) => physicalFace({ key: k, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false, ...mods });
  const altGr = { ctrlKey: true, altKey: true, getModifierState: (m) => m === 'AltGraph' };
  assert(key('√', { altKey: true }) === '√x' && key('π', { altKey: true }) === 'π' && key('≤', { altKey: true }) === '≤' && key('∑', { altKey: true }) === 'Σ' && key('±', { altKey: true }) === '+/-',
    'EQW Option-key symbols map to the writer keys they spell');
  assert(key('≥', altGr) === '≥' && key('∞', altGr) === '∞', 'EQW AltGr symbols are typed too');
  assert(key('v', { altKey: true }) === null && key('5', { altKey: true }) === null && key('π', { altKey: true, metaKey: true }) === null && key('/', { ctrlKey: true }) === null,
    'EQW Alt with a letter or digit, and Cmd or Ctrl shortcuts, are left to the browser');
  assert(key('å', { altKey: true }) === 'UNAVAILABLE', 'EQW a symbol the writer has no key for says so');
}

/* Flag -51: the writer draws the comma fraction mark and reads a typed comma as one, a semicolon as the separator. */
{
  const { setUserFlag, clearUserFlag } = await import('../www/src/rpl/state.js');
  const key = (k) => physicalFace({ key: k, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false });
  const typed = press(emptyEquation(), '1', '.', '5');
  setUserFlag(-51);
  const drawn = eqwToSvg(typed.root, { size: 24 }).svg;
  const call = eqwToSvg(fromAst(parseAlgebra('MAX(2.5, 3)')), { size: 24 }).svg;
  const keys = [key(','), key(';')];
  clearUserFlag(-51);
  assert(drawn.includes('1,5') && !drawn.includes('1.5'), 'EQW with -51 set a number shows the comma fraction mark');
  assert(call.includes('>2,5<') && call.includes('>; <'), 'EQW with -51 set a function shows 2,5 and the ; separator');
  assert(keys[0] === '.' && keys[1] === ',', `EQW with -51 set a typed , is the fraction mark and ; the separator (${keys})`);
  assert(textOf(typed) === '1.5', 'EQW the writer keeps 1.5 inside, whatever mark it shows');
  assert(key(',') === ',' && eqwToSvg(typed.root, { size: 24 }).svg.includes('1.5'), 'EQW without -51 the comma separates and the point shows again');
}

/* Flag -51 on the writer's clipboard: Copy writes the comma form and a paste, or an ECHO, reads it, so they round-trip. */
{
  const { setUserFlag, clearUserFlag } = await import('../www/src/rpl/state.js');
  const writer = { state: emptyEquation(), _selecting: false, _render() {}, app: { notifyError: (m) => { throw new Error(m); } } };
  const call = parseAlgebra('MAX(1.5, 2)');
  setUserFlag(-51);
  const copied = EquationEditor.prototype._selectionText.call({ _selectionAst: () => call });
  EquationEditor.prototype._pasteText.call(writer, copied);
  const echoed = { ...writer, state: emptyEquation() };
  EquationEditor.prototype._pasteText.call(echoed, '1,5');
  clearUserFlag(-51);
  assert(copied === 'MAX(1,5;2)' && textOf(writer.state) === 'MAX(1.5,2)' && textOf(echoed.state) === '1.5',
    `EQW with -51 set Copy writes MAX(1,5;2) and a paste or ECHO of 1,5 reads 1.5 (${copied}, ${textOf(writer.state)}, ${textOf(echoed.state)})`);
}

/* Flag -51 in the writer's text view: it reads 2,5 and the ; separator as the keys do. */
{
  const { setUserFlag, clearUserFlag } = await import('../www/src/rpl/state.js');
  const classes = new Set();
  const writer = { state: emptyEquation(), _render() {}, textArea: { value: 'MAX(2,5;3)', classList: { add: (c) => classes.add(c), remove: (c) => classes.delete(c) } } };
  setUserFlag(-51);
  EquationEditor.prototype._onTextInput.call(writer);
  clearUserFlag(-51);
  assert(textOf(writer.state) === 'MAX(2.5,3)' && !classes.has('bad'), `EQW with -51 set the text view reads MAX(2,5;3) as MAX(2.5,3) (${textOf(writer.state)})`);
  const src = readFileSync(new URL('../www/src/ui/equation-editor.js', import.meta.url), 'utf8');
  assert(src.includes('this.textArea.value = withFractionMark(text);'), 'EQW with -51 set the text view shows the comma form the formula is drawn in');
}

{
  const takes = ['1.5', '`2*X + 1`', 'X', '3._m', 'x²+½', '30°'].map(readsAsFormula);
  const refuses = ['{ 1 2 }', '"hi"', '« 1 + »', '[[ 1 2 ][ 3 4 ]]'].map(readsAsFormula);
  assert(takes.every(Boolean) && !refuses.some(Boolean), `EQW readsAsFormula takes numbers, expressions, names, units and the symbols a phone keyboard types, not lists, strings, programs or matrices (${takes} / ${refuses})`);
  assert(/replaceWhole\(this\.state, parseMath\(asAlgebraic\(fromTyped\(text\)\)\), 'text'\)/.test(readFileSync(new URL('../www/src/ui/equation-editor.js', import.meta.url), 'utf8')),
    'EQW the text view reads x², ½ and 30° as the command line does, where it marked them bad');
}

{
  const fit = (maxHeight, natural) => {
    const saved = globalThis.getComputedStyle;
    globalThis.getComputedStyle = () => ({ maxHeight, paddingLeft: '16px', paddingRight: '16px', paddingTop: '18px', paddingBottom: '10px' });
    try { return EquationEditor.prototype._fitSize.call({ canvas: { clientWidth: 372, clientHeight: 258 } }, natural); } finally { globalThis.getComputedStyle = saved; }
  };
  const sizes = [
    fit('240px', { base: 28, width: 40, height: 40 }), fit('none', { base: 28, width: 40, height: 40 }),
    fit('none', { base: 28, width: 200, height: 60 }), fit('none', { base: 28, width: 700, height: 60 }),
    fit('none', { base: 38, width: 40, height: 40 }),
  ];
  assert(sizes.join() === '28,44,42,28,60',
    `EQW type fills a phone's grown canvas up to 1.6 times, in even steps, never below its size (BIG's 38 included), and stays put where the canvas is capped (${sizes})`);
}

{
  const key = (k) => physicalFace({ key: k, ctrlKey: false, metaKey: false, altKey: false, shiftKey: false });
  assert(['²', '³', '⁹', '⁻'].map(key).join() === 'sup:2,sup:3,sup:9,sup:−' && key('½') === '½' && key('⅞') === '⅞' && key('°') === '°',
    "EQW physicalFace: a phone keyboard's superscripts, fractions and degree sign are keys of their own");
  const typed = (...faces) => press(emptyEquation(), ...faces);
  same(typed('x', 'sup:3'), 'x^3', 'EQW ³ puts what came before to the third power');
  same(typed('x', 'sup:2'), 'x^2', 'EQW ² still squares');
  const run = typed('x', 'sup:1', 'sup:0');
  same(run, 'x^10', 'EQW superscripts typed in a row are one exponent, x¹⁰');
  assert(run.history.length === typed('x', 'sup:1').history.length, 'EQW a run of superscripts is one undo step');
  same(typed('x', 'sup:−', 'sup:1'), 'x^(-1)', 'EQW ⁻¹ is a negative exponent');
  same(typed('x', 'sup:−', 'sup:1', 'sup:2'), 'x^(-12)', 'EQW ⁻¹² goes on into the negative exponent');
  same(typed('x', 'sup:2', '+', '1'), 'x^2+1', 'EQW an operator ends the exponent run');
  same(typed('x', 'sup:2', '+', 'y', 'sup:3'), 'x^2+y^3', 'EQW a superscript after another term starts a new power');
  same(typed('( )', 'x', '+', '1', ')', 'sup:2'), '(x+1)^2', 'EQW a superscript after a group powers the group');
  same(typed('2', '×', 'x', 'sup:3'), '2*x^3', 'EQW a superscript powers the last factor');
  same(typed('5', '_', 'm', 'sup:2'), '5_m^2', 'EQW a superscript after a unit is its power, 5_m²');
  same(typed('5', '_', 'm', 'sup:−', 'sup:2'), '5_(m^-2)', 'EQW ⁻² after a unit is its negative power');
  same(typed('3', '0', '°'), '30_°', 'EQW a degree sign after a number is the unit, 30°');
  same(typed('2', '0', '°', 'C'), '20_°C', 'EQW °C after a number is the unit');
  assert(textOf(typed('SIN', '3', '0', '°')) === 'SIN(30._°)', 'EQW SIN(30°) takes the degree unit');
  assertThrows(() => typed('x', '°'), /not available/, 'EQW a degree sign after a name is no unit');
  same(typed('½'), '1/2', 'EQW ½ is the fraction 1/2');
  same(typed('¾', '+', '⅛'), '3/4+1/8', 'EQW fraction glyphs are fractions');
  same(typed('1', '½'), '1+1/2', 'EQW 1½ is the mixed number');
  same(typed('2', '×', '1', '½'), '2*(1+1/2)', 'EQW a mixed number binds tighter than the product before it');
  same(typed('x', '½'), 'x*(1/2)', 'EQW ½ after a name multiplies');
  same(typed('1', '½', '×', '4'), '(1+1/2)*4', 'EQW a mixed number is a factor');
  const paste = (text) => toAst(pasteText(emptyEquation(), text).root);
  assert([['x²+1', 'x^2+1'], ['x³', 'x^3'], ['X⁻¹', 'X^(-1)'], ['(a+b)²', '(a+b)^2'], ['30°', '30_°'], ['½', '1/2'], ['1½', '1+1/2'], ['5_m²', '5_m^2'], ['2·x', '2*x']]
    .every(([text, source]) => astEqual(paste(text), parseAlgebra(source))), "EQW pasting reads superscripts, fractions and degrees as a phone's keys type them");
}

{
  const source = readFileSync(new URL('../www/src/ui/equation-editor.js', import.meta.url), 'utf8');
  assert(/addEventListener\?\.\('online', \(\) => insightWorker\.retry\(\)\)/.test(source) && /retry\(\) \{\s*if \(this\.broken && typeof Worker === 'function'\) this\.broken = false;/.test(source),
    'EQW insight worker: a failed load is tried again when the phone is back online, so a slow CAS call stays off the page');
}
