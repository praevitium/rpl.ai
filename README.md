# rpl.ai

**The HP 48/49/50 RPL calculator, rebuilt for the screen in front of you.**

rpl.ai is a programmable RPL calculator that runs in any modern browser and
keeps working offline. It implements the HP 50g's User-RPL language and most
of its command set: 838 commands, exact big-integer and rational arithmetic,
units, lists, matrices, programs and directories. It swaps the 131×80 LCD
for a high-resolution stack, a real keyboard, mouse or touch screen, and the
[Giac](https://www-fourier.univ-grenoble-alpes.fr/~parisse/giac.html)
computer algebra system. Giac is the work of Bernard Parisse, who also wrote
the CAS inside the HP 49 and 50g.

**[Open rpl.ai](https://praevitium.github.io/rpl.ai/)**. There is nothing to
download, no account and no sign-up.

> [!TIP]
> **Install it as an app.** Open rpl.ai and press the green **Install**
> button in its top bar. It then opens from your home screen, dock or Start
> menu in its own window, like any other app, and works with no network.
> [How to install, browser by browser](#install-it-as-an-app).

![rpl.ai with the command reference open](screenshots/hero.png)

- **The HP 50g you know, where you can see it.** Stack, soft menus, shifted
  keys, VARS, CST, MODES, directories and `HALT`/`CONT` debugging, each
  reachable from a labelled control.
- **Keyboard first, mouse and touch friendly.** Type anywhere to enter.
  `⌘K` (Ctrl+K) searches everything, and every soft key, level and menu
  works with a click or a tap. Swipe a level sideways to drop it.
- **An equation writer that thinks with you.** Type `(x^5-1)/(x-1)` and it
  typesets as you go. Underneath, it shows the value, a plot, the
  simplification, the factorisation, the derivative, the zeros and even
  removable singularities.
- **Previews before you commit.** Hover a soft key, or hold one on a phone,
  to see what it will do to your stack, and why it would fail if it can't run.
- **Errors that explain themselves.** "SIN can't use a string." The
  offending level is outlined, one-click fixes are offered, and nothing is
  lost.
- **A tutor, not just an answer engine.** The optional assistant turns a
  physics or maths problem into steps you work through on your own stack.
  It checks each step and gives hints before it gives answers. It runs on a
  model you choose: on your own computer with Ollama, vLLM, llama.cpp or
  LM Studio, or through Ollama's cloud or a hosted provider.
- **At home on a phone.** The HP keypad, or a Minimal view with just the
  stack, ⌫ and Enter; a strip of RPL keys above the phone's keyboard;
  finger-sized controls; and a back button that closes what's open first.
- **Installable and offline.** Plain static files with no server behind
  them. Once loaded, it runs without a network.

## At a glance

| Area | What you get |
|---|---|
| **Numbers** | Exact big integers and fractions (`100 FACT` gives all 158 digits, `1/3 2/5 +` gives `11/15`; a power that would pass a million digits says Insufficient memory, as the HP does when an object won't fit), 12-digit reals, complex numbers, and binary integers in any base |
| **Algebra and calculus** | The Giac CAS behind SOLVE, FACTOR, EXPAND, PARTFRAC, DERIV, INTEG, TAYLR, SERIES, LAPLACE and ILAP, with `∫` and `∂` written inside algebraics |
| **Units** | The HP 50g's whole unit catalog with SI prefixes, CONVERT and UBASE, and units inside algebraics |
| **Linear algebra** | Vectors and matrices with DET, INV, RANK, LU, QR, SCHUR, CHOLESKY, EGV and LINSOLVE, and a matrix writer that pastes from spreadsheets |
| **Statistics** | ΣDAT and Σ+, MEAN, SDEV, LINFIT, BESTFIT and BINS, and distributions such as NDIST and UTPN |
| **Programming** | User RPL with `« »`, IF, CASE, FOR, WHILE and IFERR (typed from the HP's BRCH menu), local variables, recursion thousands of calls deep, DEFINE, directories, and HALT, SST, SST↓ and DBUG for debugging, and Pause and Stop keys for a program that runs long |
| **Plots** | FUNCTION, POLAR, PARAMETRIC, DIFFEQ, slope fields, conics, truth plots, contour maps, 3D wireframes you can turn, y-slices, parametric surfaces, complex grid maps and matrices in 3D, scatter, bar and histogram plots, with trace, zoom and PNG or SVG export |
| **Data in and out** | Copy and paste with Excel, Google Sheets and Numbers; CSV, TSV, `.xlsx`, JSON and HP `.rpl` files; LaTeX copied out and pasted in |
| **Input** | Keyboard first with `⌘K` search, the HP 50g keypad on screen, and a phone layout with its own key strip |
| **Assistant** | Optional. A model you run with Ollama, vLLM, llama.cpp or LM Studio, or a hosted one, explains, solves, writes programs and tutors, acting on your stack with one-click undo |
| **Where it runs** | Any modern browser, installable as an app, offline after the first visit, with no account; your data stays in the browser |

**Contents:** [Get started](#get-started) ·
[Five minutes with RPL](#five-minutes-with-rpl) · [Keyboard](#keyboard) ·
[On a phone](#on-a-phone) · [Tour](#tour) ·
[Set up the assistant](#set-up-the-assistant) ·
[Limitations](#limitations) · [For developers](#for-developers) ·
[Why this exists](#why-this-exists)

---

## Get started

1. **Open [praevitium.github.io/rpl.ai](https://praevitium.github.io/rpl.ai/)**
   in Chrome, Edge, Firefox or Safari, on a computer, tablet or phone.
2. **Install it (optional).** Press **Install** in the top bar, as below.
3. **Take the tour.** A short tour runs the first time and points at the
   controls your screen shows, on a phone and in Minimal view too. Replay it
   from Help › Take the tour, or from the ⋯ menu on a phone.

### Install it as an app

Press the green **Install** button at the top of rpl.ai (a download arrow on
a phone; on the smallest phones, ⋯ › Install as an app). The browser asks
you to confirm, or rpl.ai tells you where it keeps its install command:

| Browser | How to install |
|---|---|
| Chrome or Edge, on a computer or Android | Press Install and confirm, or use the install icon at the right of the address bar |
| Safari on a Mac | File › Add to Dock |
| iPhone and iPad, in any browser | Share › Add to Home Screen |
| Other Android browsers | The browser menu's Install app or Add to Home screen |
| Firefox on a computer | Firefox can't install web apps; rpl.ai works in a Firefox tab, offline included |

The installed app has no Install button, and in Chrome neither does a
browser tab once the app is installed.

After the first visit, rpl.ai runs offline. When you are online it checks
for a new version, and an installed copy offers to reload when one is
ready. An update downloads only the files that changed since the copy
you have; the rest, the algebra engine among them, are kept.

Your stack, variables and settings stay in this browser on this device.
Nothing is uploaded. Two windows of the same browser share them and stay in
step. What you were doing stays too, as the HP keeps it through power-off: a
phone that drops the page while another app has the screen gives back, at
the next start, the line you were typing with its cursor, the formula or
matrix you were writing, the level or variable you were editing (when it
has not changed meanwhile), the lines you had entered (for the History
drawer and the held Enter), the soft keys' menu with its folder and page,
the formulas on the plot with their window, the table's start and step, and
the last steps UNDO takes back with what LASTARG brings back (only to the
state they were kept with), and the assistant's conversation (its replies
and your questions, without the cards of what it ran; ✱ New starts afresh).
A program's `INPUT` answer is not kept. A program that was halted, waiting
at a dialog or running when the page went cannot be brought back, because
its place in the program is not kept; the next start says so in a note
naming it, with Undo, and Run again, which takes the run back and enters its
line again. A program that was running gets Run again alone, when nothing
was saved since it began. To move all of this to another browser or keep a
copy, use Back up everything in the Variables drawer's ⋯ menu, and Restore
from a backup file on the other side.

### Five minutes with RPL

RPL puts the numbers first and the operation last. Each value goes on the
**stack**, and a command takes its arguments from the bottom of it.

- **Arithmetic.** Type `24` Enter `15`, then press × on the keypad for
  `360`: as on the HP, the key enters 15 and multiplies at once. Typed on a
  keyboard, `*` is just text, so a whole line works too: `2 3 + 4 *` Enter
  gives `20`. Fractions stay exact: `1/3 2/5 +` gives `11/15`. So do roots,
  as in the HP's exact mode: `8 √` gives `2√2`, and `27 2/3 ^` gives `9`.
  Roots work out against each other: `2 √ SQ` is `2`, `2 √ 3 √ *` is `√6`,
  and `'√12' EVAL` is `2√3`.
  Trig functions give their closed forms at multiples of 30° and 45°: `30 SIN`
  in DEG is `1/2`, `π 4 / COS` is `√2/2`, and `1 ASIN` in RAD is `π/2`.
  D→R and R→D stay exact too: `90 D→R` is `π/2` and `π/2` R→D is 90.
- **Algebra.** Push `` `X^2-4` `` and run `FACTOR` for `(X−2)(X+2)`, or
  `` `X^2-5*X+6=0` `X` SOLVE `` for `{ X=2 X=3 }`; an algebraic level's
  menu offers Expand (EXPAND), Factor (FACTOR), Solve for each of its
  first three unknowns (SOLVE), and Differentiate by (DERIV) and Integrate
  by (RISCH) its main variable too: the CAS variable, else x, t or θ, else
  the first name. A list offers Sort (SORT) only when SORT can order it. The ` key stands in for
  the HP's ' key, and the command line reads apostrophes too: `'X^2-4'`
  is the same object. EVAL gathers like terms and factors: `'X+X+1+2'` gives
  `2*X+3` and `'X*X/X^3'` gives `1/X`. A command written as a call, as the
  AUR's examples have it, runs on its arguments when the formula is
  evaluated: `'FACTOR(X^2+5*X+6)' EVAL` gives `(X+2)*(X+3)`,
  `'DIV2(X^2+X+1,2*X+4)' EVAL` gives the list `{ 1/2*X-1/2 3 }` of its two
  results, and a call the command cannot work out, `'COMB(N,2)'` with N
  unknown, stays as it was, while a call on values alone says what the
  command says, as in RPN: `'[1,2]*[3,4,5]' EVAL` is Invalid dimension.
  Or press `⌘E`, type `x^2-5x+6=0`, and click the Solve card.
  `` `EXP(X)` `X` 3 TAYLR `` gives the Taylor polynomial
  `1+X+1/2*X^2+1/6*X^3`, SERIES expands around any point with the limit and
  remainder, and ZEROS lists the roots on their own. `` `X^2-1` TABVAR ``
  gives the variation table, `-∞ ↓ -1 ↑ ∞`, from the signs of the
  derivative, STURM gives a polynomial's Sturm sequences, and TRIG turns
  `EXP(i*X)` into `COS(X)+i*SIN(X)`. SOLVEVX solves for the
  current variable or its capital X, or the only one there is: `` `T^2=9` SOLVEVX `` gives
  `{ T=-3 T=3 }`, and DERVX and INTVX pick the same way, so `` `A*X^2` INTVX `` gives `A*X^3/3`. Both solvers take a list of equations too and solve each
  one. FACTOR, EXPAND, DERIV, LIMIT, TAYLR, LAPLACE and the other CAS
  commands that take one expression take a list of them as well, nested
  lists included, and work element by element:
  `` { `X^2-1` `X^2-4` } FACTOR `` gives `{ (X-1)*(X+1) (X-2)*(X+2) }`. `ASSUME` tells the CAS what a name may be: after `` `K>0` ASSUME ``
  the integral of `EXP(-K*T)` from 0 to ∞ is `1/K`, and after
  `` `Z≥0` ASSUME `` the roots of `Z^2=4` are just `Z=2`. UNASSUME forgets
  it, ADDTOREAL keeps just that the name is real, and the assumptions are
  saved with the calculator. `ROOT` finds a root numerically from a guess:
  `` `COS(X)=X` `X` 1 ROOT `` gives 0.739085133215 and stores it in X, and a
  program can stand in for the expression. A formula's menu has Solve
  numerically… (its SOLVR soft key too), the HP's Solve equation form: a box
  for each name in the formula, holding the variable of that name. Type
  the names you know and tap Solve beside the one to find; it searches from
  the number in its own box, so another number there can find another root,
  and it says whether it found a zero. Tap a name to put its value on the
  stack. Command search opens the form on level 1, or on EQ. The Equation
  Library's Solve (find it in command search as Equation Library) opens a
  set in the same form with its constants filled in: Solve beside a name
  finds it from the boxes that hold values, going through the set's other
  equations for what it needs on the way, as `MROOT` does. With a list of equations in
  EQ, `MSOLVR` puts up the HP's multiple-equation solver, a key for each
  variable: the key stores level 1 in it and marks it known, ⇦ solves for
  it and ⇨ recalls it. `MROOT` solves one equation at a time, each left
  with a single unknown, so with `` { `V=V0+A*T` `X=V0*T+A*T^2/2` } `` in
  EQ and V0, A and X known, `` `V` MROOT `` finds T on the way to V.
  `COLLECT` factors over the integers only, so `` `X^2-2` `` stays whole
  where FACTOR splits it with √2. The where operator `|` (↱9) puts values
  in without the CAS and simplifies nothing:
  `` `X^2+Y` { X 2 Y 3 } | `` gives `2^2+3`, which
  EVAL makes 7. It can sit inside an algebraic too, as the AUR writes
  it: EVAL or →NUM makes `` `X+1|(X=2)` `` 3, and a CAS command puts
  the values in first. The CAS menu opens on folders after the HP's CAS menus:
  ALG (COLLECT, EXPAND, FACTOR, LNCOLLECT, LIN, PARTFRAC, SOLVE, SUBST,
  TEXPAND), CALC, S.SLV, TRIG and EXP&LN. TRIGCOS, TRIGSIN and TRIGTAN
  rewrite with SIN²+COS²=1: `` `SIN(X)^2` TRIGTAN `` gives
  `TAN(X)^2/(TAN(X)^2+1)`.
- **Money.** `TVMROOT` solves the HP's time-value-of-money variables N,
  I%YR, PV, PMT and FV for the one named. With 360 in `N`, 6.5 in `I%YR`,
  200000 in `PV`, 0 in `FV` and 12 in `PYR`, `` `PMT` TVMROOT `` gives
  -1264.13604699, the monthly payment, and stores it in PMT. `TVMBEG` and
  `TVMEND` put the payments at each period's start or end (flag -14), and
  `12 AMORT` splits the first twelve payments into principal and interest
  and gives the balance left. The TVM menu holds all four, and a key for
  each variable stores level 1 in it; ⇦ solves for it and ⇨ recalls it.
- **Statistics.** `[ 1 2.1 ] Σ+` adds a point to ΣDAT, and `STOΣ` stores a
  whole matrix there. As on the HP, the statistics commands read only ΣDAT,
  never an array on level 1. After the points
  (1, 2.1), (2, 3.9), (3, 6.2) and (4, 7.8), `LR` gives the intercept 0.15
  and slope 1.94, and `5 PREDY` gives 9.85. `SCATRPLOT` plots the points,
  the XCOL column against the YCOL column, and `BARPLOT` and `HISTPLOT` the
  XCOL column. The STAT menu opens on the HP's folders: DATA (EDIT, Σ+, Σ-,
  CLΣ), ΣPAR, 1VAR, PLOT, FIT and SUMS. DATA's EDIT key opens ΣDAT as a
  table in the matrix writer, one point to a row, and a range copied from a
  spreadsheet pastes into it whole; Enter stores it back as ΣDAT and says
  how many points it holds. With no data yet the writer opens empty, and a
  reload while you copy the range from another app brings it back.
  Once ΣDAT exists, `3 1 7 Σ+` adds a point from separate numbers, the
  quickest way on a phone. The Σ+, Σ-, CLΣ and STOΣ keys say how many points
  ΣDAT holds, and a statistics command run with an array on the stack but no
  ΣDAT offers to store it there. The PROB menu has the HP's keys in its
  order, `COMB` `PERM` `!` `RAND` `RDZ`, then the upper-tail distributions
  `UTPC` `UTPF` `UTPN` `UTPT` and `NDIST`, to 12 digits:
  `0 1 1.96 UTPN` gives 2.49978951482E-2.
- **Integers and polynomials.** Integers are exact at any size, so
  `2 64 ^ NEXTPRIME` gives 18446744073709551629. The INTGR menu opens on the
  HP's ARITH folders, INTEG and MODUL, then DIVIS, FACTORS and PROPFRAC;
  opening MODUL says the modulus its commands use (13 until `MODSTO` sets
  another), and its MODSTO key says the new one.
  `PROOT`, `PCOEF` and `PEVAL` take the HP's arrays:
  `[ 2 -3 4 -5 ] PCOEF` gives `[ 1 2 -25 -26 120 ]`. `DIV2`, `EGCD` and
  `ABCUV` are IDIV2, IEGCD and IABCUV for polynomials:
  `` `X^2+1` `X-1` EGCD `` gives 2, 1 and `-X-1`.
- **Bases.** `#FFh` is a binary integer; `HEX`, `DEC`, `OCT` and `BIN` show
  them in another base, and `8 STWS` sets the word size, so `#81h RL` gives
  `#3h`. The BASE menu holds them as the HP's does, with folders for
  LOGIC (AND, OR, XOR, NOT), BIT (RL, SL, ASR, SR, RR) and BYTE (RLB, SLB,
  SRB, RRB). A mode key there or in any menu (HEX, DEG, RECT, CMPLX) shows a mark
  while its mode is on, and on a phone the modes summary names the base,
  polar coordinates and complex mode whenever they aren't the defaults.
- **Complex numbers.** `(3,4)` is 3+4i and `(2,∠1.5)` is typed in polar
  form; `CYLIN` shows them that way. The CMPLX menu leads with the HP's
  RE IM C→R R→C ABS ARG, then SIGN NEG CONJ, then the coordinate modes, and
  an integer power is exact, so `(1,1) 2 ^` gives `(0, 2)`. LN and LOG of a
  negative real give its principal complex value with CMPLX on or off, as on
  the HP: `-1. LN` gives `(0, 3.14159265359)`. The TRIG menu opens on the
  HP's HYP folder: SINH ASINH COSH ACOSH TANH ATANH, then EXPM and LNP1.
  The imaginary unit works in a formula: `'3+4*i' →NUM` gives `(3, 4)`,
  `'ABS(3+4*i)' →NUM` gives 5, and APPROX does the same on EVAL, as `π` and
  `e` fold to their numbers; EXACT EVAL keeps `i` as it is. →NUM and APPROX
  work out a formula whose value is not real as the commands do: `'SQRT(-4)'
  →NUM` gives `(0, 2)`, `'LN(-1)'` `(0, 3.14159265359)` and `'(-8)^(1/3)'`
  `(1, 1.73205080757)`, while EXACT EVAL keeps them as they are.
- **Matrices.** `[[ 2 1 ][ 1 3 ]] DET` gives 5, `INV`, `EGV` and `LU` work
  on it, and `→NUM` gives every entry its number. In exact mode an integer
  matrix inverts and row-reduces to fractions, as on the HP:
  `[[ 1 2 ][ 3 4 ]] INV` gives `[[ -2 1 ][ 3/2 -1/2 ]]`, RANK counts
  exactly, and a matrix level's menu offers Row reduce (RREF). INV, RREF
  and RANK take complex entries too. Entries can be
  symbolic: `[[ X 1 ][ 2 Y ]] INV` is exact, and `/`, RREF, RANK, LU,
  CHARPOL, JORDAN and ABS work on such a matrix too; `EVAL` puts stored
  values into its entries, and SUBST, `|`, DERIV, ∫, EXPAND, SIMPLIFY,
  FACTOR and the other CAS rewrites work entry by entry. DERIV by a vector
  of variables gives the gradient, `'X^2*Y' [ X Y ] DERIV` giving
  `[ 2*X*Y X^2 ]`, and a vector of functions with it the Jacobian. The MATRIX menu opens as
  the HP's MTH MATR does, on MAKE, NORM, FACTR, COL and ROW folders and
  then LSQ. A matrix level's ⋯ menu has Inverse, Determinant,
  Eigenvalues and Eigenvectors when it is square, and Transpose. In CYLIN and SPHERE modes `→V2`, `→V3` and `V→`
  take and give a vector's polar parts, as on the HP: `2 90 →V2` in DEG is
  `[ 2 ∠90 ]`. The VECTOR menu holds the HP's MTH VECTR keys, `ABS`, `DOT`,
  `CROSS`, `V→`, `→V2` and `→V3`, then the RECT, CYLIN and SPHERE modes.
  A stored vector, matrix or list is read and changed one entry at a time as
  on the HP: with `[[ 1 2 ][ 3 4 ]]` in `M`, `'M(2,1)' EVAL` gives 3 and
  `9 'M(1,2)' STO` replaces that entry, `A(3)` does the same for a vector or
  list, and a local variable works as the index, so a FOR loop can read and
  store every entry. A stored complex number, list, vector or matrix works
  in an algebraic too, as on the HP: with `[[ 1 2 ][ 3 4 ]]` in `A`,
  `'A*A' EVAL` gives `[[ 7 10 ][ 15 22 ]]` and `'DET(A)' EVAL` gives -2,
  and a product the sizes do not allow reports its error. A matrix, vector
  or list can be written inside a call's parentheses: `'DET([[1,2],[3,4]])'
  EVAL` gives -2, `'DOT([1,2],[3,4])' EVAL` 11, `'SIZE({1,2,3})' EVAL` 3, and
  operators between two of them are the commands' own,
  `'DET([[1,2],[3,4]]*[[0,1],[1,0]])' EVAL` giving 2. One can stand beside an
  operator too, as a number does: `'[[1,2],[3,4]]*[[5],[6]]' EVAL` gives
  `[[ 17 ][ 39 ]]` and `'[1,2,3]*2' EVAL` gives `[ 2 4 6 ]`, while a quoted
  array on its own, `'[1,2]'`, is still a name. A square matrix to
  a negative whole power is the power of its inverse, as a TI's `[A]^-1`
  is: `[[ 1 2 ][ 3 4 ]] -1 ^` is `[[ -2 1 ][ 3/2 -1/2 ]]`, `'A^-2' EVAL`
  squares the inverse of a stored `A`, and a singular matrix says Infinite
  result. EGV and EGVL give an eigenvalue the CAS cannot write in closed
  form, such as the roots of a cubic, as a number; a matrix of decimals or
  complex numbers, or any matrix in APPROX mode, is solved without the CAS,
  a complex eigenvalue then being a complex number. ROW+, COL+, ROW-, COL-,
  RSWP and CSWP take a vector as well as a matrix, RDM drops or zero-fills
  entries to the new size, TRN, RDM and CON take a variable name and store
  the result in it, RND and TRNC round a vector or matrix entry by entry, and
  SUB and REPL take a matrix's places as `{ row column }`.
- **Lists and strings.** `{ 10 20 30 } 2 GET` gives 20,
  `{ 1 2 3 } « SQ » MAP` gives `{ 1 4 9 }`, a list inside the list is mapped
  item by item (`{ 1 2 { 3 4 } } « SQ » MAP` gives `{ 1 4 { 9 16 } }`), and
  `"HELLO" 2 3 SUB` gives `"EL"`. The LIST menu opens on the HP's folders:
  ELEM and PROC from its PRG LIST menu and CHARS, its string commands, then
  OBJ→, →LIST, SUB and REPL. A list's level menu offers Sort (SORT), Reverse
  (REVLIST) and Sum (ΣLIST), a string's offers Run its text (STR→), so
  `"1 2 +"` gives 3, a vector's offers Length (ABS), a tagged object's Drop
  the tag (DTAG), a unit object's Drop the unit (UVAL) and a binary
  integer's To a real number (B→R), also on its soft keys, and a quoted name's Recall its
  value (RCL), on level 1 Store level 2 in it (STO) and, for a variable
  in this folder, Purge its variable (PURGE). A list, array, complex
  number, tagged or unit object, program or algebraic offers Take apart
  (OBJ→), on its soft keys too. Each level menu names the
  kind of object it acts on, and on a phone its rows wrap rather than cut
  a command name short. Its Store in a variable… box, like the Variables
  drawer's New folder and Backups boxes, takes the names STO takes,
  quotes optional, and says under the field why it refuses one; Rename
  keeps a refused name in its field to correct. A menu taller than the
  window, a formula's for one, fades at the edge that has more rows.
  `→STR` writes a number in the display format, as on the HP, so
  `2 FIX "Total: " 12.3456 →STR +` gives `"Total: 12.35"`, and a string
  at level 1 shows whole, line breaks included. A string holds any Unicode
  text, not only the HP's 256 characters, and counts an emoji from a phone
  keyboard as one character: `"😀a" SIZE` is 2, `"😀a" 1 1 SUB` is
  `"😀"`, and the keypad's ◀ ▶ and ⌫ step over it whole.
- **Programs.** `` « DUP * » `SQUARE` STO `` stores a program; `5 SQUARE`
  then gives `25`, and SQUARE appears on the VARS menu. A stored program
  runs by name like a built-in. Built-in names such as `SQ` are reserved.
- **Local variables.** `« 2 3 → a b « a b + a b * » » EVAL` leaves `5` and
  `6`. `{ ←A '←B=2' } LOCAL` makes ← variables, 0 or the value after `=`,
  that last, from line to line, until `UNBIND` gives them back as
  `{ '←B=2' '←A=0' }`.
- **Errors in programs.** `« IFERR 1 0 / THEN ERRN END » EVAL` traps the
  error and gives `#773d`, the HP's `#305h` for Infinite result, as the
  common errors all carry the HP's numbers; `"Disk full" DOERR` raises a
  program's own, shown as its banner's title. The LOGIC menu follows the HP's PRG TEST pages:
  `== ≠ < > ≤ ≥`, then AND OR XOR NOT SAME TYPE, then the flag tests.
- **User functions.** `'F(X)=X^2+1' DEFINE` stores `« → X 'X^2+1' »` in F, as
  on the HP 50g. Then `'F(3)' EVAL` gives `10`, `'F(A+1)' EVAL` gives
  `(A+1)^2+1`, and `'F(X)'` plots. Any stored program can be called this way
  inside an algebraic. IFTE picks a branch inside an algebraic too, so a
  function can call itself: `'R(N)=IFTE(N<=1,1,N*R(N-1))' DEFINE` then
  `'R(10)' EVAL` gives `3628800`. Tests combine with AND, OR, XOR and NOT:
  `'X>1 AND X<5'` is an algebraic, and `'X^2>4' 'X' SOLVE` gives
  `{ X<-2 X>2 }`. A definite integral is written as on the HP,
  `'∫(0,1,X^2,X)'`, and a derivative as `'∂X(X^2)'`; EVAL asks the CAS for
  them and →NUM works the integral out numerically. A sum is too,
  `'Σ(k=1,10,k^2)'`, or Σ builds it from the index, its limits and the
  summand: `'k' 1 10 'k^2' Σ` gives `385`, and `'N' 1 5 'A^N' Σ` the sum in
  closed form.
- **Units.** `100_km 2_h /` gives `50._km/h`; then `1_m/s CONVERT` gives
  `13.8888888889_m/s`. SI prefixes work on SI units (`5_kJ`, `1_MHz`,
  `3_uA`), and a bare `°C` or `°F` converts as a thermometer reading:
  `100_°C 1_°F CONVERT` gives `212._°F`. Units keep the order they were
  written in, as on the HP: `5_N 2_m *` gives `10._N*m`, and
  `3_ft*lbf 1_N*m CONVERT` gives `4.06745384499_N*m`. The UNITS menu
  groups the units as on the HP 50g (LENG, AREA, VOL, TIME, SPEED, MASS,
  FORCE, ENRG, POWR, PRESS, TEMP, ELEC, ANGL, LIGHT, RAD, VISC), with a key
  for each. A unit key multiplies level 1 by the unit, ↰ converts level 1
  to it and ↱ divides by it, so `5` ft then ↰ m gives `1.524_m`; a finger
  held on the key offers both. SIN, COS and TAN take an angle unit, which
  overrides the angle mode: `30_° SIN` gives `0.5` whatever DEG, RAD or GRD
  says. CONST knows the 39 constants of the HP's Constants Library by name,
  in their units and with CODATA 2018 values: `'c' CONST` gives
  `299792458._m/s`, and with flag -61 set it gives the number alone. CONLIB
  (a key in the UNITS menu) lists them all with what each is and its value,
  and a tap puts one on the stack, as the HP's library does. MOLWT gives a
  formula's molar mass: `"Ca(OH)2" MOLWT` gives `74.09268_g/mol`, from
  standard atomic weights (the HP writes the unit g/gmol). Units
  work inside algebraics too, with a compound unit in
  parentheses: store `2_s` in `T` and `'9.81_(m/s^2)*T^2/2' EVAL` gives
  `19.62_m`. In the equation writer, `_` after a number starts its unit, and
  the UNITS menu keys type their unit after the number too: pick a menu from
  the menu bar while a writer is open and it takes the writer's place until
  you pick EQW or MTRW again.
- **The stack.** Click a level to select it; its actions appear on the row
  and in the menu bar. Double-click, or double-tap on a phone, edits it in the right writer. Right-click
  a level, or hold a finger on it, for its menu. Drag rows
  to reorder them. A program opens for editing laid out over lines, each
  structure (IF, CASE, FOR, WHILE and the rest) starting a line and nested
  programs indented, with room for it to show.

### Keyboard

On Windows and Linux, ⌘ is Ctrl and ⌥ is Alt.

| Keys | Does |
|---|---|
| `⌘K` | Search commands, settings, variables and help |
| `⌘E` · `⇧⌘M` | Equation writer · Matrix writer (press again to carry it to the command line); `⌘A` in the equation writer selects the whole formula for `⌘C` or `⌘X` |
| `⌘I` | Ask the assistant (or start a line with `?`) |
| `F1`–`F6` · PgUp/PgDn | Soft keys · menu pages |
| `↑` · `↓` on an empty line | Select level 1 · edit level 1 |
| Enter · `→` on an empty line | DUP · SWAP |
| `⌘C` on an empty line | Copy level 1, ready to paste into a spreadsheet (text you have selected copies as text) |
| With a level selected | `↑` `↓` move the selection · Home · End go to the top level · level 1 · `⌘↑` `⌘↓` move the level · Enter edits · ⇧Enter copies it into the command line (ECHO) · Space shows it full size (VIEW) · ⌫ drops · `⌘C` copies · `⌘D` picks · the menu key or Shift+F10 opens its menu, where a typed letter jumps to the next item starting with it |
| On a variable in the Variables drawer | Enter runs it or puts it on the stack · ⇧Enter stores level 1 in it · ⌥Enter recalls it, as the HP's shifted VAR keys do · Delete purges it (PURGE, with Undo); a folder with something in it offers Delete with its items (PGDIR) in its ⋯ menu |
| On a row in a drawer list | `↑` `↓` Home End move between rows · Delete removes a History entry · in a menu, Home and End go to the first and last item |
| On the tools rail or a drawer's tabs | The arrow keys, Home and End move between the buttons; Enter opens one |
| `⌘Z` · `⇧⌘Z` | Undo · redo (text when the line has text, otherwise the stack) |
| `⌘\` · `⌘;` · `⇧⌘F` | Tools drawer · keypad · Minimal view |
| `⌘,` · `⌘/` | Settings · every shortcut, grouped by where it applies |
| Tab | Complete a command or variable name; next box or next cell in the writers |
| `↑` · `↓` with completions showing | Put the next or previous completion in the line, so Enter runs it; Esc puts back what you typed |
| Enter in the matrix writer | Stores the cell and moves on, as the HP's ENTER (down the column with GO↓ on); on a cell you haven't typed in it pushes the matrix, so `1` Enter `2` Enter Enter enters `[[ 1 2 ]]` · ⇧Enter next row · `⌘Enter` pushes the matrix from any cell · Esc puts back the cell you are typing · `⌘Home` `⌘End` first and last cell |
| Esc | Close, dismiss, cancel with Undo, or deselect, in the same order as a phone's back button (an error, a writer, a drawer over the stack, an edit, then the selection), and then clear the line; in the drawer, out of it to the command line, closing a drawer over the stack and leaving the line as it was |

Hold ⌥ (Alt) to see each keypad key's keyboard shortcut.

### On a phone

| HP keypad | Minimal view |
|:---:|:---:|
| ![rpl.ai on a phone](screenshots/phone.png) | ![Minimal view on a phone, with a level's actions open](screenshots/phone-minimal.png) |

- The on-screen keypad has the HP 50g's layout, shift keys included, and
  its keys work like the HP's: with `4` on the command line, + or SIN enters
  it and runs at once. Inside a quote, string, program, list or unit they
  type. While the keypad shows, it does the typing and the phone's
  keyboard stays down; hide the keypad to type with the phone's keyboard.
  Letters typed on either bring up the completion list: tap a name to
  finish it, or hold a finger on a command to read its reference, whose
  Insert replaces the letters typed. After a number's `_` it lists units:
  `9.8_k` offers km, kg, kN and the rest. A phone keyboard keeps `_` a page
  away, so letters typed straight after the number do too: `9.8kg` offers
  `_kg`, and a tap gives `9.8_kg`. Nor has it μ, Å, Ω or °, so a unit
  holding one is found spelled out: `10ohm` offers `_Ω`, and `degC`, `um`
  and `angstrom` offer °C, μm and Å. Inside a program the names a `→`
  or a `FOR` binds come first: `« → rate time « r` offers rate. `if`,
  `for`, `start`, `do`, `while`, `case` and `iferr` offer the BRCH menu's
  structures whole, `IF … THEN … ELSE … END` and the rest, and a tap types
  one with the cursor after its first word, inside a program opened with
  `«` or a phone keyboard's `<<`. Where the keyboard leaves room for only
  a row or two, the list fades at the edge that has more.
  The digit keys' shifts open the HP 50g's menus and leave the command
  line as it is: ↰7 S.SLV, ↰8 EXP&LN, ↰9 TRIG, ↰4 CALC and ↱4 ALG open
  those CAS folders, ↱8 TVM (the HP's FINANCE), ↰5 MATRX, ↱5 STAT,
  ↱6 UNITS, ↰1 ARITH and ↱1 CMPLX their menus; ↰2 DEF runs DEFINE and
  ↱ON is OFF. ↱9 keeps the where operator `|`. On a narrow keypad the
  shift labels shrink together until every key's pair fits.
  For more of the stack, choose Compact keypad from the ⋯ menu (or Keypad
  in Settings): five rows of the keys an RPN session reaches for most,
  with SWAP, DROP and UNDO beside the digits, SIN, COS and TAN on the
  shifted 7, 8 and 9, the menus of 4, 5, 6, 1 and 2 (the crowded 5 and 1
  keep only their ↰ ones), and under α the whole pad running a to z. Its keys
  name their shifts in landscape too. A window too short for the full
  keypad to leave two stack levels (under about 576 px tall, as in split
  screen, or 840 px with a writer open) uses the compact keypad on its own,
  and the full one comes back when it grows or the writer closes; the
  setting stays Full. A phone held sideways, from 520 px
  wide, keeps the keypad beside the stack.
  The command menus' soft keys do the same; the catalog types. A
  variable's key types its name inside a program, list or quote, and in a
  program ⇦ and ⇨ type a STO or RCL of it, as on the HP; a finger held on
  the key offers both, on a bare line too (store level 1 in it, or recall
  it without running). So does a CST
  key, whose command (such as SIN) runs on a bare line, and in a program
  the UNITS keys type `1_m *`, `1_m CONVERT` (⇦) or `1_m /` (⇨), or attach
  the unit to the number you are typing; with no shift key to hand, hold a
  finger on a unit key for its ⇦ and ⇨ forms. The MODES keys type their command
  there too (`DEG`, `FIX`, `HEX`) rather than changing the mode. A program
  can put up its own keys, as on the HP: `{ SIN COS } MENU` stores the list
  in CST and shows it, `TMENU` shows one without storing it, and `0 MENU`
  brings back the menu before (the HP's other menu numbers are not taken).
  `34 37 MENUXY` puts up the HP's numbered CAS commands 34 to 37 (ATAN2S,
  ASIN2T, ASIN2C and ACOS2S) the same way, and `REWRITE` the CAS's
  rewriting commands.
  An item can be `{ "label" object }` or `{ "label" { object ⇦object
  ⇨object } }`, as on the HP; a finger held on the key offers the shifted
  objects, or for a plain key Type and Recall (the ⇦ and ⇨ a hidden
  keypad has no keys for), Move left and Move right to order the menu,
  and Remove from my menu for any key. A command's page in the Catalog,
  and a variable's ⋯ menu in the Variables drawer, have an Add to my menu
  button that puts the command or the variable in CST (it reads Remove
  from my menu once it is there), so a phone needs no `{ SIN COS } 'CST'
  STO`; the note that follows has a Show button that opens the menu, and
  Undo takes any of it back.
  The user keyboard is the HP's too: `« 2 * » 53.1 ASN` gives the SIN key
  a program, `STOKEYS` assigns a list of pairs, `RCLKEYS` lists them and
  `DELKEYS` removes them, keys numbered rc.p as on the 50g (row, column,
  shift). ⇨USER (↰α) turns USER mode on for the next key (1USR), a second
  press locks it and a third ends it (with flag -61 set the first press
  locks it); `-62 SF` does the same from a program. In USER mode an
  assigned key, a soft key included, runs its object as a CST key does;
  the others keep their action, unless `S DELKEYS` has taken it (ON always
  keeps its own). The assignments are saved with the stack.
  `53.1 KEYEVAL` presses a key from a program once the program has
  finished: a positive number goes through the user keyboard, a negative
  one to the standard key.
- Tap a stack level for its actions, on a line under it so they never cover
  the value: Edit, View, Pick (DUP on level 1), Roll above level 1 (SWAP on level 2), Conv for
  a value with units (from 360 px wide), Drop, and ⋯
  (or hold a finger on the level) for EVAL, →NUM, copy, share, store (its field lists the directory's variables as chips, so a name already there is a tap away) and the rest (and, for a program, Debug; for a value
  with units, Convert to…, which lists the value in every unit of the UNITS
  menu with the same dimensions, `254._cm`, `100._in`, `2.54_m`…, and runs
  CONVERT on the one you tap; the level's soft keys have it as CONV). View is the HP
  interactive stack's VIEW, which shows the level full size (a long number
  in full, a long list wrapped to the screen, a formula or matrix that scrolls both ways; pinch or double-tap to zoom) with Edit, Copy and
  Share under it and ▲ ▼ beside its title, which step to the level above or below and move the stack's
  pointer with them, as the HP's arrows do, and `SCROLL` shows level 1 the same way from a program; on a screen under 320 px wide (360 for a formula or a list of them, which
  adds Plot) it waits in ⋯; at any width it is on the first page of the level's soft keys, beside EDIT. ⋯ also has →LIST, DUPN, DRPN
  and KEEP for levels 1 to the one you tapped (DUPN and DRPN above level 1), and LEVEL to push its number, and the HP's INFO notes what the level holds, its TYPE and its size by BYTES (both also on the level's soft keys). Swipe a level left or right to drop it; the
  toast's Undo brings it back. Drag a level up or down by its number to move it onto
  another, as the HP's ROLL and ROLLD do (held near the top or bottom edge, the stack scrolls), or onto the command line to copy it there, as ECHO does. With a writer open, ECHO and the drop put the level in the formula at its caret, or in the focused matrix cell; dropped on a cell, the level takes that cell's place. Dropped on a variable's soft key, the level is stored there, as ↰ and the key store level 1. Share sends the value with a link; opening
  the link starts rpl.ai with the value on the command line, where nothing
  runs until you press Enter. Share levels 1–n, in the ⋯ of a deeper level,
  sends them one to a line, deepest first, so Enter on the other end
  rebuilds the stack. On Android the installed app is also in other
  apps' Share menus: text or an rpl.ai link shared to it lands on the
  command line the same way, however long, so a column of numbers from a
  note goes onto the stack with one Enter. Hold the installed app's icon for shortcuts
  straight to the equation writer, the matrix writer, Variables or command
  search (Android, and Chrome or Edge on a computer).
  A level too wide for the screen, such as a long formula or matrix once
  it has shrunk to three quarters of its size, fades at the edge it
  continues past; drag it sideways to read the rest, or swipe its level
  number to drop it. Wide math, tables and code in the assistant's replies
  fade and scroll sideways the same way. A tagged value with a long tag shortens the tag, not
  the value: `Total pri…: 123.456`. A number too wide for its line wraps
  rather than lose its exponent or last digits, breaking before the
  exponent first, and a whole number or fraction with a part of 120 digits
  or more shows that part's first 36 and last 12 with how many it has,
  `402387260077…000000000000` over `2,568 digits` for `1000 FACT`; tap the
  count, or select the level and VIEW it, to see every digit.
  Above level 1, as on the HP, a long list keeps to one
  line, and so does a matrix of more than three rows, in its typed form;
  tap the level, or VIEW it, to see it whole. The stack fades the same way at its top while a level
  runs above it, under a pill that counts the levels wholly above; tap it to go to the top. Both
  step aside for a selected level, which shows whole with its actions
  whenever it fits, and stays in view when you turn the phone or the
  keyboard comes up. A deep
  stack draws the 50 levels nearest level 1, and a command redraws only the
  levels it changed, so it stays quick at any depth; a row at the top shows
  50 more. On a phone the
  command line wraps a long line rather than scrolling it out of sight, and
  in minimal view an amber pencil on the status line (with the level number
  for a stack level) says a level or variable is being edited, so Enter
  puts it back; tap the pencil to cancel. In the other views, and in minimal view
  with the keyboard up, the command line itself takes an amber outline while
  it edits, in the Classic theme too. Curly quotes, typed with an
  iPhone's smart punctuation or pasted from Notes or a messaging app, read
  as the HP's straight ones, and ×, ÷, − and · from a phone's symbol keys as
  *, / and -. So do the dashes, dots and slashes of pasted text (— ‐ ∗ ∙ ⁄),
  „Hi“ quotes, ′ for an apostrophe, º or ˚ for the degree sign, ∑ and ∆ for Σ
  and Δ, the full-width forms of an East Asian keyboard and Arabic-Indic
  digits, and a zero-width space ends a word as a space does, in the
  equation writer too. Its
  long-press keys read as the HP would write them too: `5²`
  gives 25 (`2¹⁰` 1024, SQ or n ^ applied to what came before) and `'X²+1'`
  is `X^2+1`, `½` is the exact fraction 1/2 and `1½` the mixed number 3/2,
  and `30°` or `20°C` is the angle or temperature unit, `30_°`. The equation
  writer reads the same keys: `x³`, `x¹⁰` and `x⁻¹` are powers (a run of
  superscripts is one exponent), `½` a fraction, `1½` a mixed number and
  `30°` the angle, and text pasted into it reads them too. A phone
  keyboard has no →, ≤, ≥ or ≠ either: type `->`, `<=`,
  `>=`, `!=` or `<>` and a program keeps them as the HP writes them, `->STR` as
  `→STR`, and the completion list offers `→STR` for `->S`. Nor has it π,
  ∞, Σ, ∫, √ or ∂: spell them, `pi`, `inf`, `sum`, `integral`, `sqrt` or
  `deriv`, and the list offers the HP's sign; inside a command's name
  too, so `clsigma` offers CLΣ, `deltalist` ΔLIST and `->qpi` →Qπ. A command typed in lower
  case, as a phone keyboard leaves it, runs as the HP's, and a banner
  names it the HP's way: `"hi" sin` reads "SIN can't use a string." with
  the SIN reference. A line typed the way other
  calculators take it, `2^10` or `e^2`, is no RPL, as on the HP; its
  banner's Evaluate as a formula runs it quoted with EVAL, and the cursor
  waits at `^10`, where the line broke, as on the HP. `2+3` and `10-4` are
  two numbers each, as on the HP, so a note says how the line was read and
  offers the same key. A function called with brackets, `sin(30)`, a
  number in brackets, `(1)+4`, and a formula typed with spaces, `3 + 4`,
  run word by word, as on the HP (SIN and then the complex number (30, 0);
  the complex number (1, 0) and 4; a + with one number to take); the
  Too few arguments banner and a note offer them as a formula too, and the
  first time one of those keys is used a note offers Algebraic entry
  (Settings › Calculator), which works such a line out on Enter. A `#ff`
  typed in DEC reads in decimal, as on the HP, and its banner's Read as hex
  runs the line with `#ffh`.
- ⌫ and Enter sit beside the command line, finger-sized. ⌫ deletes a
  character or the selected text, and leaves the stack alone on an empty
  line. Hold ⌫, there or on the keypad, to clear the whole line; Undo in
  the note that appears brings it back. Hold Enter beside the line to pick
  one of the last four lines you entered, as the HP's CMD offers, each
  shown whole up to four rows: it goes back on an empty line, or into the
  line you are typing. Hold one of the
  keypad's arrows and it repeats, as the HP's cursor keys do: along a long
  line, through a formula or matrix, or up and down the stack.
- On a narrow screen each soft-key name is sized to its key, so `SPEED`
  stays on one line, and a long name such as `ISPRIME?` breaks into even
  lines instead of being cut off. NXT at the end of the soft keys turns the
  page and comes back round to the first, and with left shift it reads PREV
  and goes back, as on the HP. A finger swiped left along the soft keys
  turns to the next page and swiped right goes back; a soft key acts as the
  finger lifts, so a swipe presses nothing. Hold a command's key to preview
  what it will do to the stack; it runs as you lift, unless you slide away.
  Hold NXT to see every key of the menu at once, each row of six one page,
  and tap the one you want; a key that opens a folder or a unit group wears
  a tab, as its soft key does. Inside a folder the menu button names it,
  TRIG · HYP, or just HYP on a phone. Hold the menu button to go back to the
  menu you had before.
  Under 360 px the page count moves from the menu button onto NXT, and under
  320 the menu button keeps only its icon, so each soft key stays
  finger-wide. The menu button's list leads with the menus you used last.
- A second finger may land before the first lifts, as two thumbs typing fast
  do. The keypad types as each finger lands, a soft key runs as its finger
  lifts, so both keys run in the order the fingers leave them, and every
  other button, the key strip, ⌫, Enter, NXT and the writers' keys among
  them, gets the tap Chrome would otherwise drop for a touch that overlapped
  another. A finger resting on the screen for a long press is left alone.
- The equation writer has its own row of buttons (move, fraction, power,
  root and parentheses), and so does the matrix writer (previous cell, next
  cell and next row), each with ⌫ and Enter. The matrix writer pushes only
  what you typed, leaving off empty rows and columns at the end, and next row
  goes back to the column the row started in, as in a spreadsheet. Its menu
  has the HP's ←WID and WID→, which make the cells narrower or wider so a
  long number shows in full, and its →STK, which copies the focused cell to
  the stack while the writer stays open. A UNITS key types its unit into the
  cell (5 becomes 5_m), and held it offers Attach and Divide; a cell holding
  5_m/s enters a unit object, as [[ 5_m/s ]] typed on the command line
  does. As with the HP's ENTER, Enter (your keyboard's,
  the writer's own Enter key or the keypad's ENTER) stores what you typed in
  a cell and moves to the next one, and on a cell you haven't typed in it
  puts the matrix on the stack, so 1 Enter 2 Enter Enter enters [[ 1 2 ]].
  The menu's GO↓, as the HP's, makes Enter move down the column instead, so
  1 Enter 2 Enter Enter enters [[ 1 ][ 2 ]]. As the HP's CANCEL first drops
  the entry being typed, Esc (or a phone's back button) first puts back what
  the cell held, and only then puts the writer away. Ctrl or ⌘+Home and +End
  go to the first cell and the last one filled, as in a spreadsheet.
- With the keypad hidden, opening the equation or matrix writer brings up
  your phone's keyboard, and so does tapping the equation; while the keypad
  shows, its keys type into the writer instead, and when the writer needs
  the room its keys get shorter rather than the bottom row scrolling out of
  reach. While the keyboard is up, the calculator keypad steps aside so the
  writer stays in view; a window that is only shorter, as in Android's split
  screen, keeps the keypad.
- In landscape, where the keyboard leaves little room, the app bar, tabs,
  hints and soft keys also step aside while you type, and the writers' keys
  move beside the formula or matrix, so level 1 and the whole writer stay in
  view; a narrow screen keeps them under it. A landscape phone keeps them
  beside it with the keyboard down too, in minimal view or with the keypad
  hidden, so the stack keeps another level, and the matrix writer's keys
  stay beside its grid with the full keypad on a phone 844 px wide or
  more; any window under 440 px tall,
  an installed app on a 412 or 430 px tall phone in landscape included,
  also puts the writers' hints away. The command line keeps to two
  lines there, a long or edited program scrolling inside it, so the key
  strip stays on screen. With the keyboard up an error
  keeps to its title and fixes (the explanation comes back with the
  keyboard down), on one row in landscape, so the command line stays in
  view. A banner over an open writer in a short landscape window does the
  same, sitting tighter with its fixes beside the message while the
  writer's tabs wait, so the soft keys stay on screen. Typing in a drawer on a short screen hides its tabs and the
  assistant's status line, and in landscape its buttons too, so the
  conversation or list keeps its room.
- While the phone's keyboard is up on the command line, a strip above it
  holds the keys a phone keyboard lacks. `+`, `−`, `×`, `÷`, `yˣ`, `SWAP` and
  `DROP` enter the line and run at once, as on the HP. Inside a program or
  a list they type their command between spaces, as the HP's program mode
  does, and inside a quote or unit the operators type their character. The
  strip also has UNDO, the RPL delimiters, `_`, `→` and `π`, and fades at an
  edge while more keys lie past it. Inside a program `→` stands apart too,
  so `→ X « X SQ »` binds X (elsewhere it begins a name such as `→NUM`),
  and `« »`, `{ }` and `[ ]` start a word of their own after a name or
  number.
- In the equation writer, a drag scrolls a long formula, which fades at the
  edge it runs on past, as a matrix grid wider than the screen does; touch
  and hold, then drag, to select part of it, and the tools over the
  selection (Evaluate, Simplify, Factor and the rest) take a finger.
- In Minimal view, ⌫ and Enter stay beside the command line, the menu
  button on the status line reaches Undo, command search, the equation and
  matrix writers (Minimal view hides their tabs), the drawers, the soft keys,
  full screen and Settings, and the button beside it leaves. A
  writer brings its soft keys with it, as on the HP, so the matrix writer's
  +ROW, +COL and TRN are a tap away, and a menu picked from command search
  turns the soft keys on. Command search and the Catalog find a symbol the
  phone's keyboard lacks by its name: "pi" finds π, "square root" finds √.
- The BRCH menu, as on the HP, types IF, THEN, ELSE, END, CASE, IFERR,
  START, FOR, NEXT, STEP, DO, UNTIL, WHILE and REPEAT between spaces, and
  opens `« »` first on a bare line. With the left shift a key types its
  whole structure (`IF THEN END`, `FOR NEXT`), with the right shift the
  other form (`IF THEN ELSE END`, `FOR STEP`). With no shift key to hand,
  hold a finger on IF, CASE, IFERR, START, FOR, DO or WHILE to pick its
  whole structure.
- The app bar's buttons, the drawers' tabs, fields and buttons, the
  Settings sheet, the plot's tools (in two columns), the suggestion chips,
  the toasts' buttons, the writer tabs and Ask, the matrix writer's cells,
  the assistant's controls and the minimal status line's modes are
  finger-sized, and so are the soft keys while the keypad is hidden. The Variables drawer shows
  each name in full, and the History drawer
  shows each entry in full. A drawer opens as a sheet from the bottom, nearly
  the screen's height; drag its top row down to close it. That one row holds
  the tabs and the drawer's buttons (the pressed tab names the drawer, so
  there is no title row), and the buttons go under the tabs only in a drawer
  too narrow to leave them room. The tabs open with the drawer's own tab in
  view and fade at an edge with more tabs past it. In minimal view it opens
  at the side; drag its buttons right to close it. Running a command from the Catalog, recalling a History
  line or a variable, editing a variable, restoring a backup, or picking a character closes the
  drawer so you see the result, as the HP's catalog does; after a character or a unit, More
  brings the drawer back at it for the next one.
- On a plot, two fingers pinch to zoom and one drags to pan; a tap shows
  the x and y under it and each curve's value there and moves the graphics
  cursor there, a drag that starts on the cursor moves it, and with Trace
  on a tap moves the trace cursor. The plot's tools fold into one ⋯ button,
  leaving the plot to your fingers, and the plot types scroll in one row.
  Among the tools are the HP's ZSQR, which brings the y scale to the x scale
  so a circle is round, and CNTR, which moves the window to put the cursor
  at its centre.
  Under the readout a function plot has the HP's FCN keys ROOT, ISECT,
  SLOPE, AREA, SHADE, EXTR, F(X), NXEQ, F' and TANL: each works about the
  cursor (the trace cursor, else the point you tapped, else the middle of the
  window) on the selected or first function, puts the answer on the stack
  tagged as the HP does, `Root: 3.14159265359`,
  `I-Sect: (0.785398163397, 0.707106781187)` with the next function,
  `Slope: 0.`, `Extrm: (4.71238898039, -1)` or `F(x): 0.841470984808`, and
  moves the trace cursor there; AREA marks the first bound on one tap and,
  after the cursor has moved, puts `Area: 2.` on the next; SHADE does the
  same and shades between the function and the next one, or the x axis;
  NXEQ makes the next function the current one; F' plots the derivative and
  puts it on the stack; TANL plots the tangent line and puts it on the stack
  as `TanL: '0.540302305868*X+0.30116867894'`. SLOPE and TANL take the CAS
  derivative when it is ready and difference the curve when it isn't. A
  tagged formula on the stack, as these leave, plots from its level like any
  other.
  In a short plot drawer, in landscape or with the keyboard up, the drawer
  scrolls, so the field you type in stays in view.
- Settings › Appearance sets the stack's text size, from Small to Larger,
  pretty math included. Its Pop-up notes switch silences the notes that
  follow an action (with their Undo) and the hints; errors and alarms still
  show, and Undo stays on its key and in the menus. On Android it can also make the keys vibrate briefly
  as a finger presses them, once more as a held finger opens a menu or
  clears the line or a swipe passes the point where letting go drops a
  level or puts a note away or turns the soft keys' page, and twice on an error, as the HP beeps (set flag -56,
  the HP's Error Beep flag, to stop that); a program's `BEEP` buzzes as
  long as its tones play, up to 5 s, so a phone on silent still signals.
  Keep the screen on stops the phone sleeping while rpl.ai is open, for a
  long program or a result you keep checking; `OFF` lets it sleep until a
  tap wakes the calculator. A tap anywhere on a switch's row flips it.
  From the keyboard, Tab stops once on each choice row and the arrow keys
  pick within it, and the keyboard stays on the row after the choice.
- Settings › Calculator is the HP's MODES form: angle, number format
  with its digits, exact or approximate results, real or complex domain,
  coordinates and integer base, then switches for the decimal comma,
  Beep (flag -56: off, an error and BEEP stay silent), Algebraic entry
  (Enter works out a line typed as one formula, `3×4` or `sin(30)`, as
  other calculators do; see below), Key click (a short
  tick as a key, soft key or NXT is pressed, for a phone that can't vibrate,
  such as an iPhone), saving last arguments (-55), a 24-hour clock (-41)
  and day-first dates (-42). It changes the same settings as the MODES
  menu and commands such as `DEG`, so programs read them as usual. On a
  phone its four page tabs share one row.
- The modes button in the app bar (RAD · STD · EXACT), and each mode on
  minimal view's status line, sets FIX, SCI or ENG with any digit count
  from 0 to 11, so a phone needs no typed `5 FIX`. On a screen under 320 px
  wide, such as a folding phone's cover screen or a phone set to a larger
  text size, the button shortens (RAD · STD ·…) so the folder name, Ask and
  the writers' keys stay on screen.
- A phone's back button closes the open menu, search, sheet, writer or
  drawer first, then dismisses an error, cancels an edit and leaves a
  selected stack level as the HP's ON does, wakes rpl.ai from `OFF`, and
  leaves the app only when nothing is open. In the Equation Library it goes
  up a level at a time, from a set's form to the set, the subject's sets and
  the subjects, as the sheet's Back button does, and Escape does the same.
- The TOOL menu holds the HP's TOOL key: `EDIT`, `VIEW`, `RCL`, `STO`,
  `PURGE` and `CLEAR`, then `CASCMD` and `HELP`, so minimal view, which has
  no keypad, reaches them from the soft keys. `VIEW` shows level 1 full
  size, as a level's View does. `CASCMD` and `HELP` open the Catalog on its
  list of CAS commands, and `"SOLVE" CASCMD` starts that list at `SOLVE`,
  as on the HP. A Catalog family keeps its name and back button at the top
  as its list scrolls, as the Characters groups and History's sections
  keep theirs.
- `CONSTANTS` opens the Characters drawer on its constants, whatever filter
  it was left with; with flag -117 set, as on the HP, it shows π, e, i, ∞,
  MAXR and MINR as soft keys instead, a tap away in minimal view. The
  soft keys `CONSTANTS`, `REWRITE` and `MENUXY` show carry the command's
  name on the menu button (CONST for the constants).
- Flag -22 works as on the HP: set, an infinite result is ±MAXR instead of
  an error, so `1 0 /` gives 9.99999999999E499, `0 LN` its negative, and
  `TAN` of 90° in degrees MAXR signed as the angle; `INV`, `LOG`, `LNP1`
  and `ATANH` follow too, as does an algebraic that comes to x/0, such as
  `'1/0' EVAL`.
- Where a phone's keyboard writes 1,5 for one and a half, turn on Decimal
  comma in Settings › Calculator, or the FM, key on the MODES menu (flag -51, the HP's
  fraction-mark setting): the command line then reads a comma beside a
  digit as the decimal point and a semicolon as the separator, so `1,5`
  is 1.5 and `(1,5;2)` a complex number, as on the HP, and the stack shows
  them that way (`3,`, `(1,5; 2)`, `MAX(X; 0,25)`). EDIT, INPUT, INFORM
  and the matrix writer's cells use the same marks, and the keypad's .
  key types the comma and its , key the semicolon, as do →STR and STR→
  in a program. The equation writer shows 1,5 and reads a typed comma as
  the fraction mark and a semicolon as the separator; its insights, DISP,
  DISPXY, →GROB, LCD→ and LABEL show the comma too, and so do the plot's
  axis labels, trace readout, range boxes and formula fields, which read
  a typed comma. A spreadsheet range pasted in this mode reads 12,345 as
  12.345, as the command line does. Exports, copies and shares always
  keep the point, so other tools read them. With the flag clear a comma
  separates objects, as on the HP, so `3,14` is 3 and 14; a note after
  such a line says so and offers Decimal comma, which sets the flag and
  runs the line again, and the note that follows has a Turn off key. A box
  that holds one number (the plot window, the
  table's start and step, the solver's) reads a lone `3,14` as 3.14 in
  either mode.
- A program that runs past half a second shows a one-row Running
  banner with the seconds it has run, a Pause key (an icon under 480 px)
  and a Stop key; the ON key, Esc and the back button stop it too, and the
  rest of the page waits until it ends or is paused. Pause halts it as a
  HALT would, with Continue and Step on the banner that follows, and a
  Variables key to its local variables when it has any. The screen stays
  awake while it runs, and with the page in the background it goes on in
  slower steps, a pause every second and a half.

---

## Tour

### The equation writer

Type maths the way you'd say it: `/` makes a fraction, `^` an exponent,
`(` a group that closes itself, `sqrt(` or `sin(` a function, and `pi`
becomes π. After a filled exponent, `+`, `-` and `=` carry on after the
power, so `(x^5-1)/(x-1)` types as written; Tab leaves any box. Click to
place the cursor. Select a part with a drag, `↑`, ⇧← ⇧→, or a click on a
fraction bar or root sign, and a toolbar evaluates, simplifies, expands,
factors or differentiates just that part. On a Mac, Option types the
symbols it has, such as √, π, ≤ and ∑. A comparison goes in a function's
argument or a group, so `IFTE(x<0,-x,x)` types as written, and a `,` moves
to the next argument, where `-`, π, a group or a function fill the empty
box; `=` stays between the two sides of the whole formula. A letter, digit or
π typed after a selected sum multiplies the whole sum, `(x + y)*z`, and π, ∞
and i keep to themselves, so `2 π r` is 2·π·r.

On a phone with the keypad hidden, or in minimal view, the writer takes two
parts of the spare height to the stack's one, and the formula's type grows
to fill it, up to 1.6 times, shrinking back as the formula gets longer or
the keyboard comes up. The BIG soft key starts it from larger type.

The insight strip underneath recomputes as you type, and one click applies
a result or opens the plot; a formula with units is worked on but not
plotted, here or from its stack level. The strip scrolls sideways and fades
at an edge with more past it. Its algebra runs in the background, so typing
never waits on it, and a result that takes more than 3 seconds is skipped.
Enter pushes the expression, or replaces the level you were editing. Esc
cancels, with Undo. Switch to RPL and the formula moves to the command line.

To use a formula in a document, **Copy as LaTeX** in a stack level's menu
copies any value as LaTeX source, and the ↰ layer of the writer's COPY soft
key copies the selection, or the whole expression. Quotients become `\frac`,
roots `\sqrt`, and Σ and ∫ become `\sum` and `\int`; matrices become
`bmatrix`, rationals fractions and units upright text. Programs, directories
and graphics have no LaTeX form.

The other way works for formulas: paste LaTeX into the writer, or onto the
command line, and it is read as the expression it spells. Fractions, roots,
powers, Greek letters, `\sin`, `\ln`, bars, factorials, `\binom`, `\sum`,
`\int` with its `dx`, and `\frac{d}{dx}` all come across, and `$…$` or
`\(…\)` around it is dropped. As in TeX, `2x` is 2·x and `\sin 2x` is
sin(2x), and `\sin^{-1}` is the inverse function, as on a calculator. A
matrix environment (`bmatrix`, `pmatrix`, `vmatrix` and the rest) pasted onto
the command line becomes a matrix, or a vector for one row, with any cell that
is not a number quoted as an algebraic; it is not read in the equation writer.
Limits and anything else the algebra has no word for are refused with a
message saying which command it could not read.

![The equation writer, its tap buttons and insight strip](screenshots/equation-writer.png)

### Walk me through a problem

In Tutor mode the assistant plans a solution as a few steps, and the
calculator dry-runs every step before you see it. Each step explains the idea
and shows the keystrokes, with math, tables and code drawn as in the
assistant's replies. Press **Show me** to watch it happen, or
**I'll do it** to press the keys yourself; the tutor checks your stack and
says what's off. On a phone, I'll do it puts the assistant away so you can
type, and a note with the step's keys brings it back when you tap Check;
Show me puts it away too, so you see the step land on the stack. Hints come in stages. Start it from the Tutor switch in the
assistant, or Walk me through a problem in the Help menu. Choose Socratic or
Direct in Settings. Outside Tutor mode, when the assistant demonstrates
something on your stack, it pauses after each step worth a look, with a note
and a countdown, so you can follow along; Continue moves on sooner.

![A tutor walkthrough of a projectile problem](screenshots/tutor.png)

### Know what a key will do

Hover a soft key or a Catalog Run button, or hold a finger on a soft key,
and the stack shows the arguments it will take and the results it will
leave, computed on a copy of your stack. On a phone the held key still runs
as you lift your finger; slide it away to cancel. If it would fail, the culprit level is outlined and the reason shown.
Keys that need more arguments than the stack holds are dimmed. Previews
cover quick stack commands; algebra commands are not previewed.

![Previewing ROT before pressing it](screenshots/preview.png)

### Errors that help

Every error says what happened, why, and where. The culprit level is
outlined, the command's stack diagram is quoted, and fixes are one click
away: drop the bad value, swap levels, open the reference, or ask the
assistant to explain. A failed command gives its arguments back. As on the
HP, what ran before it in the line or program stays, the rest doesn't run and
the line is used up; Fix the line, offered with every error from a typed
line (a command key pressed on a typed value counts as part of it), brings
it back with the cursor at the command that failed, and Undo restores the
stack from before it. On a phone a sideways swipe puts the
banner, or any note such as Undo's, away, as a notification goes.

![An error banner with fixes](screenshots/errors.png)

### Plots you can work with

`FUNCTION`, `POLAR`, `PARAMETRIC`, differential equations and their slope
fields, conics, truth plots, contour maps, wireframes, y-slices and
parametric surfaces in perspective, grid maps of complex functions, scatter,
bar and histogram plots; `PLOT` stores an expression in EQ and plots it,
and `PLOTADD` adds another; `DRAW` plots what EQ holds as PPAR's plot type,
as on the HP, so `` `SIN(X)` STEQ DRAW `` draws the sine. A list of formulas
plots every one of them, as the HP draws each equation in a list in EQ:
`` { `SIN(X)` `COS(X)` } FUNCTION ``, `PLOT` of that list, the Plot of a list
level and the plot view's + Level 1 all draw both. Other names take the
numbers their variables hold, so `` 2 `A` STO `A*X^2` `` plots 2X², and a
note names any that hold none. A level's Plot draws a formula whose one open
name is not X along that name, so `` `Y^2-3*Y+2` `` plots against Y, and a
note says which name took X's place. An equation plots by its form, as the
50g's PLOT does: `` `X^2=4` `` draws each side, so the curves cross where they
are equal, `` `Y=2*X` `` draws only the expression, and `` `X=3` `` draws a
vertical line.
`` 2 -3 1.5 EYEPT `SIN(X*3)*COS(Y*3)` WIREFRAME `` shows the surface from
that eye point inside VPAR's view volume, and `FAST3D` draws one you turn
with a drag or the arrow keys, as the 50g's arrow keys turn it;
`DRAW3DMATRIX` draws a matrix's values the same way. Traces have
checkboxes and editable expressions. Zoom, fit and reset are on the canvas,
the window is typed in directly, and Trace mode (`T`) walks a cursor along
the curves with live readouts; with several functions plotted, ↑ and ↓ move
it to the previous or next one, as the HP's do, a tap or click on a curve
traces that one, and ▸ marks it in the readout. Expand to fill the window, or go full screen.
The formulas on the plot, which of them are shown, and the window stay across a
reload; plotted data and fits come from ΣDAT or the stack, so they do not.
On a phone the graph fills the plot view, with the plot types peeking
below it; the traces and window scroll up under it.
More canvas buttons copy the plot as an image, download it as a PNG at the
screen's pixel density, download it as an SVG vector picture (the plot's own
curves, grid and labels, which stay sharp at any size and open in a vector
editor), and, where the device can share images, share it.
The table button, or `V` on the plot, opens the HP's table of values: x from
a start by a step, a column for each function plotted, opening on a round
start at the window's left edge. Type another start or step, halve or double
the step, or page up and down by 30 rows; the start and step you set are kept,
through a reload too, until Auto, which shows once they differ, brings back the
round ones from the plot window. A tap on a value puts its point, (x,y), on
the stack. Copy, and Share where the device can share text, hand the
table on as cells a spreadsheet pastes: a heading row, then x and each
function's value at 12 digits, blank where a function has none. A formula on
the stack, or a list of them, opens the same table from its ⋯ menu, or its TABLE
soft key beside PLOT, with no plot drawn.

PICT holds a graphics object: LINE, TLINE, BOX, ARC, PIXON, PIXOFF, DRAX
and LABEL draw on it, GOR, GXOR, SUB, REPL and NEG work on it and on other
graphics objects (GROBADD stacks two), and →GROB draws any object as one in
rpl.ai's own pixel font. PVIEW and PICTURE show PICT over the plot, ANIMATE
plays graphics objects over it in turn, and TEXT closes it. PICTURE brings
the HP's graphics cursor: the arrow keys move it a pixel at a time, a tap
or click puts it anywhere, and Enter, or the button that shows its point,
puts (x,y) on the stack, the point the readout shows; in Trace mode Enter
puts the point on the curve, exactly as the readout shows it. The Picture
tools a tap brings up take their room from the bottom of the plot, so the
point stays under your finger.
Under the plot, the Picture menu's keys draw on PICT as the HP's do: DOT+
and DOT- draw and erase as the cursor moves, MARK sets a mark at the
cursor, LINE, TLINE, BOX and CIRCL draw from it to the cursor, DEL clears
the box between them and SUB copies it to the stack, REPL puts level 1's
graphics object in at the cursor, LABEL and ERASE run their commands, and
PICT→ puts PICT on the stack. UNDO takes a drawing back, from a key or a
typed command. The plot-window
commands (XRNG, YRNG, CENTR, SCALE, AUTO, INDEP, RES, AXES and the rest)
set PPAR, and plots start in its window, follow its INDEP, DEPND and RES
and draw its axes. XVOL, YVOL, ZVOL, XXRNG, YYRNG, EYEPT, NUMX and NUMY set
VPAR, which the 3D plots read.

![Three traces in trace mode](screenshots/plot.png)

### Time and alarms

`DATE`, `TIME`, `TICKS` and `TSTR` read the calculator's clock, and
`DATE+` and `DDAYS` count days, with flags -41 and -42 for the formats,
which the TIME menu's 24H and D.M.Y keys set. Flag -40, or the CLK key,
shows the time in the status line, as the HP's header does, where there is
room (from 390 px in minimal view, 430 in the Classic look). `→DATE`, `→TIME` and
`CLKADJ` move rpl.ai's clock away from the device's, and Settings › Data
sets it back. The ALRM folder keeps appointment alarms:
`{ 10.192026 9.3 "Dentist" } STOALARM` stores one and gives its index, and
`RCLALARM`, `DELALARM`, `FINDALARM`, `ACK` and `ACKALL` work on the list,
which is saved with the stack. An alarm that comes due while the app is
open shows its message in a note with an ACK button, a buzz and a tone (set
flag -57 for quiet); one missed while the app was closed shows as past due
the next time it opens. While one is past due, the HP's alert annunciator
((•)) lights in the status line, and a tap on it brings the note back;
installed as an app, its icon carries a dot until the alarm is acknowledged.

### Search everything

`⌘K` finds commands (by name, description or topic), settings, modes, menus,
variables and constants. For quick commands, the selected result shows what
it would leave on your stack, why it can't run, or the mode or variable it would change; `→` opens its reference page. With nothing
typed, the commands you last ran from search come first, so on a phone
without the keypad a command you use often is two taps away. Type `example`,
or what a program does (`factorial`, `quadratic`, `compound`) or the loop it
teaches (`while`, `for`), for short RPL programs to learn from: a tap puts one
on the command line to read and change, and the note's **Store as FAC** keeps
it under its name (**Replace FAC** when that name is taken), so `5 FAC` works
at once; the next note's **Try it** runs it. **Example programs** in the Help
menu (the ⋯ menu on a phone, minimal view's menu too) lists all sixteen laid out
as EDIT lays a program out, each with **Try**, which runs it on the stack
without storing it, and **Edit**.

![Search with a result preview](screenshots/palette.png)

### Variables and directories

Browse, run, edit, rename and download variables. A tap on a row puts the
value on the stack (or runs a program, or opens a folder), and its ⋯ menu
edits, renames, downloads or deletes it; the ⋯ by the filter makes a folder,
uploads files, exports the folder as `.rpl` and backs up or restores
everything, and the backup ports fold away under Backups. Drag rows to reorder,
into folders or onto the breadcrumb; on a phone, drag a row by its grip, or
touch and hold it first, and the list scrolls when you near its edge. Back up the stack and the
whole HOME tree to a JSON file and restore it, archive to backup ports (and
save a port's backup as a file to restore on another device), and import or
export HP text files (`.rpl`).

Copy a matrix, vector or list (`⌘C` on a selected level) and paste it into
Excel, Google Sheets or Numbers: it arrives as cells. Copy a range of
numbers from a spreadsheet and paste it on the command line, where it
becomes a matrix (a vector for a single row, a one-column matrix for a
single column, and the number itself for one cell), or into the matrix
writer's cells. Excel, Sheets and Calc
paste each number at the exact value the sheet holds, not as rounded as the
cell shows it. Currency, percentages, accounting negatives such as
`(300.00)` and the separators of other locales (`1.234,56`) are read as
numbers.

Spreadsheet files work too. Download a matrix, vector or list as `.csv`,
`.tsv` or Excel's `.xlsx` with Download as… in its Variables drawer menu,
or with **Download as…** in a stack level's menu, which offers `.rpl` and
`.json` for any value; **Download levels 1–n…** in the menu of any level
above level 1 saves those levels as one list, and `OBJ→` on it after an upload
puts them back. Upload `.csv`, `.tsv`, `.xlsx`, `.rpl`, `.txt` or
`.json` files in the drawer, several at once, or drop one anywhere on the
calculator to put it on the stack; `'X' SEND` and `RECV` do the same from a
program. A table of numbers becomes a matrix (a vector for one row), a
text row above numbers is taken as a header and skipped, and a table with
other text becomes a list of rows. From a workbook rpl.ai reads one sheet's
used range, asking which when the workbook has several (closing the list reads
the first). A cell shown as a date becomes the HP's date number,
`MM.DDYYYY` (`DD.MMYYYY` with flag -42), and a time of day its `HH.MMSS`, so
`DDAYS`, `DATE+` and arithmetic work on them; a date with a time of day
arrives as `yyyy-mm-dd hh:mm:ss` text.

![The Variables drawer](screenshots/variables.png)

### Debugging

`HALT` suspends a program and shows it with the next instruction
highlighted. Continue, Step, Step into or Stop from the banner (or `CONT`,
`SST`, `SST↓`, `KILL`); Step runs a called program as one step, Step into
walks through it. As on the HP, Stop or `KILL` cancels every halted
program, and the HALT annunciator lights for `HALT`, `PROMPT` and a step,
not for the dialogs below. `PROMPT` shows its message and waits for your input; on
a phone, while you type the answer, the banner shrinks to one row so the
stack stays in view. `MSGBOX` shows its message with an OK key and goes
on when you tap it or press Enter on an empty line. `INPUT` asks: its
prompt is the banner, the text it offers is on the command line, and
Enter or OK hands the line back to the program as a string (the HP's `V`
option asks that it parse first; its cursor position and α lock are
taken, ALG is not). `CHOOSE` lists its choices in a popover: a tap
answers with the choice (or the second object of a `{ display result }`
pair) and 1; the marked choice is highlighted, the arrow keys move it, a
typed letter moves it to the next choice that starts with the letter,
and Enter answers with it; Cancel gives 0. `DISP` writes a message on
one of seven display lines above the command line and `CLLCD` blanks
them; `DISPXY` writes at a pixel and `→LCD` shows a graphics object on
the display's 131 × 72 pixels above those lines, and `LCD→` returns the
stack and that display as one 131 × 80 graphics object. The display goes
when the program ends or pauses unless `FREEZE` keeps it until the next
key.
`WAIT` pauses a program for a number of seconds, or with 0 (or -1, which
brings the soft keys up in minimal view) waits for a key and returns its
HP key code: 92.1 for the 1 key, on the keypad or typed, 11.1 for the
first soft key, 105.1 for Enter or the Enter chip on its banner. The
display stays through a `WAIT`. `KEY`
looks for a key without waiting: 0, or the key's row and column and 1 (81
for ↰, 105 for Enter), so `DO UNTIL KEY END` waits for one; a program
polling it pauses every 50 ms for the page to take a key, its stack and
display updating as it runs. `BEEP` sounds a tone, hertz then seconds
(`440 .5 BEEP`); tones in a row play one after another, and flag -56,
which silences the error beep, silences them too. `INFORM` opens its form in a sheet: a field per label with its
help as the placeholder and its initial value typed in, OK parses each
field (an empty one gives `NOVAL`, the name NOVAL here), checks it
against the field's types and answers with the values and 1, Cancel with
0, as do the sheet's ×, Escape and a phone's back button; Reset puts the
reset values back. As on the HP, whose command line runs as a program,
`MSGBOX`, `CHOOSE`, `INPUT`, `INFORM` and `WAIT` typed straight on the
command line open their dialog too. A program on the stack can be
stepped from the start with `DBUG`, or with Debug in its level's ⋯ menu.
As on the HP, the rest of the line that called a program waits for it, even
across a halt: with a `HALT` in `FOO`, `10 FOO 1 +` leaves 10 and adds the
1 only once `CONT` has let `FOO` finish. A program that keeps running past
half a second has a Running banner of its own, with its seconds, a Pause
key and a Stop key. Stop (also ON and Esc) ends it where it is, the stack
stays as the program left it, and Undo takes the run back. Pause halts it
where it is, as if a `HALT` stood there: the banner then shows the program
with its next word marked and Continue, Step, Step into and Stop work as
for any halted program, so a long run can be looked into without editing a
`HALT` into it, and the stack and variables can be looked at or changed
first. Stop from a paused program is the same Stop, with the same note and
Undo. While a program is halted, stepped or paused, its local variables
lead the VAR menu as keys marked with a dot and head the Variables drawer,
and the banner has a Variables key (an icon on a phone) that opens the
menu: tap one to put its value on the stack, ↰ to store level 1 into it,
↱ to recall it without running it. Typing a local's name, or `STO` into
it, works as before, and the completion list offers the locals first, so a
phone keyboard needs only the first letters of `rate` to recall it.

![A halted program](screenshots/debugging.png)

### Three looks, and a Minimal view

Graphite and Paper follow your system's dark or light setting; Classic LCD
reimagines the original display, whose annunciators you tap to change a
mode. In minimal view on a phone under 390 px wide it shows only the lit
ones, as the HP's own header does, so the menu and leave buttons stay in
reach. On a phone the status bar takes the colour of the look you pick. Minimal view strips everything back to the
status line, the stack and the command line (`⇧⌘F`); a setting keeps the
soft keys. On a phone it has a menu of its own (see [On a phone](#on-a-phone)).

On a wide screen the tools rail with its drawer and the keypad each dock on
the left or the right. Flip one with the dock button in its header, choose
Panels side and Keypad side in Settings, or search for "dock". The drawer
then resizes from its inner edge.

| Classic LCD | Paper |
|:---:|:---:|
| ![Classic LCD theme](screenshots/classic.png) | ![Paper theme with the catalog](screenshots/paper.png) |

![Minimal view](screenshots/minimal.png)

---

## Set up the assistant

The calculator needs none of this. The assistant is optional, and nothing
leaves your browser until you connect a model.

It works with [Ollama](https://ollama.com), a free app that runs AI models
on your own computer, and with
[vLLM, llama.cpp, LM Studio and hosted providers](#vllm-llamacpp-lm-studio-and-hosted-providers). Each turn it
reads the live stack, modes and variables, looks commands up in the built-in
HP 50g reference, and dry-runs RPL on a scratch copy of the calculator
before acting for real. Every action is shown as a card, and each turn can
be undone in one click. Error banners and stack levels hand their context to
it with Explain or Ask. The conversation stays in this browser, so a phone
that drops the page gives it back at the next start; ✱ New clears it.

Setup takes about ten minutes plus the model download. The steps below set
up Ollama; for vLLM, llama.cpp, LM Studio or a hosted provider, see
[their section](#vllm-llamacpp-lm-studio-and-hosted-providers). A local
server has to run on a computer (Mac, Windows or Linux); phones and
tablets connect to one.

### 1. Install Ollama

- **macOS** (Sonoma 14 or newer): download
  [Ollama.dmg](https://ollama.com/download/Ollama.dmg), drag Ollama to
  Applications and open it. When it first opens, let it install the
  command-line tool. A llama icon appears in the menu bar.
- **Windows** (10 22H2 or newer): run
  [OllamaSetup.exe](https://ollama.com/download/OllamaSetup.exe). No
  administrator rights are needed. Ollama then runs in the background, with
  an icon in the system tray. Open a *new* PowerShell or Terminal window
  afterwards so the `ollama` command is found.
- **Linux**: in a terminal, run
  ```sh
  curl -fsSL https://ollama.com/install.sh | sh
  ```
  It asks for your sudo password. If it says zstd is required, install it
  (`sudo apt-get install zstd`, `sudo dnf install zstd` or
  `sudo pacman -S zstd`) and run it again. On systems with systemd it
  installs and starts a service named `ollama`; without systemd, start
  Ollama yourself with `ollama serve`.

To check it, open <http://localhost:11434>. It should say
**Ollama is running**.

### 2. Get a model

The assistant works best with a model that supports **tools**, and larger
models follow RPL better. Pick one:

| Model | Where it runs | What you need |
|---|---|---|
| `qwen3.5` | your computer | about 14 GB of GPU memory or Mac unified memory |
| `gemma4` | your computer | about 12 GB |
| `gpt-oss:20b` | your computer | about 16 GB |
| `qwen3.5:cloud`, `gpt-oss:120b-cloud` | Ollama's servers | an ollama.com account; see [Cloud models](#cloud-models) |

Download a local one with, for example:

```sh
ollama pull qwen3.5
```

`ollama ls` lists your models, and `ollama show <model>` lists `tools`
under Capabilities when the model supports them. Avoid older models such as
`llama3.1`, `llama3.2` and `mistral`; Ollama itself flags them as poor at
this kind of tool use. On a computer without a capable GPU, local models
are slow; a cloud model is the better choice there.

### 3. Let rpl.ai talk to Ollama

Ollama answers only web pages it trusts. It trusts `localhost` out of the
box, so it needs to be told about the hosted app. Set `OLLAMA_ORIGINS` to
exactly `https://praevitium.github.io`: no `/rpl.ai`, no trailing slash.
(For more than one origin, separate them with commas and no spaces; a
malformed entry can stop Ollama from starting.) Then **quit Ollama
completely and start it again**. A running Ollama doesn't see the change.

- **macOS**: in Terminal, run
  ```sh
  launchctl setenv OLLAMA_ORIGINS "https://praevitium.github.io"
  ```
  Then click the menu-bar icon, choose **Quit Ollama**, and open Ollama
  again from Applications. This setting is lost when you restart or log
  out, and Ollama starts at login without it, so after a restart run the
  line again and quit and reopen Ollama.
- **Windows**: quit Ollama from the tray icon. Open Settings (Windows 11)
  or Control Panel (Windows 10), search for "environment variables", and
  choose **Edit environment variables for your account**. Click **New**,
  enter the name `OLLAMA_ORIGINS` and the value
  `https://praevitium.github.io`, and click OK. Start Ollama again from the
  Start menu.
- **Linux** (systemd service): run `sudo systemctl edit ollama`. In the
  editor, between the two `###` comment lines near the top, type
  ```ini
  [Service]
  Environment="OLLAMA_ORIGINS=https://praevitium.github.io"
  ```
  Save, exit, and run `sudo systemctl restart ollama`. If `OLLAMA_ORIGINS`
  is already set there, add the origin to that value instead.
- **Running `ollama serve` yourself** (macOS or Linux):
  `OLLAMA_ORIGINS=https://praevitium.github.io ollama serve`.

To confirm it worked, run this (on Windows, type `curl.exe`):

```sh
curl -i -H "Origin: https://praevitium.github.io" http://localhost:11434/api/version
```

A reply with `Access-Control-Allow-Origin: https://praevitium.github.io`
means it worked. `403 Forbidden` means Ollama wasn't restarted or the value
is mistyped.

Don't use `OLLAMA_ORIGINS=*`: it lets every website you visit use your
Ollama.

### 4. Connect

1. In rpl.ai, choose Help › Ask the assistant (`⌘I`) and click
   **Enable assistant**.
2. Click **+ Add endpoint**. The address is already
   `http://localhost:11434/v1`; your models appear in the list once Ollama
   answers.
3. Pick a model and click **Add & connect**.

The first time, your browser may ask whether the page may reach other apps
and services on this device (Chrome, Edge and Firefox word it slightly
differently). Choose **Allow**; the connection needs it. If you blocked it,
click the icon to the left of the address, allow **Apps on device** (or
**Local network access**) and reload.

**Safari, and every browser on iPhone and iPad, can't do this step.** They
block a secure page from calling `http://localhost`, with no prompt and no
setting to change it. Use Chrome, Edge or Firefox on the computer, or run
rpl.ai yourself (below).

The assistant asks Ollama for a 32K-token context by default. On a
computer with little memory, choose 8K or 16K under Context in the
endpoint settings. Thinking models reason before answering unless you turn
that off there. Other servers fix the context and thinking when they
start, and the Context choice then only limits how much conversation is
sent. Models that support tools get native tool calling, on Ollama and on
OpenAI-compatible servers that accept tools; others write their tool calls
as text.

### Cloud models

Ollama can run very large models on its own servers, so your computer only
relays the requests. rpl.ai still talks to **your** Ollama, which needs the
steps above.

1. Create a free account at [ollama.com](https://ollama.com).
2. On the computer running Ollama, run `ollama signin` and approve the
   connection in the browser window it opens. (On a Mac or Windows PC, the
   Ollama app's Settings can sign you in too.)
3. Add a cloud model so it shows in rpl.ai's list. This fetches only a tiny
   placeholder:
   ```sh
   ollama pull qwen3.5:cloud
   ```
   Cloud model names end in `-cloud` or `:cloud`. Browse them at
   [ollama.com/search?c=cloud](https://ollama.com/search?c=cloud).
4. In rpl.ai, open the endpoint settings and pick the cloud model.

The free plan includes a small monthly allowance; more use needs credits or
a paid plan ([pricing](https://ollama.com/pricing)). Ollama says it doesn't
store cloud prompts or train on them. Local models never leave your
computer.

rpl.ai can't use Ollama's hosted API (`https://ollama.com/v1`) directly.
Browsers can't call it from a web page, and Ollama asks that API keys stay
out of browser code. The app says so if you try.

### Other setups

- **Run rpl.ai yourself.** With [Node.js](https://nodejs.org) installed,
  clone this repository, run `npm install` once and `npm run serve`, and
  open **http://localhost:5050**. From `localhost` every browser works,
  Safari included, and Ollama needs no `OLLAMA_ORIGINS`.
- **Ollama on another computer.** On that computer, turn on
  Settings › Expose Ollama to the network (Mac and Windows app), or add
  `Environment="OLLAMA_HOST=0.0.0.0:11434"` to the Linux service. Connect
  to `http://<its address>:11434`. A secure page can't call a plain-HTTP
  address on your network, so either open rpl.ai over plain HTTP from a
  server you run (and add that page's origin to `OLLAMA_ORIGINS`), or put
  Ollama behind HTTPS. Anyone on your network can use an exposed Ollama.

### vLLM, llama.cpp, LM Studio and hosted providers

Any server that speaks the OpenAI chat API works in place of Ollama. In
**+ Add endpoint**, type its address ending in `/v1`, add an API key if the
server wants one, pick a model and connect. When it connects, rpl.ai asks
the server for one token with a tool offered: a server that accepts gets
native tool calling, and one that refuses still works, with the assistant
writing its tool calls as text. Reasoning a server streams separately
shows as thinking.

- **vLLM** (Linux with an NVIDIA or AMD GPU). Start it with tool calling
  on and the window you want:
  ```sh
  vllm serve Qwen/Qwen3-8B --enable-auto-tool-choice --tool-call-parser hermes \
    --reasoning-parser qwen3 --max-model-len 32768
  ```
  Connect to `http://localhost:8000/v1`. The tool-call and reasoning
  parsers depend on the model family; vLLM's documentation lists them.
  rpl.ai keeps its history inside the window vLLM reports, so a smaller
  `--max-model-len` is fine. vLLM accepts requests from any page unless
  you set `--allowed-origins`.
- **llama.cpp** (`llama-server`, on a Mac, Windows or Linux, GPU or not).
  `--jinja` turns on tool calling:
  ```sh
  llama-server -hf unsloth/Qwen3-8B-GGUF:Q4_K_M --jinja -c 32768
  ```
  Connect to `http://localhost:8080/v1`. It listens only on this computer
  unless you add `--host 0.0.0.0`.
- **LM Studio.** In the Developer tab, start the server and turn on
  **Enable CORS** in its settings. Connect to `http://localhost:1234/v1`.
  Models it marks with tool use get native tool calling.
- **A hosted provider.** Use its OpenAI-compatible address and an API key.
  The provider has to accept requests from a web page; OpenAI's API does,
  and others say so in their documentation. The key is kept in this
  browser's storage on this device, so use one you can revoke, with a
  spending limit.

A server on another computer is reached by its address instead of
`localhost`, with the same HTTPS caveat as Ollama above.

### If it doesn't connect

The endpoint form explains the failure it sees:

| It says | Do this |
|---|---|
| Waiting for your browser | Find the browser's prompt about apps and services on this device, near the address bar, and choose **Allow**. Until you answer it, nothing reaches the server |
| Your browser is blocking this page | You chose Block earlier: click the icon to the left of the address, allow **Apps on device** (**Local network access** in older Chrome, **Device apps and services** in Firefox) and try again |
| answered but refused this page's origin | Ollama: set `OLLAMA_ORIGINS` (step 3), then quit and restart it. vLLM: add the origin to `--allowed-origins`. LM Studio: turn on Enable CORS |
| Nothing answered | Check that the server is running and on that port (Ollama 11434, vLLM 8000, llama-server 8080, LM Studio 1234) |
| Safari … blocks HTTPS pages | Use Chrome, Edge or Firefox, or run rpl.ai yourself |
| served over HTTPS … blocks plain-HTTP requests | See "Ollama on another computer" above; the same applies to any server on another computer |
| `unauthorized` from a cloud model | Run `ollama signin` on the computer running Ollama |

---

## Limitations

rpl.ai aims to keep everything that makes the HP 50g good, without its
bugs, and to go beyond it where a modern screen helps. It isn't finished,
and these are the gaps worth knowing about.

**Commands.** The HP 50g manual lists 825 commands; rpl.ai has 813. The
Catalog and the command reference mark what is available. Not there yet:
the HP's numbered menus for MENU and TMENU (a list, a name holding one or 0
work).

**Left out on purpose.** ENTRY mode and its RPL>, the NUM.SLV screens
other than Solve equation (a formula's menu opens that one), RCLMENU, FINANCE, TIME, the StreamSmart app (STRM), UFL1→MINIF's
font libraries, libraries (ATTACH and DETACH; LIBS lists none), WSLOG's
warmstart log, the HP 48's FREE and ROMUPLOAD, and Saturn assembly and
System RPL (SYSEVAL, LIBEVAL, FLASHEVAL).

**Behaviour that differs from the HP 50g.**

- Algebraic entry, a switch in Settings › Calculator that is off until
  turned on, lets Enter work out a line typed as one formula, as a TI or a
  Casio does: `2+3`, `3 + 4`, `3×4`, `2^10`, `3*(-2)`, `(1+2)(3+4)` and
  `sin(30)` give 5, 7, 12, 1024, -6, 21 and the sine of 30 in the angle
  mode. A result that can't be exact, such as `sqrt(2)` or `e^2`, comes out
  as a number, and one with a free name, `x^2+1`, stays a formula. In a
  formula `pi` is π, a phone keyboard having no π key, unless a variable
  called pi is stored, and `ans` is the result on level 1, as a TI has it,
  and `ANS(2)` the one on level 2, as the HP's algebraic mode has it, so
  `ans*2` doubles the last result; `ans` alone copies it, and a line that
  opens with `*`, `/` or `^` (or `×` or `÷`) against its operand, `*2`, goes
  on from the last result as a TI's Ans does (`+` and `-` start a number of
  their own, so they can't). A number written against a name, `2π`, `3x` or
  `2πr`, is a product, and with the decimal comma set a number such as `3,5`
  is read as the parser reads it. A TI's names for functions, `nCr`, `nPr`,
  `iPart`, `fPart`, `int`, `ceiling`, `round` and `arcsin`, `arccos` and
  `arctan`, are the HP's COMB, PERM, IP, FP, FLOOR, CEIL, RND, ASIN, ACOS and
  ATAN (`round(x)` is `RND(x,0)`, and a variable stored under such a name
  keeps it); so are `dotP`, `crossP`, `identity`, `eigVl` and `eigVc` the
  HP's DOT, CROSS, IDN, EGVL and EGV. Command search and the completion list
  offer the HP's name for them, `ncr` giving COMB, with the setting on or
  off. Any command can be called in a formula, in lowercase too:
  `factor(x^2+5x+6)`, `lcm(12,18)` and `det([[1,2],[3,4]])` are worked out
  on Enter, and a matrix, vector or list is an operand like a number:
  `[1,2,3]*2`, `[[1,2],[3,4]]*[[5],[6]]`, `[[1,2],[3,4]]^-1` and, with a
  stored `A`, `A^-1*[[1],[2]]` are worked out as a TI takes them. With
  the setting off, the Evaluate as a formula key on the error banner does
  the same, reading the line just as Enter does, so `2x+1`, `ncr(5,2)` and
  `sin(30)` come out as they would with it on. It
  reads only a line that would otherwise fail or be read word by word, which
  takes in a number in brackets, `(5)+1`, a complex number in RPL, and
  operands and operators that take turns, `3 + 4`, where RPN puts an
  operator after its operands; a line in RPN, `2 3 +`, `2 π`, `1/2` or
  `5!`, runs as on the HP, and the keypad's keys stay RPN. It is not the
  HP's ALG mode (flag -95), which the app has not: a line is worked out
  when Enter is pressed, and a key pressed with the line works on its value.
- A program that is halted, waiting at a dialog or running when the page
  closes is lost with the page, where the HP keeps it through power-off:
  its place in the program is not kept. The next start says so in a note
  with Undo and Run again, which takes the run back and enters its line
  again.
- A program that calls itself by name goes thousands of levels deep, about
  4000 with a local variable, and then stops with a banner saying it called
  itself too many times; the HP goes on until it runs out of memory. A
  recursive function called inside a formula, `'R(N)'` after `DEFINE`, goes
  a few hundred deep, and then says Insufficient memory.
- `FILER` opens the Variables drawer, the file manager here, and `OFF`
  saves the session and covers the app with an off screen until a tap or a
  key wakes it, since a web page has no power to cut.
- `PR1`, `PRST`, `PRSTC`, `PRVAR`, `PRLCD` and `CR` print to a print log,
  there being no printer: a note says what was printed, with Show to open
  the log (command search finds it as Print log), which keeps the last 2000
  lines while the app is open, with Copy, Clear and, on a phone, Share to
  send it to another app. `PRLCD` prints the stack as text, not the
  screen's pixels, and `DELAY` and `OLDPRT` do nothing.
- There is no Kermit or XModem link, so `SEND`, `XSEND` and `XPUT` save
  variables as .rpl HP text files to your downloads, and `RECV`, `RECN`,
  `KGET`, `XRECV` and `XGET` open a file picker and store what is chosen
  once it is picked, while a program goes on. A received name in use takes
  a number (NAME1) unless flag -36 is set, as Upload in the Variables
  drawer now does too.
- The serial port has nothing on the other end: `BAUD`, `PARITY`, `CKSM`
  and `TRANSIO` set IOPAR in HOME, `BUFLEN` and `SRECV` find no characters,
  `SBRK` has no transfer to break, `XMIT` prints its string to the print
  log, `SERVER` and `XSERV` return with a note, and `PKT` ends in Timeout,
  as an HP with nothing connected does.
- The ports are the browser's backup store: `PVARS` lists the backups
  `ARCHIVE` made in ports 0 to 3 with an estimate of the storage left,
  shared by every port, `PINIT` drops backups that can no longer be read,
  and `LIBS` returns `{ }`, there being no libraries.
- The screen has one typeface, so the system font is the stack text size:
  `FONT6`, `FONT7` and `FONT8` return `:Font:6` to `:Font:8`, tagged sizes
  rather than font objects (TYPE 12, not 30), and `→FONT` sets Small,
  Normal or Large, leaving Larger as it is for font 8. `→MINIFONT` and
  `MINIFONT→` keep a minifont that nothing is drawn in.
- `PERTBL` opens a periodic table sheet, and `PTPROP` takes a property by
  number or by name; numbers 6 and 8 follow the HP's examples, the other 21
  are rpl.ai's order, listed in the reference. The element data is
  Bowserinator's Periodic-Table-JSON, drawn from Wikipedia.
- `EQNLIB` opens the Equation Library as a sheet of the HP's 15 subjects
  and their sets, and `SOLVEQN` takes the HP's subject and title numbers;
  the equations follow the HP's sets as DB48X transcribes them, in plain
  numbers in SI units rather than the HP's unit-tagged values, so a few
  variable names differ, and each set's constants (g, ε0, k and so on, per
  set as on the HP) are filled in. A tap on an equation puts it on the stack,
  and Solve opens the set as a form, a box for each name; `SOLVEQN` and
  `MSOLVR` put up the HP's soft keys for it instead.
- An algebraic reads the HP's postfix factorial, `'5!'` or `'(N+1)!'`, but
  its text form writes `FACT(5)`; the textbook display shows `5!`.
- `BEEP` doesn't hold the program while its tone plays; tones in a row still
  sound one after another.
- `→DATE`, `→TIME` and `CLKADJ` set rpl.ai's own clock, by an offset
  Settings › Data clears, since a web page can't set the device's.
- Alarms carry a message only: `STOALARM` refuses an object to run (the
  HP's control alarms), and an alarm comes due only while the app is open.
  A key press doesn't acknowledge an alarm; its note's ACK button does.
- BESTFIT pushes the model it picked and its correlation, as LINFIT does,
  as well as making it the current one.
- Plot commands open the plot view instead of drawing into PICT.
- UNDO takes back a change to PICT along with the stack and variables, so
  a stray ERASE or LINE can be undone; the HP's UNDO restores the stack
  only.
- MOLWT answers in g/mol, from standard atomic weights, where the HP
  writes g/gmol, so its last digits can differ from the HP's.
- A program started from the command line, a variable's or a CST soft key
  or a level's EVAL runs for as long as it needs, in short pauses where
  the page redraws and takes a press. After about half a second a Running
  banner shows the seconds it has run, a Pause key and a Stop key. Stop,
  the ON key, Esc and a phone's back button end it where it is, as the
  HP's ON does: the stack stays as the program left it and Undo takes the
  run back. Pause halts it instead, as a HALT would. Nothing else takes a
  press until it ends or is paused, and a reload ends it (the next start
  says so, with Run again). What the page cannot pause still stops after
  10 seconds, with the stack put back and the error saying why: a command
  typed on its own, a program a plot or the assistant runs, `STR→`, and a
  program that `MAP`, `SEQ`, `DOLIST` or an algebraic calls. A loop there
  stops after 1,000,000 passes.
- A result too big for the page says `Insufficient memory` at once, where
  the HP would run out of memory, rather than run until the 10-second
  limit: an integer of over a million digits (a power, a factorial or a
  matrix of integers raised to a power), an array, list or `NDUPN` of over
  a million entries, over a million bins for `BINS`, and a degree over 1000
  for `HERMITE`, `LEGENDRE` and `TCHEBYCHEFF`.
- A formula can be nested thousands of terms deep, a sum built by a loop
  for one: it prints and draws in full, as one scrolling line. One nested past
  what the page can walk at all, tens of thousands of levels, shows as
  `(too large to show)`, a command that needs it says `Insufficient memory`,
  and the autosave says it cannot write a value that deep (past about 5,000
  terms) rather than blaming storage.
- Solve equation is a sheet, opened from a formula's menu, not the HP's
  NUM.SLV screen: its boxes are variables, as on the HP, and Solve runs
  `ROOT` from the number in a box (1 when blank). The Equation Library's
  Solve opens its set in that form where the HP shows the multiple-equation
  solver's soft keys.
- The parts of a complex number are doubles, so one past 1.8E308 shows as
  `∞` (and reads back as such) where the HP's range runs to
  9.99999999999E499; reals are not limited.
- `RCLF` returns the numbers of the set flags as a list, and `STOF` takes
  that list back, instead of the HP's binary-integer flag words.
- A local variable is visible to programs called from its body; on the HP
  only `←` names are.
- Inside an algebraic a unit runs to the next operator, so a compound unit
  goes in parentheses: `'9.81_(m/s^2)*T'`. `'5_m/s'` is 5 m divided by a
  variable `s`.
- `ZEROS` always returns a list, even of one root.
- `→HEADER`, `→KEYTIME` and `→NDISP` check and keep their setting, which
  `HEADER→` and `KEYTIME→` give back, but the screen and keys keep rpl.ai's
  own layout and timing. `VER` gives Giac's version, 1.5, with the build's
  date, and `DEDICACE` and `RULES` give rpl.ai's own dedication and credits.
- `SIDENS` uses the textbook model of silicon's intrinsic carrier density,
  about 9.89E9 per cm³ at 300 K, since the HP's own fit is not published.
- `MINEHUNT` is played in a sheet: the arrow keys, 1 to 9, its pad, a tap
  on a square next to you or a swipe on the field move you, K saves the game
  in MHpar and Esc quits.
  On a phone in landscape the pad sits beside the field.
- `EVAL` of a matrix or vector with symbolic entries evaluates each entry;
  the AUR's EVAL table leaves an array as it is.
- A square matrix to a negative whole power is the power of its inverse, as
  on a TI; the AUR's `^` takes whole-number powers only. The eigenvalues
  and eigenvectors of a matrix of decimals or complex numbers come from
  rpl.ai's own solver, not the HP's: values by decreasing size, each vector
  of length 1 with its largest entry real and positive.
- REALASSUME starts empty rather than holding X, Y, t, S1 and S2, and
  `ASSUME` keeps a strict `Z>0` as written where the HP makes it `Z≥0`.
- `STURM` lists the content as `[c] -1.` and then each multiplicity's
  standard Sturm sequence, without the extra `[1] 1.` pair of the AUR's
  example. `TRIG` of `LN(X+i)` keeps the term that makes it right for
  X<0, which the AUR's `ATAN(1/X)` leaves out. `TABVAR` gives `?` where f
  has no limit, and its picture is a text table of F, F′ and the
  variation rather than the HP's matrix.
- ⌫ on an empty line leaves the stack alone, where the HP's drops level 1.
  DROP is on the STACK menu, the key strip above a phone's keyboard and a
  level's menu, and ⌫ still removes a selected level.
- A string holds any Unicode text, where the HP has its 256 characters, and
  an emoji from a phone keyboard counts as one character in `SIZE`, `SUB`,
  `HEAD`, `TAIL`, `POS` and `REPL`, and as one step of the keypad's ◀ ▶ and ⌫.
- A line that starts with `?` asks the assistant, so the undefined symbol `?`
  comes from the Catalog, command search, `'?'` or anywhere later in a line.

**The algebra engine.** Giac is not the HP 49/50's CAS, so answers can come
back in a different but equivalent form. Units go through it as names, so
EXPAND, SOLVE, DERIV and the rest work on an algebraic holding them, and the
numbers and units of each product come back as one unit object, `5_m*X`.
It is an 11.8 MB download, fetched once; on a slow connection a note says it is
loading, and another that it is ready. If the connection drops first, the CAS
commands say the engine couldn't be loaded, and Try again, or the connection
coming back, starts the download again with no reload. One CAS command, such
as factoring a huge polynomial, can't be interrupted: the page stops
responding until it finishes. The equation writer's insights and the previews
never wait on it.

**Your data.** The stack and variables live in this browser's storage on
this device. They don't sync, and clearing the site's data, or closing a
private window, erases them. A browser may also clear a site's data when the
device runs low on space, and Safari after a week without a visit: an
installed app asks the browser to keep it, and Settings › Data says whether
it will, with a button to ask when it hasn't agreed. If the browser blocks site data altogether,
rpl.ai still runs but warns that nothing is being saved. A saved session
that cannot be read is set aside: the calculator starts fresh and a note
offers to download what was saved. Back them up with
Back up everything in the Variables drawer. Spreadsheets exchange CSV, TSV
and `.xlsx` files and copied cells; a workbook with several sheets asks which
to read, and formulas arrive as their last calculated values.

**The assistant.** It is only as good as the model you connect, and small
models make mistakes in RPL; check its work, and use Undo freely. It needs
Ollama or another OpenAI-compatible server (vLLM, llama.cpp, LM Studio or
a hosted provider that accepts browser requests); it can't use
ollama.com's API directly; tool calling on vLLM and llama.cpp has to be
turned on when the server starts; and Safari and iPhone or iPad browsers
can't reach a local server from the hosted app.

**Browsers.** Firefox runs rpl.ai but can't install it as an app. The first
visit needs a network connection; after that it works offline.

---

## For developers

```bash
npm install      # one-time setup
npm run serve    # http://localhost:5050
```

The app is the static files in `www/`: plain ES modules with no bundler.
`www/precache.js` and `www/src/build-info.js` are generated by
`npm run build-info`, which `npm install`, `npm run serve` and the Pages
deploy run for you; they are not checked in. Any static web server can
host `www/` after that. Browsers won't run it from `file://`, because ES
modules and the Giac WebAssembly need http(s), and they install it and keep
it offline only over https or on localhost. Every push to `main` publishes
`www/` to GitHub Pages.

### Project layout

```
www/                  The app: static files served as-is
  index.html          Shell and icon sprite
  sw.js               Offline cache (the precache list is generated)
  src/app.js          Wires the UI together
  src/rpl/            Stack engine, parser, evaluator, formatter, persistence
  src/rpl/ops/        Command families; src/rpl/ops.js re-exports the registry
  src/rpl/cas/        Giac adapter and AST↔Giac conversion
  src/ui/             Stack display, input and writers, menus, keypad, drawers, plots, search
  src/ai/             Assistant: chat, tools, tutor, endpoint client
  css/                Design tokens, themes and components
  docs/               HP 50g command reference behind the Catalog and help
  fonts/              IBM Plex subsets
  icons/, manifest.webmanifest   App icons and install manifest
  hp50-all.json       Example variables loaded on first launch
  vendor/             Giac, decimal.js, fraction.js, complex.js, CodeMirror, KaTeX, Mermaid
tests/                Node test suites, one area per file
scripts/              Build info, offline precache, README screenshots, command-reference upkeep, version bump
bench/                RPL benchmark tasks with reference answers
screenshots/          Images used above
utils/                Pre-commit hook: sanity smoke, optional full and persist suites
.github/workflows/    Tests, then publishes www/ to GitHub Pages on every push to main
```

Shipped commands are the `register` calls under `www/src/rpl/ops/`.

### Testing

The tests are plain Node ES modules with no framework:

```bash
npm test                                  # every area except persistence
node tests/test-persist.mjs               # save, load, export and backups
node tests/test-equation-editor.mjs       # one area
```

`npm test` runs each file in its own Node process, so the files cannot
affect one another. A file run on its own ends with its passed and failed
counts and exits non-zero on a failure; `QUIET=1` in front of any of these
prints only the failures and the summary.

In Node the CAS answers come from Giac fixtures each test registers; the
real Giac WebAssembly runs only in the browser.

`npm run screenshots` regenerates the images in this README. It drives a
local Chrome through Playwright (`CHROME_PATH` points it at another
browser). Name scenes to redo only those: `npm run screenshots -- hero
phone`. `RPLAI_SCREENSHOT_LLM` and `RPLAI_SCREENSHOT_MODEL` add the
assistant scene.

`bench/rpl-tasks.json` holds RPL tasks, each with a prompt, a reference
solution and the stack it leaves; `npm run bench` runs every solution in the
interpreter and lists any that no longer match.

What changed is in [RELEASE_NOTES.md](RELEASE_NOTES.md).

---

## Why this exists

I've always loved the HP 48/49/50 interface. RPL's stack makes a calculation
read the way you'd work it by hand: operands first, then the operation. User
programs are first-class: store one under a name and it behaves exactly like
a built-in. The hardware aged. Emulators kept the 131×80 screen, and the HP
Prime left too much of the language behind. I wanted RPL with a big screen,
a real keyboard, deep undo and a proper file manager. When AI-assisted
development made a project of this scope practical, rpl.ai is what came out
of it.

## Acknowledgements

rpl.ai bundles or depends on:

- **[Giac](https://www-fourier.univ-grenoble-alpes.fr/~parisse/giac.html)**
  (GPL-3.0+): Bernard Parisse's computer algebra system, as WebAssembly via
  [emgiac](https://github.com/adriweb/emgiac), with GMP, MPFR and MPFI (LGPL)
- **[Periodic-Table-JSON](https://github.com/Bowserinator/Periodic-Table-JSON)**
  by Bowserinator, CC BY-SA, for the 118 elements behind PERTBL and PTPROP.
- **[DB48X](https://github.com/c3d/db48x)** by Christophe de Dinechin
  (LGPL-3.0): its transcription of the HP 50g's Equation Library, which
  EQNLIB's 102 sets follow.
- **[decimal.js](https://github.com/MikeMcl/decimal.js)**,
  **[fraction.js](https://github.com/rawify/Fraction.js)** and
  **[complex.js](https://github.com/rawify/Complex.js)** (MIT): decimal,
  rational and complex arithmetic
- **[CodeMirror 6](https://codemirror.net/)** (MIT): the command line
- **[KaTeX](https://katex.org/)** (MIT): math in the assistant's replies,
  and the ∠ glyph
- **[Mermaid](https://mermaid.js.org/)** (MIT): diagrams in the assistant's
  replies
- **[IBM Plex](https://www.ibm.com/plex/)** (OFL): the typefaces

See [NOTICE](NOTICE) for full attribution.

## License

rpl.ai is licensed under the **GNU General Public License v3.0 or later**
(`SPDX-License-Identifier: GPL-3.0-or-later`); see [LICENSE](LICENSE).
Because Giac is GPL-3.0+, the combined work must be distributed under
GPL-3.0-or-later, and can't be relicensed more permissively while Giac is
bundled.

*HP, HP 48, HP 49, HP 50g and HP Prime are trademarks of HP Inc. rpl.ai is
an independent reimplementation, not affiliated with or endorsed by HP.*
