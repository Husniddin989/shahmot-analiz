const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const rootDir = path.resolve(__dirname, "..");
const htmlPath = path.join(rootDir, "chess-analyzer.html");
const indexPath = path.join(rootDir, "index.html");
const chessPath = path.join(rootDir, "chess.js");
const academyPath = path.join(rootDir, "academy-data.js");

const html = fs.readFileSync(htmlPath, "utf8");
const indexHtml = fs.readFileSync(indexPath, "utf8");
assert.strictEqual(html, indexHtml, "index.html must match chess-analyzer.html");
assert(fs.existsSync(chessPath), "chess.js must exist alongside HTML");
assert(fs.existsSync(academyPath), "academy-data.js must exist alongside HTML");

const chessCode = fs.readFileSync(chessPath, "utf8");
const academyCode = fs.readFileSync(academyPath, "utf8");

// 1. Check critical embedded payloads & clean external script tags
assert(html.includes('src="./chess.js"'), "HTML loads ./chess.js");
assert(html.includes('src="./academy-data.js"'), "HTML loads ./academy-data.js");
assert(html.includes('id="sf-src"'), "#sf-src must be preserved");
const sfMatch = html.match(/<script type="text\/plain" id="sf-src">([\s\S]*?)<\/script>/);
assert(sfMatch && sfMatch[1].length > 20000 && sfMatch[1].includes("Stockfish.js 19"), "Stockfish 19 loader must be embedded in #sf-src");

const inlineScripts = [];
const scriptRegex = /<script(\s[^>]*)?>([\s\S]*?)<\/script>/g;
let m;
while ((m = scriptRegex.exec(html)) !== null) {
  const attrs = m[1] || "";
  if (!attrs.includes('type="text/plain"') && !attrs.includes("src=")) {
    inlineScripts.push(m[2]);
  }
}
assert.strictEqual(inlineScripts.length, 1, "Expected 1 inline executable <script> block (app.js)");

// Check accuracy & spelling fixes across data & HTML
assert(!academyCode.includes("17-jahon") && !html.includes("17-jahon"), "Removed inaccurate '17-jahon' claim");
assert(!academyCode.includes("1497-yil") && !html.includes("1497-yil"), "Removed inaccurate '1497-yil Lucena' claim");
assert(!academyCode.includes("kitobxon.com") && !html.includes("kitobxon.com"), "Removed dead kitobxon.com URL");
assert(!/\bshox/i.test(academyCode), "Standardized 'shoh' spelling in academy-data.js");

// 2. Build minimal DOM mock for running the app script in VM
function makeEl(id) {
  const listeners = {};
  const cls = new Set();
  return {
    id,
    value: "14",
    disabled: false,
    textContent: "",
    _innerHTML: "",
    style: {},
    dataset: {},
    className: "",
    scrollTop: 0,
    offsetTop: 100,
    clientHeight: 200,
    classList: {
      add: (...c) => c.forEach(x => cls.add(x)),
      remove: (...c) => c.forEach(x => cls.delete(x)),
      contains: c => cls.has(c),
      toggle: (c, force) => {
        const on = force !== undefined ? !!force : !cls.has(c);
        on ? cls.add(c) : cls.delete(c);
        return on;
      }
    },
    addEventListener: (ev, fn) => { listeners[ev] = listeners[ev] || []; listeners[ev].push(fn); },
    querySelector: () => null,
    querySelectorAll: () => [],
    appendChild: () => {},
    removeChild: () => {},
    click: () => {},
    closest: () => null,
    getBoundingClientRect: () => ({left:0, top:0, width:400, height:400, right:400, bottom:400}),
    scrollIntoView: () => { ctx.__scrollIntoViewCalls = (ctx.__scrollIntoViewCalls || 0) + 1; },
    focus: () => {},
    get innerHTML() { return this._innerHTML; },
    set innerHTML(v) { this._innerHTML = String(v); },
    offsetWidth: 50
  };
}
const elems = {};
const getEl = id => (elems[id] = elems[id] || makeEl(id));

const memStore = new Map();
const winMock = {
  scrollX: 0,
  scrollY: 240,
  scrollTo(x, y) { this.scrollX = x; this.scrollY = y; }
};
const ctx = {
  __scrollIntoViewCalls: 0,
  window: winMock,
  console,
  Math,
  Date,
  Object,
  Array,
  String,
  Number,
  Boolean,
  RegExp,
  Error,
  Promise,
  JSON,
  atob: s => Buffer.from(s, "base64").toString("binary"),
  encodeURIComponent,
  TextDecoder,
  setTimeout,
  clearTimeout,
  setInterval,
  clearInterval,
  Blob: function(parts, opts){ this.parts = parts; this.type = opts && opts.type; },
  URL: { createObjectURL: () => "blob:mock", revokeObjectURL: () => {} },
  Worker: function(){ return {}; },
  fetch: async () => ({ ok:false, status:500 }),
  localStorage: {
    getItem: k => memStore.has(k) ? memStore.get(k) : null,
    setItem: (k, v) => memStore.set(k, String(v))
  },
  document: {
    getElementById: getEl,
    createElement: tag => makeEl(tag),
    addEventListener: () => {},
    body: {
      attrs: {},
      setAttribute(k, v) { this.attrs[k] = String(v); },
      appendChild: () => {},
      removeChild: () => {}
    }
  }
};
vm.createContext(ctx);
vm.runInContext(chessCode, ctx, { filename: "chess.js" });
vm.runInContext(academyCode, ctx, { filename: "academy-data.js" });
vm.runInContext(inlineScripts[0], ctx, { filename: "app.js" });
const S = vm.runInContext("S", ctx);

// 3. Test SVG pieces
for (const c of ["w", "b"]) {
  for (const t of ["p", "n", "b", "r", "q", "k"]) {
    const svg = ctx.pieceSvg(c, t);
    assert(svg.startsWith("<svg ") && svg.includes("</svg>"), `Valid SVG for ${c}${t}`);
  }
}

// 4. Test Uzbek notation & descriptions
const startFen = new ctx.Chess().fen();
assert.strictEqual(ctx.describeMoveUz(startFen, "e2e4"), "Piyoda e2 dan e4 katagiga yuradi");
assert.strictEqual(ctx.describeMoveUz(startFen, "g1f3"), "Ot g1 dan f3 katagiga yuradi");
assert.strictEqual(ctx.uzSan("Bxf7+"), "♝Fil ×f7+");
assert.strictEqual(ctx.uzSanCompact("Nbd2"), "♞bd2");
assert.strictEqual(ctx.uzSan("O-O"), "0-0 (rokirovka)");

// Castling, capture+mate, promotion
const castleFen = "r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4";
assert(ctx.describeMoveUz(castleFen, "e1g1").includes("Qisqa rokirovka"), "Castling description");
const mateFen = "r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4";
const mateDesc = ctx.describeMoveUz(mateFen, "h5f7");
assert(mateDesc.includes("Farzin") && mateDesc.includes("urib oladi") && mateDesc.includes("MAT"), "Capture + checkmate desc");
assert(ctx.describeMoveUz("8/4P3/8/8/8/8/k7/4K3 w - - 0 1", "e7e8q").includes("farzinga aylanadi"), "Promotion desc");

// 5. Test parsed game, mistakes, arrows, structured explanations, demo stepping & smart move
const samplePgn = "1. e4 e5 2. Nf3 Nc6 3. Bc4 Nd4 4. Nxd4 exd4";
const parsed = ctx.parseGame({ pgn: samplePgn });
S.fens = parsed.fens;
S.moves = parsed.moves;
S.game = {
  white: { username: "WhitePlayer", rating: 1500, result: "win" },
  black: { username: "BlackPlayer", rating: 1500, result: "checkmated" }
};
S.evals = [
  { cpW: 25, mate: null, best: "e2e4", pv: ["e2e4"] },
  { cpW: 25, mate: null, best: "e7e5", pv: ["e7e5"] },
  { cpW: 30, mate: null, best: "g1f3", pv: ["g1f3"] },
  { cpW: 30, mate: null, best: "b8c6", pv: ["b8c6"] },
  { cpW: 35, mate: null, best: "f1c4", pv: ["f1c4"] },
  { cpW: 35, mate: null, best: "g8f6", pv: ["g8f6", "d2d3", "f8c5"] },
  { cpW: 260, mate: null, best: "f3d4", pv: ["f3d4", "d8g5", "e5f7"] },
  { cpW: 240, mate: null, best: "d2d3", pv: ["d2d3"] },
  { cpW: 240, mate: null, best: "d2d3", pv: ["d2d3"] }
];
ctx.computeInfo();
assert(S.info[5] && S.info[5].loss >= 8, "Blunder detected on 3... Nd4");

ctx.goto(6);
const arrows6 = ctx.getBoardArrows();
assert(arrows6.some(a => a.kind === "bad" && a.from === "c6" && a.to === "d4"), "Bad arrow present");
assert(arrows6.some(a => a.kind === "threat" && a.from === "f3" && a.to === "d4"), "Threat arrow present");
assert(arrows6.some(a => a.kind === "best" && a.from === "g8" && a.to === "f6"), "Best arrow present");

const moveHtml = ctx.renderMoveInfo();
assert(moveHtml.includes("1. Nima bo'ldi?") && moveHtml.includes("2. Nega bu xato?") && moveHtml.includes("3. Qanday yurish kerak edi?"), "Structured sections rendered");

// Demo & Smart move & retry
ctx.startDemoLine(5, 6, ["g8f6", "d2d3", "f8c5"], "best", "To'g'ri yurish davomi");
assert.strictEqual(S.v.cursor, 1);
ctx.stepVar(1); assert.strictEqual(S.v.cursor, 2);
ctx.exitVar(); assert.strictEqual(S.idx, 6);

ctx.applyUserMove("f3", "d4");
assert.strictEqual(S.v, null, "Playing engine threat at idx 6 followed main line");
assert.strictEqual(S.idx, 7);

// Promotion & Mate badge check
S.fens = ["8/4P3/8/8/8/8/k7/4K3 w - - 0 1"];
S.moves = []; S.evals = [null]; S.info = []; S.idx = 0; S.v = null;
assert(ctx.tryUserMove("e7", "e8"));
assert(S.pendingPromo && S.pendingPromo.from === "e7" && S.pendingPromo.to === "e8");
ctx.applyUserMove("e7", "e8", "r");
assert.strictEqual(S.v && S.v.moves[0].san, "e8=R");
ctx.closePromoModal();

const retryGame = ctx.parseGame({ pgn: samplePgn });
S.fens = retryGame.fens;
S.moves = retryGame.moves;
S.evals = [
  { cpW: 30, mate: null, best: "e2e4", pv: ["e2e4"] },
  { cpW: 25, mate: null, best: "e7e5", pv: ["e7e5"] },
  { cpW: 35, mate: null, best: "g1f3", pv: ["g1f3"] },
  { cpW: 30, mate: null, best: "b8c6", pv: ["b8c6"] },
  { cpW: 35, mate: null, best: "f1c4", pv: ["f1c4"] },
  { cpW: 40, mate: null, best: "g8f6", pv: ["g8f6", "d2d3"] },
  { cpW: 250, mate: null, best: "f3d4", pv: ["f3d4", "e5d4", "c4f7"] },
  { cpW: 50, mate: null, best: "d7d5", pv: ["d7d5"] },
  { cpW: 320, mate: null, best: "c2c3", pv: ["c2c3"] }
];
ctx.computeInfo();
S.v = null;
ctx.goto(6);
assert(ctx.enterRetryMode("d4", null) === true && S.v && S.v.base === 5 && S.sel === "c6");
ctx.applyUserMove("c6", "b8");
assert(S.v && S.v.moves.length === 1 && S.v.moves[0].san === "Nb8");
ctx.exitVar();

// Error navigation & filter & Priority queue
S.evals[6] = { cpW: 250, mate: null, best: "f3d4", pv: ["f3d4"] };
S.evals[7] = { cpW: 240, mate: null, best: "e4d5", pv: ["e4d5"] };
S.evals[8] = { cpW: 520, mate: null, best: "d2d3", pv: ["d2d3"] };
ctx.computeInfo();
ctx.goto(0);
ctx.gotoNextMistake(1); assert.strictEqual(S.idx, 6);
ctx.gotoNextMistake(1); assert.strictEqual(S.idx, 8);
ctx.gotoNextMistake(-1); assert.strictEqual(S.idx, 6);
S.onlyErrors = true; ctx.renderMoves(false);
assert(getEl("moves").className === "err-only" && getEl("moves").innerHTML.includes("♞d4"));
S.onlyErrors = false;
S.evals[3] = null; S.evals[7] = null; ctx.goto(7);
assert.strictEqual(ctx.nextAnalysisIndex(), 7);

// Cache + Free live board + Watch
S.game.pgn = samplePgn; S.game.url = "https://chess.com/game/1"; S.game.end_time = 1700000000; S.game.time_class = "rapid";
ctx.saveGameCache();
S.fens = []; S.moves = []; S.evals = []; S.info = []; S.game = null;
assert(ctx.loadGameCache() && S.moves.length === 8);

ctx.startFreeBoard();
assert(S.freeMode === true && S.fens.length === 1);
ctx.applyUserMove("e2", "e4");
ctx.applyUserMove("e7", "e5");
ctx.applyUserMove("g1", "f3");
assert.strictEqual(S.moves.length, 3);
ctx.goto(1);
ctx.applyUserMove("d7", "d5");
assert.strictEqual(S.moves.length, 2);

S.fens = []; S.moves = []; S.evals = []; S.freeMode = false; S.sel = null;
ctx.handleBoardDown("e2", 10, 10, 1);
assert(S.freeMode === true && S.sel === "e2");

getEl("user").value = "hikaru"; S.user = "hikaru";
ctx.toggleWatch(); assert(S.watching === true && S.watchTimer !== null);
ctx.stopWatch(); assert(S.watching === false && S.watchTimer === null);

// Engine UCI name check
assert(fs.existsSync(path.join(rootDir, "stockfish-19-lite-single.js")));
assert(fs.existsSync(path.join(rootDir, "stockfish-19-lite-single.wasm")));
const EngineCls = vm.runInContext("Engine", ctx);
const eng = new EngineCls();
eng._bindWorker({ postMessage: () => {} });
eng.worker.onmessage({ data: "id name Stockfish 19 Lite WASM" });
assert.strictEqual(eng.engineName, "Stockfish 19 Lite WASM");
assert(getEl("engBadge").textContent.includes("Stockfish 19 Lite WASM"));

// HTML IDs audit
const refIds = [...new Set([...inlineScripts[0].matchAll(/\$\("([a-zA-Z0-9_-]+)"\)/g)].map(x => x[1]))];
const missingIds = refIds.filter(id => !new RegExp(`id="${id}"`).test(html));
assert.deepStrictEqual(missingIds, [], "Missing HTML IDs: " + JSON.stringify(missingIds));

// Scroll anchor check
ctx.startFreeBoard();
ctx.applyUserMove("e2", "e4");
ctx.applyUserMove("e7", "e5");
winMock.scrollY = 240;
ctx.__scrollIntoViewCalls = 0;
const movesEl = getEl("moves");
const origQS = movesEl.querySelector;
movesEl.querySelector = sel => sel === "button.cur" ? { offsetTop: 380, clientHeight: 30 } : null;
ctx.goto(1);
assert.strictEqual(winMock.scrollY, 240, "window.scrollY stayed pinned");
assert.strictEqual(ctx.__scrollIntoViewCalls, 0, "scrollIntoView disabled");
assert(movesEl.scrollTop > 0, "Internal #moves.scrollTop updated");
movesEl.querySelector = origQS;
assert.strictEqual(ctx.preserveScroll(() => { winMock.scrollY = 0; return 42; }), 42);
assert.strictEqual(winMock.scrollY, 240);

// 3D & Themes
ctx.set3D(true); assert(getEl("boardwrap").classList.contains("mode-3d") && getEl("b3d").classList.contains("active-mode"));
ctx.set3D(false); assert(!getEl("boardwrap").classList.contains("mode-3d"));
ctx.setTheme("emerald"); assert.strictEqual(ctx.document.body.attrs["data-theme"], "emerald");
ctx.setTheme("wood");

// All 16 lessons validity + specific tactical soundness check for skewer & deflection
const LESSONS = vm.runInContext("LESSONS", ctx);
assert.strictEqual(LESSONS.length, 16, "Expected 16 Uzbek lessons");
for (const l of LESSONS) {
  const lp = ctx.parseGame({ pgn: l.pgn });
  assert.strictEqual(l.notes.length, lp.fens.length, `Lesson ${l.id} notes match fens`);
  assert(l.quiz && Array.isArray(l.quiz.opts) && l.quiz.opts.length === 3);
  assert(l.quiz.ans >= 0 && l.quiz.ans < 3 && l.quiz.exp);
  assert(l.trainStart >= 0 && l.trainStart < lp.moves.length);
  assert(l.trainSide === "w" || l.trainSide === "b");
}

// Verify ALL Black replies after Skewer 1. Bf3+ drop Queen a8
const sk = LESSONS.find(l => l.id === "skewer");
const skChess = new ctx.Chess(ctx.parseGame({ pgn: sk.pgn }).fens[1]);
for (const rep of skChess.moves()) {
  const t = new ctx.Chess(skChess.fen());
  t.move(rep);
  assert(t.moves().includes("Bxa8"), "Skewer must win Qa8 after Black reply: " + rep);
}

// Verify ALL Black replies after Deflection 1. Rc8 lose rook or allow promotion
const df = LESSONS.find(l => l.id === "deflection");
const dfChess = new ctx.Chess(ctx.parseGame({ pgn: df.pgn }).fens[1]);
for (const rep of dfChess.moves()) {
  const t = new ctx.Chess(dfChess.fen());
  t.move(rep);
  const wMoves = t.moves();
  assert(wMoves.some(x => /=Q/.test(x) || /^Rx/.test(x) || x === "Kxb7"), "Deflection wins after: " + rep);
}

// Academy modal, categories, Books konspekt disclaimer
const BOOKS = vm.runInContext("BOOKS", ctx);
assert.strictEqual(BOOKS.length, 5);
ctx.openLearn("lessons");
assert(getEl("learnModal").classList.contains("open"));
S.learnCat = "tac"; ctx.renderLearnModal();
assert(getEl("learnBody").innerHTML.includes("Sixlash") && !getEl("learnBody").innerHTML.includes("Bolalar mati"));
S.learnCat = "all";
ctx.openLearn("books");
assert(getEl("learnBody").innerHTML.includes("qisqa o'quv konspekt"), "Books show honest summary disclaimer");
ctx.openBookReader("64xona");
assert(getEl("learnBody").innerHTML.includes("1-bob. Shaxmat taxtasi"));
const dlHtml = ctx.downloadBook("64xona");
assert(dlHtml.includes("64 xona – 32 dona") && dlHtml.includes("qisqa o'zbekcha o'quv konspekt"));

// Async Practice bypass lock, 550ms delayed opponent reply, live Stockfish eval, single-attempt quiz, theory progress
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  let engineEvalCount = 0;
  S.engine = {
    stop: () => {},
    analyse: async () => { engineEvalCount++; return { type: "cp", val: 35, best: "e2e4", pv: ["e2e4"] }; }
  };

  // Theory reading progress test
  await ctx.loadLesson("scholar", false);
  ctx.goto(S.moves.length);
  assert(S.doneLessons.scholar && S.doneLessons.scholar.theory === true, "Viewing to end of theory marks theory:true");

  // Practice mode test (backrank)
  await ctx.loadLesson("backrank", true);
  assert(S.practice.active === true && ctx.isPracticeLocked() === true);
  assert(getEl("bFirst").disabled && getEl("bPrev").disabled && getEl("bNext").disabled && getEl("bLast").disabled, "Nav buttons locked during incomplete practice");
  ctx.goto(5);
  assert.strictEqual(S.idx, 0, "goto() blocked during active incomplete practice");
  assert.strictEqual(S.practice.done, false, "goto() cannot mark practice done");

  // Wrong move test
  ctx.applyUserMove("c2", "d2");
  assert.strictEqual(S.practice.mistakes, 1);
  assert.strictEqual(S.idx, 0);

  // Hints test
  ctx.givePracticeHint();
  assert(S.practice.hintLevel === 1 && getEl("board").innerHTML.includes("hint-sq"));
  ctx.givePracticeHint();
  assert(S.practice.hintLevel === 2 && ctx.getBoardArrows().length === 1);

  // Correct move -> immediate student ply (idx 1) + 550ms waiting lock -> opponent reply (idx 2)
  ctx.applyUserMove("c4", "c8");
  assert.strictEqual(S.idx, 1, "Immediate student ply shown before opponent delay");
  assert.strictEqual(S.practice.waiting, true, "Waiting flag locks input during opponent reply");
  ctx.applyUserMove("c2", "c8"); // should be ignored while waiting!
  assert.strictEqual(S.idx, 1, "Move ignored while waiting for opponent reply");
  await sleep(630);
  assert.strictEqual(S.idx, 2, "Delayed opponent reply 1... Nxc8 played automatically after 550ms");
  assert.strictEqual(S.practice.waiting, false);
  assert(S.practice.feedback.includes("Raqib javobi"), "Feedback explains opponent's reply");

  // Finish remaining moves of backrank
  ctx.applyUserMove("c2", "c8");
  assert.strictEqual(S.idx, 3);
  await sleep(630);
  assert.strictEqual(S.idx, 4);
  ctx.applyUserMove("c1", "c8");
  await sleep(30);
  assert(S.practice.done === true && S.idx === 5 && !ctx.isPracticeLocked());
  assert(!getEl("bPrev").disabled, "Nav unlocked after practice completion");
  assert(S.doneLessons.backrank && S.doneLessons.backrank.stars >= 1);
  assert(getEl("status").textContent.includes("Mashq tugallandi"), "Status counter updates on completion: " + getEl("status").textContent);
  assert(engineEvalCount > 0 && S.evals.some(Boolean), "Stockfish evaluation runs in practice mode");

  // Single-attempt quiz lock test: choose WRONG option 1 first, then try RIGHT option 0 -> must stay 1!
  ctx.answerLessonQuiz(1);
  assert.strictEqual(S.practice.quizAns, 1);
  assert(!S.doneLessons.backrank.quiz, "Wrong first attempt must NOT award quiz badge");
  ctx.answerLessonQuiz(0);
  assert.strictEqual(S.practice.quizAns, 1, "Second quiz click blocked after first answer");
  assert(!S.doneLessons.backrank.quiz, "Second quiz attempt must NOT grant quiz badge");
  assert(getEl("moveInfo").innerHTML.includes("disabled"), "Quiz buttons disabled after answer");

  // MultiPV 2 parser & Brilliant (!!) / Great (!) classification checks
  const mpvSent = [];
  const mpvEng = new EngineCls();
  mpvEng._bindWorker({ postMessage: c => mpvSent.push(c) });
  const mpvPromise = mpvEng.analyse("3r1b1r/pp3p1p/4p1k1/2p1q1p1/4N1Q1/4p3/PPP1NPPP/R4RK1 w - - 0 20", 14);
  mpvEng.worker.onmessage({ data: "info depth 14 seldepth 20 multipv 1 score cp 502 nodes 12345 pv f2f4 h7h5 g4f3" });
  mpvEng.worker.onmessage({ data: "info depth 14 seldepth 19 multipv 2 score cp 385 nodes 12345 pv h2h4 h7h6" });
  mpvEng.worker.onmessage({ data: "bestmove f2f4 ponder h7h5" });
  const mpvRes = await mpvPromise;
  assert.strictEqual(mpvRes.best, "f2f4");
  assert.strictEqual(mpvRes.val, 502);
  assert(mpvRes.alt && mpvRes.alt.val === 385 && mpvRes.alt.move === "h2h4", "MultiPV 2 alt line parsed");

  const fenF4 = "3r1b1r/pp3p1p/4p1k1/2p1q1p1/4N1Q1/4p3/PPP1NPPP/R4RK1 w - - 0 20";
  const cAfterF4 = new ctx.Chess(fenF4);
  const mvF4 = cAfterF4.move({ from: "f2", to: "f4" });
  const infF4 = ctx.classifyMove(
    { cpW: 502, cpW2: 385, mate: null, best: "f2f4", pv: ["f2f4"] },
    { cpW: 505, cpW2: null, mate: null, best: "h7h5", pv: ["h7h5"] },
    "w", "f2f4", fenF4
  );
  assert.strictEqual(infF4.cls, "brilliant", "20. f4 leaving Ne4 exposed must be classified brilliant");
  assert(infF4.sac && infF4.sac.kind === "expose" && infF4.sac.sq === "e4" && infF4.sac.piece === "n");

  // UI badges, card, move list & summary reflect Brilliant (!!)
  S.game = { white: { username: "khusniddin989", rating: 954 }, black: { username: "damine23", rating: 744 } };
  S.fens = [fenF4, cAfterF4.fen()];
  S.moves = [{ san: mvF4.san, from: "f2", to: "f4", uci: "f2f4", color: "w", flags: mvF4.flags, piece: "p" }];
  S.evals = [
    { cpW: 502, cpW2: 385, mate: null, best: "f2f4", pv: ["f2f4"] },
    { cpW: 505, cpW2: null, mate: null, best: "h7h5", pv: ["h7h5"] }
  ];
  ctx.computeInfo();
  ctx.goto(1);
  ctx.renderSummary();
  assert(getEl("board").innerHTML.includes('b-bril') && getEl("board").innerHTML.includes('>!!<'), "Board shows teal !! badge");
  assert(getEl("moveInfo").innerHTML.includes("exp-card bril") && getEl("moveInfo").innerHTML.includes("Ot"), "Explanation card highlights exposed Knight");
  assert(getEl("moves").innerHTML.includes("c-bril") && getEl("moves").innerHTML.includes("!!"), "Moves grid shows !!");
  assert(getEl("summary").innerHTML.includes("t-bril") && getEl("summary").innerHTML.includes("1!!"), "Summary shows !! count pill");

  // Direct tactical sacrifice (Greek Gift 12. Bxh7+ & Opera Game 16. Qb8+) & Great move (!) checks
  const opLesson = LESSONS.find(l => l.id === "opera");
  const opParsed = ctx.parseGame({ pgn: opLesson.pgn });
  const qbIdx = opParsed.moves.findIndex(mv => mv.san === "Qb8+");
  assert(qbIdx > 0, "Found Qb8+ in Opera lesson");
  const infOperaQ = ctx.classifyMove(
    { cpW: 9980, cpW2: 300, mate: 2, best: opParsed.moves[qbIdx].uci, pv: [opParsed.moves[qbIdx].uci] },
    { cpW: 9990, cpW2: null, mate: -1, best: "d7b8", pv: ["d7b8"] },
    "w", opParsed.moves[qbIdx].uci, opParsed.fens[qbIdx]
  );
  assert.strictEqual(infOperaQ.cls, "brilliant", "Opera 16. Qb8+ sacrifice must be brilliant");
  const ggLesson = LESSONS.find(l => l.id === "greekgift");
  const ggParsed = ctx.parseGame({ pgn: ggLesson.pgn });
  const ggIdx = ggParsed.moves.findIndex(mv => /Bxh7/.test(mv.san));
  assert(ggIdx >= 0, "Found Bxh7+ in Greek Gift lesson");
  const infGreek = ctx.classifyMove(
    { cpW: 480, cpW2: 120, mate: null, best: ggParsed.moves[ggIdx].uci, pv: [ggParsed.moves[ggIdx].uci] },
    { cpW: 490, cpW2: null, mate: null, best: "g8h7", pv: ["g8h7"] },
    "w", ggParsed.moves[ggIdx].uci, ggParsed.fens[ggIdx]
  );
  assert.strictEqual(infGreek.cls, "brilliant", "12. Bxh7+ Greek Gift sacrifice must be brilliant");
  assert(infGreek.sac && infGreek.sac.kind === "land" && infGreek.sac.sq === "h7");

  const infGreat = ctx.classifyMove(
    { cpW: 280, cpW2: 20, mate: null, best: "e2e4", pv: ["e2e4"] },
    { cpW: 285, cpW2: null, mate: null, best: "d7d5", pv: ["d7d5"] },
    "w", "e2e4", new ctx.Chess().fen()
  );
  assert.strictEqual(infGreat.cls, "great", "Only winning move with >= 12% MultiPV margin must be great (!)");

  const itLesson = LESSONS.find(l => l.id === "italian");
  const itParsed = ctx.parseGame({ pgn: itLesson.pgn });
  const itSacs = itParsed.moves.map((mv, idx) => ctx.detectSacrifice(itParsed.fens[idx], mv.uci)).filter(Boolean);
  assert.strictEqual(itSacs.length, 0, "Positional Italian opening moves must not trigger sacrifice detection");

  // Guardrails: checkmate (#), pawn promotion, and blunder must NOT trigger brilliant
  const infPromo = ctx.classifyMove(
    { cpW: 900, cpW2: 800, mate: null, best: "e7e8q", pv: ["e7e8q"] },
    { cpW: 920, cpW2: null, mate: null, best: "a2b2", pv: ["a2b2"] },
    "w", "e7e8q", "8/4P3/8/8/8/8/k7/4K3 w - - 0 1"
  );
  assert.notStrictEqual(infPromo.cls, "brilliant", "Promotion must not trigger brilliant");
  const infMate1 = ctx.classifyMove(
    { cpW: 9990, cpW2: null, mate: 1, best: "h5f7", pv: ["h5f7"] },
    { cpW: 10000, cpW2: null, mate: 0, best: null, pv: [] },
    "w", "h5f7", mateFen
  );
  assert.notStrictEqual(infMate1.cls, "brilliant", "Immediate mate # must not trigger brilliant");

  // Android APK offline WASM loader + _startBlob transfer handshake check
  const fakeWasm = new Uint8Array([0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00]);
  assert.strictEqual(EngineCls._isWasmBuf(fakeWasm.buffer), true);
  assert.strictEqual(EngineCls._isWasmBuf(new Uint8Array([1, 2, 3, 4, 5, 6, 7, 8]).buffer), false);
  const b64Wasm = Buffer.from(fakeWasm).toString("base64");
  const decodedWasm = EngineCls._decodeB64(b64Wasm);
  assert.strictEqual(EngineCls._isWasmBuf(decodedWasm), true);

  EngineCls._wasmPromise = null;
  ctx.AndroidAssets = { readAssetBase64: name => name === "stockfish-19-lite-single.wasm" ? b64Wasm : "" };
  const OrigWorker = ctx.Worker;
  const apkWorkerMsgs = [];
  ctx.Worker = function(url){
    assert(String(url).startsWith("blob:"), "APK mode launches preloaded Blob worker first");
    const w = {
      postMessage(msg, transfer){
        apkWorkerMsgs.push({ msg, transferCount: transfer ? transfer.length : 0 });
        if(msg === "uci") setTimeout(() => w.onmessage && w.onmessage({ data: "uciok" }), 5);
        else if(msg === "isready") setTimeout(() => w.onmessage && w.onmessage({ data: "readyok" }), 5);
      },
      terminate(){}
    };
    return w;
  };
  elems["sf-src"] = makeEl("sf-src");
  elems["sf-src"].textContent = sfMatch[1];
  const apkEng = new EngineCls();
  await apkEng.init();
  assert(apkWorkerMsgs.some(x => x.msg && x.msg.__wasm && x.transferCount === 1), "Worker receives transferable __wasm buffer");
  assert(apkWorkerMsgs.some(x => x.msg === "setoption name MultiPV value 3"), "MultiPV 3 sent on APK init");
  delete ctx.AndroidAssets;
  EngineCls._wasmPromise = null;
  ctx.Worker = OrigWorker;

  // MultiPV 3 & Erkin jonli taxta advance candidate variations check
  const mpv3Eng = new EngineCls();
  mpv3Eng._bindWorker({ postMessage: () => {} });
  const mpv3Promise = mpv3Eng.analyse(new ctx.Chess().fen(), 12);
  mpv3Eng.worker.onmessage({ data: "info depth 12 multipv 1 score cp 35 pv e2e4 e7e5 g1f3" });
  mpv3Eng.worker.onmessage({ data: "info depth 12 multipv 2 score cp 30 pv d2d4 d7d5 c2c4" });
  mpv3Eng.worker.onmessage({ data: "info depth 12 multipv 3 score cp 22 pv g1f3 d7d5" });
  mpv3Eng.worker.onmessage({ data: "bestmove e2e4 ponder e7e5" });
  const mpv3Res = await mpv3Promise;
  assert.strictEqual(mpv3Res.lines.length, 3, "MultiPV 3 parses 3 candidate lines");
  assert.strictEqual(mpv3Res.lines[1].pv[0], "d2d4");
  assert.strictEqual(mpv3Res.lines[2].pv[0], "g1f3");

  const blackMpv3Res = {
    type: "cp", val: -32, best: "e7e5", pv: ["e7e5", "g1f3", "b8c6"],
    alt: { type: "cp", val: -20, move: "c7c5", pv: ["c7c5", "g1f3", "d7d6"] },
    lines: [
      { type: "cp", val: -32, pv: ["e7e5", "g1f3", "b8c6"] },
      { type: "cp", val: -20, pv: ["c7c5", "g1f3", "d7d6"] },
      { type: "cp", val: -15, pv: ["e7e6", "d2d4", "d7d5"] }
    ]
  };
  S.engine = {
    stop: () => {},
    analyse: async fen => (fen.split(" ")[1] === "b" ? blackMpv3Res : mpv3Res)
  };
  ctx.startFreeBoard();
  await sleep(20);
  await S.busy;
  const freeEv0 = S.evals[0];
  assert(freeEv0 && freeEv0.lines.length === 3, "evalPos populates 3 normalized candidate lines in freeMode");
  const freeArrows0 = ctx.getBoardArrows();
  assert.strictEqual(freeArrows0.filter(a => a.kind === "best").length, 1, "Free mode shows #1 best arrow in advance");
  assert.strictEqual(freeArrows0.filter(a => a.kind === "alt").length, 2, "Free mode shows #2 and #3 alt arrows in advance");
  const freeInfo0 = ctx.renderMoveInfo();
  assert(freeInfo0.includes("exp-card cand") && freeInfo0.includes("Keyingi yurish variantlari"), "Advance candidate variation card rendered at start");
  assert(freeInfo0.includes('data-act="freeply"') && freeInfo0.includes('data-act="freedemo"'), "Candidate quick-play and demo buttons rendered");

  ctx.applyUserMove("e2", "e4");
  await sleep(20);
  await S.busy;
  const freeArrows1 = ctx.getBoardArrows();
  assert(freeArrows1.some(a => a.kind === "best" && a.from === "e7" && a.to === "e5"), "Free mode shows #1 arrow after user move");
  assert.strictEqual(freeArrows1.filter(a => a.kind === "alt").length, 2, "Free mode shows #2/#3 arrows after user move");
  const freeInfo1 = ctx.renderMoveInfo();
  assert(freeInfo1.includes("Qora navbati — oldindan") && freeInfo1.includes("c7c5"), "Advance black candidate variations rendered after white move");
  assert(freeInfo1.includes("exp-card cct") && freeInfo1.includes("Shoh · Olish · Tahdid"), "CCT checklist rendered inside freeMode");

  // Preview demo variation and return cleanly to freeMode at S.idx === 1
  ctx.startDemoLine(1, 1, S.evals[1].lines[1].pv, "best", "2-variant namoyishi");
  assert(S.v && S.v.moves.length === 3 && S.v.base === 1);
  ctx.exitVar();
  assert(S.v === null && S.freeMode === true && S.idx === 1, "exiting demo returns cleanly to freeMode");

  // CCT standalone tactical verification (Scholar's mate threat pos: Qxf7# + safe check + capture)
  const cctRes = ctx.analyzeCCT(mateFen);
  assert(cctRes && cctRes.checks.some(x => x.san === "Qxf7#") && cctRes.captures.some(x => x.san === "Bxf7+"), "CCT detects checkmate and tactical captures");

  // 1) Personal Error Trainer check on analyzed game mistakes
  const errG = ctx.parseGame({ pgn: samplePgn });
  S.freeMode = false;
  S.game = { white: { username: "WhitePlayer", rating: 1500 }, black: { username: "BlackPlayer", rating: 1500 } };
  S.user = "BlackPlayer";
  S.fens = errG.fens; S.moves = errG.moves;
  S.evals = [
    { cpW: 25, mate: null, best: "e2e4", pv: ["e2e4"] },
    { cpW: 25, mate: null, best: "e7e5", pv: ["e7e5"] },
    { cpW: 30, mate: null, best: "g1f3", pv: ["g1f3"] },
    { cpW: 30, mate: null, best: "b8c6", pv: ["b8c6"] },
    { cpW: 35, mate: null, best: "f1c4", pv: ["f1c4"] },
    { cpW: 35, mate: null, best: "g8f6", pv: ["g8f6", "d2d3"] },
    { cpW: 280, mate: null, best: "f3d4", pv: ["f3d4"] },
    { cpW: 260, mate: null, best: "d2d3", pv: ["d2d3"] },
    { cpW: 260, mate: null, best: "d2d3", pv: ["d2d3"] }
  ];
  ctx.computeInfo();
  ctx.renderMoves(false);
  assert(!getEl("bTrainErr").disabled, "Error trainer button enabled when mistakes exist");
  ctx.startErrorTrainer();
  assert(S.errTrainer.active && S.errTrainer.items.length === 1 && S.idx === 5 && S.flipped === true);
  // Repeating the game blunder must fail with specific message
  ctx.applyUserMove("c6", "d4");
  assert(S.errTrainer.mistakes === 1 && S.errTrainer.doneItem === false && S.errTrainer.feedback.includes("o'yinda qilgan xato"));
  // Hints + solve
  ctx.giveErrTrainerHint();
  assert(S.errTrainer.hintLevel === 1 && getEl("board").innerHTML.includes("hint-sq"));
  ctx.giveErrTrainerHint();
  assert(S.errTrainer.hintLevel === 2 && ctx.getBoardArrows().some(a => a.kind === "next"));
  ctx.applyUserMove("g8", "f6");
  assert(S.errTrainer.solved === 1 && S.errTrainer.doneItem === true && getEl("moveInfo").innerHTML.includes("playbest_et"));
  ctx.stopErrorTrainer();
  assert(!S.errTrainer.active);

  // 2) Bot Training Game + Coach Guard takeback & reply check
  S.engine = {
    stop: () => {},
    analyse: async fen => {
      if(fen.split(" ")[1] === "b"){
        if(fen.includes("6P1/")) return { type: "cp", val: 360, best: "d7d5", pv: ["d7d5"], lines: [{ type: "cp", val: 360, pv: ["d7d5"] }] };
        return blackMpv3Res;
      }
      return mpv3Res;
    }
  };
  ctx.startBotGame({ elo: 1200, userColor: "w", coachWarn: true });
  await sleep(25);
  await S.busy;
  assert(S.botGame.active && S.evals[0] && getEl("moveInfo").innerHTML.includes("Murabbiy himoyasi: Yoqiq"));
  ctx.applyUserMove("g2", "g4");
  await sleep(30);
  await S.busy;
  assert(S.botGame.pendingWarn && S.botGame.pendingWarn.plyIdx === 0, "Coach Guard intercepts blunder with warning");
  assert(getEl("moveInfo").innerHTML.includes("bottakeback") && ctx.getBoardArrows().some(a => a.kind === "bad"));
  ctx.botTakeback();
  assert(!S.botGame.pendingWarn && S.moves.length === 0 && S.idx === 0, "Takeback restores position before blunder");
  ctx.applyUserMove("e2", "e4");
  await sleep(360);
  await S.busy;
  assert(S.moves.length === 2 && !S.botGame.waitingBot, "Bot replies automatically after sound move");

  // Clean up
  S.botGame.active = false;
  S.engine = null;
  ctx.stopAutoDemo();
  ctx.clearPracticeTimer();
  ctx.clearBotTimer();
  ctx.stopWatch();
  console.log("ALL CHECKS PASSED ✓ (sf-src length=" + sfMatch[1].length + ", IDs=" + refIds.length + ", lessons=" + LESSONS.length + ", books=" + BOOKS.length + ", practiceEvalCalls=" + engineEvalCount + ")");
})().catch(err => {
  console.error(err);
  process.exit(1);
});
