import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-analytics.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-auth.js";
import { getDatabase, ref, set, update, onValue, push, onDisconnect, get, runTransaction, off, goOffline, goOnline } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDXvyh4wIxXqvO8nWWp-oWqmGX6yj_n154",
  authDomain: "tic-tac-toe-a83e5.firebaseapp.com",
  databaseURL: "https://tic-tac-toe-a83e5-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "tic-tac-toe-a83e5",
  storageBucket: "tic-tac-toe-a83e5.firebasestorage.app",
  messagingSenderId: "536845632179",
  appId: "1:536845632179:web:07d3c13cf37f15e9cb26c6",
  measurementId: "G-ZMSW2K1PCX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
try { getAnalytics(app); } catch (e) { }
const db = getDatabase(app);
onValue(ref(db, '.info/serverTimeOffset'), (snap) => {
  SERVER_TIME_OFFSET = Number(snap.val() || 0);
});

// ===== UI =====
const $ = (s) => document.querySelector(s);
const setupView = $('#setupView'), lobbyView = $('#lobbyView'), gameView = $('#gameView');
const playersList = $('#playersList'), modeLabel = $('#modeLabel'), hostLabel = $('#hostLabel'), shareUrlEl = $('#shareUrl'), gameCodeLabel = $('#gameCodeLabel');
const startRoundBtn = $('#startRoundBtn'), copyLinkBtn = $('#copyLinkBtn'), enterGameBtn = $('#enterGameBtn'), createBtn = $('#createBtn'), joinBtn = $('#joinBtn');
const storyStage = $('#storyStage'), storySetup = $('#storySetup'), storyPlay = $('#storyPlay'), storyWaiting = $('#storyWaiting'), storyTitle = $('#storyTitle'), storyLengthSelect = $('#storyLengthSelect'), storyTimerSelect = $('#storyTimerSelect'), startStoryBtn = $('#startStoryBtn');
const storyTitleShow = $('#storyTitleShow'), storyLines = $('#storyLines'), storyTurnLabel = $('#storyTurnLabel'), storyTimerBlock = $('#storyTimerBlock'), storyTimer = $('#storyTimer'), storyNextPrompt = $('#storyNextPrompt'), storyLinesMeta = $('#storyLinesMeta'), storyFinishedOverlay = $('#storyFinishedOverlay'), storyAuthors = $('#storyAuthors'), storyReadButton = $('#storyReadButton');
const storyReadView = $('#storyReadView'), storyReadTitle = $('#storyReadTitle'), storyReadContent = $('#storyReadContent'), storyReadAuthors = $('#storyReadAuthors'), closeStoryReadBtn = $('#closeStoryReadBtn');
const storyInputWrap = $('#storyInputWrap'), storyInputLabel = $('#storyInputLabel'), storyInput = $('#storyInput'), storyInputHint = $('#storyInputHint'), submitStoryLineBtn = $('#submitStoryLineBtn');
const storyHostControls = $('#storyHostControls'), startStoryRoundBtn = $('#startStoryRoundBtn'), nextStoryPlayerBtn = $('#nextStoryPlayerBtn'), requestStoryFinalBtn = $('#requestStoryFinalBtn'), resetStoryBtn = $('#resetStoryBtn');
const roundExtra = $('#roundExtra');
const modeSelect = $('#modeSelect'), creatorName = $('#creatorName'), joinerName = $('#joinerName'), roomCode = $('#roomCode');
const completeBtn = $('#completeBtn'), newRoundBtn = $('#newRoundBtn');
const letterText = $('#letterText'), roundNo = $('#roundNo'), roundNo2 = $('#roundNo2'), currentLetter = $('#currentLetter');
const myTotal = $('#myTotal'), scorebar = $('#scorebar'), myInputs = $('#myInputs');
const answersTableWrap = $('#answersTableWrap'), answerStage = $('#answerStage'), scoringStage = $('#scoringStage');
const leaderboard = $('#leaderboard');
const letterPickerWrap = $('#letterPickerWrap'), letterPicker = $('#letterPicker');
const headerLetterPickerWrap = $('#headerLetterPickerWrap'), headerLetterPicker = $('#headerLetterPicker');
const modeIcon = $('#modeIcon'), modeHeroIcon = $('#modeHeroIcon'); const waitingNotice = $('#waitingNotice');
const copyCodeBtn = $('#copyCodeBtn'); const endGameBtn = $('#endGameBtn');
const cardsLobbyConfig = $('#cardsLobbyConfig'), cardsLobbyHand = $('#cardsLobbyHand'), cardsLobbyTable = $('#cardsLobbyTable'), cardsLobbyTimer = $('#cardsLobbyTimer');
const cardsStage = $('#cardsStage'), cardsStatusText = $('#cardsStatusText');
const cardsTurnName = $('#cardsTurnName'), cardsTurnRemaining = $('#cardsTurnRemaining'), cardsTimerBlockEl = $('#cardsTimerBlock'), cardsTimerEl = $('#cardsTimer'), cardsTurnNumber = $('#cardsTurnNumber');
const cardsTable = $('#cardsTable'), cardsLastPlay = $('#cardsLastPlay'), cardsLastWord = $('#cardsLastWord'), cardsLastPlayer = $('#cardsLastPlayer');
const cardsPlayerPanel = $('#cardsPlayerPanel'), cardsHand = $('#cardsHand'), cardsWordInput = $('#cardsWordInput'), cardsJokerWrap = $('#cardsJokerWrap'), cardsJokerSelect = $('#cardsJokerSelect');
const cardsPlayBtn = $('#cardsPlayBtn'), cardsPassBtn = $('#cardsPassBtn'), cardsSwitchBtn = $('#cardsSwitchBtn');
const cardsHostPanel = $('#cardsHostPanel'), cardsPendingBlock = $('#cardsPendingBlock'), cardsPendingWord = $('#cardsPendingWord'), cardsPendingInfo = $('#cardsPendingInfo');
const cardsApproveBtn = $('#cardsApproveBtn'), cardsRejectBtn = $('#cardsRejectBtn'), cardsForceNextBtn = $('#cardsForceNextBtn'), cardsHostFinishBtn = $('#cardsHostFinishBtn'), cardsReturnBtn = $('#cardsReturnBtn'), cardsStartNextBtn = $('#cardsStartNextBtn');
const cardsResults = $('#cardsResults'), cardsResultsList = $('#cardsResultsList'), cardsResultsMeta = $('#cardsResultsMeta'), cardsAggregateList = $('#cardsAggregateList'), cardsResultsTotals = $('#cardsResultsTotals');
const hangmanLobbyConfig = $('#hangmanLobbyConfig'), hangmanLangSelect = $('#hangmanLangSelect'), hangmanLengthSelect = $('#hangmanLengthSelect'), hangmanDifficultySelect = $('#hangmanDifficultySelect');
const hangmanStage = $('#hangmanStage'), hangmanSvgWrap = $('#hangmanSvgWrap'), hangmanWordMask = $('#hangmanWordMask'), hangmanWordReveal = $('#hangmanWordReveal'), hangmanStatusText = $('#hangmanStatusText'), hangmanAttemptsLeft = $('#hangmanAttemptsLeft'), hangmanKeyboard = $('#hangmanKeyboard');
const hangmanLeaderboard = $('#hangmanLeaderboard'), hangmanRoundResult = $('#hangmanRoundResult'), hangmanHostActions = $('#hangmanHostActions'), hangmanNextRoundBtn = $('#hangmanNextRoundBtn'), hangmanBackLobbyBtn = $('#hangmanBackLobbyBtn'), hangmanEndGameBtn = $('#hangmanEndGameBtn');

function toast(msg) { const d = document.createElement('div'); d.className = 'glass rounded-xl px-4 py-2 mb-2 text-sm'; d.innerHTML = msg; $('#toast').appendChild(d); setTimeout(() => d.remove(), 3600) }

// ===== Game Config =====
const MODES = {
  "آخر حرف كومبليت": ["ولد", "بنت", "نبات او اكلة", "جماد", "حيوان", "بلاد"],
  "حروف كومبليت": ["ولد", "بنت", "نبات او اكلة", "جماد", "حيوان", "بلاد"],
  "سيما كومبليت": ["ممثل", "ممثلة", "عمل فني (فيلم او مسلسل او مسرحية)", "مطرب", "مطربة", "اغنية"],
  "افيهات كومبليت": ["افيه كوميدي", "قائل الافيه", "فيلم ايه؟", "فيلم كوميدي", "افيه في نفس الفيلم"],
  "كورة كومبليت": ["لاعب كرة مصري", "نادي مصري", "لاعب كرة اجنبي", "نادي اجنبي", "حكم كرة", "مدرب كرة"],
  "كوِّن كلمة": ["كلمة 1", "كلمة 2"],
  "راندم كومبليت": ["إجابة 1", "إجابة 2"],
  "كروت كومبليت": [],
  "ستوري كومبليت": [],
  "Hang Man": []
};
const ARABIC_LETTERS = ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];
const RAND_CATS = ["ولد", "بنت", "ممثل", "ممثلة", "نبات", "جماد", "حيوان", "بلاد", "عمل فني (فيلم او مسلسل او مسرحية فقط)", "أغنية"];
const HARD_LETTERS = new Set(["ث", "خ", "ذ", "ص", "ض", "ط", "ظ", "غ", "ق"]);
const WORDS_MODE_EASY_LETTERS = ARABIC_LETTERS.filter(l => !HARD_LETTERS.has(l));
const WORDS_MODE_HARD_LETTERS = ARABIC_LETTERS.filter(l => HARD_LETTERS.has(l));
const RANDOM_MODE_EXCLUDED_LETTERS = new Set(["ظ", "ذ", "ث"]);
const RANDOM_MODE_COOLDOWN_LETTERS = new Set(["خ", "ص", "ض", "ط", "غ", "ق"]);
const AFIHAT_HINT_CATEGORIES = new Set(["افيه كوميدي", "فيلم كوميدي"]);
const CARDS_MODE_NAME = "كروت كومبليت";
const CARDS_EASY_LETTERS = ARABIC_LETTERS.filter(l => !HARD_LETTERS.has(l));
const CARDS_HARD_LETTERS = Array.from(HARD_LETTERS);
const CARDS_HARD_CHANCE = 0.2;
const CARDS_HISTORY_LIMIT = 30;
const CARDS_DOUBLE_CLICK_WINDOW = 380;
const HANGMAN_MODE_NAME = 'Hang Man';
const HANGMAN_MAX_WRONG = 5;
const HANGMAN_ARABIC_ALPHABET = ["ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"];
const HANGMAN_ENGLISH_ALPHABET = 'abcdefghijklmnopqrstuvwxyz'.split('');
const HANGMAN_LENGTH_KEYS = ['3_letters', '4_letters', '5_letters'];
let HANGMAN_WORD_BANK = null;

function pickNDistinct(arr, n) {
  const pool = arr.slice();
  const out = [];
  for (let i = 0; i < n && pool.length; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}

function drawRandomAndRemove(pool) {
  if (!Array.isArray(pool) || pool.length === 0) return null;
  const idx = Math.floor(Math.random() * pool.length);
  return pool.splice(idx, 1)[0];
}

function shuffleArray(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function pickWithRecency(pool, recent, maxRecent) {
  if (!Array.isArray(pool) || pool.length === 0) return null;
  const recentSet = new Set(recent);
  const filtered = pool.filter(item => !recentSet.has(item));
  const working = filtered.length ? filtered : pool.slice();
  const choice = working[Math.floor(Math.random() * working.length)];
  if (choice === undefined) return null;
  recent.push(choice);
  while (recent.length > maxRecent) {
    recent.shift();
  }
  return choice;
}

function generateWordsModeLetters() {
  const easyPool = WORDS_MODE_EASY_LETTERS.slice();
  const hardPool = WORDS_MODE_HARD_LETTERS.slice();
  const letters = [];
  const canUseHard = !lastWordsRoundHadHardLetter;
  const useHardThisRound = canUseHard && hardPool.length > 0 && Math.random() < 0.45;

  if (useHardThisRound) {
    const hardLetter = drawRandomAndRemove(hardPool);
    if (hardLetter) letters.push(hardLetter);
  }

  while (letters.length < 3 && easyPool.length) {
    const letter = drawRandomAndRemove(easyPool);
    if (letter) letters.push(letter);
  }

  if (letters.length < 3) {
    const backupPool = ARABIC_LETTERS.filter(l => !letters.includes(l) && (!HARD_LETTERS.has(l) || !useHardThisRound));
    while (letters.length < 3 && backupPool.length) {
      const letter = drawRandomAndRemove(backupPool);
      if (letter) letters.push(letter);
    }
  }

  if (letters.length < 3) {
    lastWordsRoundHadHardLetter = false;
    return pickNDistinct(ARABIC_LETTERS, 3);
  }

  shuffleArray(letters);
  lastWordsRoundHadHardLetter = !!useHardThisRound;
  return letters;
}

function selectRandomModeLetter() {
  const basePool = ARABIC_LETTERS.filter(l => !RANDOM_MODE_EXCLUDED_LETTERS.has(l));
  const lockActive = randomHardLetterCooldown > 0;
  const allowedPool = lockActive ? basePool.filter(l => !RANDOM_MODE_COOLDOWN_LETTERS.has(l)) : basePool.slice();
  const poolToUse = allowedPool.length ? allowedPool : basePool;
  const letter = pickWithRecency(poolToUse, recentRandomLetters, 4) || basePool[0] || 'ا';
  if (lockActive) {
    randomHardLetterCooldown = Math.max(0, randomHardLetterCooldown - 1);
  }
  if (RANDOM_MODE_COOLDOWN_LETTERS.has(letter)) {
    randomHardLetterCooldown = 5;
  }
  return letter;
}

function selectRandomModeCategory() {
  const maxRecent = Math.min(5, RAND_CATS.length);
  return pickWithRecency(RAND_CATS, recentRandomCategories, maxRecent) || RAND_CATS[0];
}

function generateCardLetters(count) {
  const easyPool = CARDS_EASY_LETTERS.slice();
  const hardPool = CARDS_HARD_LETTERS.slice();
  const letters = [];
  let hardUsed = false;
  while (letters.length < count) {
    let letter = null;
    const useHard = !hardUsed && hardPool.length && Math.random() < CARDS_HARD_CHANCE;
    if (useHard) {
      letter = drawRandomAndRemove(hardPool);
      hardUsed = true;
    } else if (easyPool.length) {
      letter = drawRandomAndRemove(easyPool);
    } else if (!hardUsed && hardPool.length) {
      letter = drawRandomAndRemove(hardPool);
      hardUsed = true;
    } else {
      letter = ARABIC_LETTERS[Math.floor(Math.random() * ARABIC_LETTERS.length)];
      if (HARD_LETTERS.has(letter)) {
        if (hardUsed) continue;
        hardUsed = true;
      }
    }
    if (letter === null || letter === undefined) continue;
    letters.push(letter);
  }
  return letters.slice(0, count);
}

function buildCardsTable(tableSize) {
  const letters = generateCardLetters(tableSize);
  return letters.map((letter) => ({
    id: randomId('table'),
    letter,
    type: 'letter',
    hard: HARD_LETTERS.has(letter),
    createdAt: Date.now()
  }));
}

function createCardsHand(letterCount, jokerCount) {
  const letters = generateCardLetters(letterCount);
  const hand = letters.map((letter) => ({
    id: randomId('hand'),
    letter,
    type: 'letter',
    hard: HARD_LETTERS.has(letter)
  }));
  for (let i = 0; i < jokerCount; i++) {
    hand.push({ id: randomId('joker'), letter: 'J', type: 'joker' });
  }
  return shuffleArray(hand);
}

function findNextCardsPlayer(cards, startIndex) {
  const order = Array.isArray(cards?.turnOrder) ? cards.turnOrder.slice() : [];
  if (!order.length) return { nextPlayerId: null, nextIndex: 0 };
  const players = cards.players || {};
  const total = order.length;
  const baseIndex = typeof startIndex === 'number' ? startIndex : (cards.currentTurnIndex || 0);
  for (let step = 1; step <= total; step++) {
    const idx = (baseIndex + step) % total;
    const pid = order[idx];
    const hand = Array.isArray(players[pid]?.hand) ? players[pid].hand : [];
    if (hand.length > 0) {
      return { nextPlayerId: pid, nextIndex: idx };
    }
  }
  return { nextPlayerId: null, nextIndex: baseIndex };
}

function summarizeCardsScores(cards) {
  const players = cards?.players || {};
  const remaining = {};
  let total = 0;
  Object.entries(players).forEach(([pid, state]) => {
    const handCount = Array.isArray(state?.hand) ? state.hand.length : 0;
    remaining[pid] = handCount;
    total += handCount;
  });
  const totals = {};
  Object.entries(remaining).forEach(([pid, rest]) => {
    const others = total - rest;
    const raw = (others - rest) * 10;
    totals[pid] = raw > 0 ? raw : 0;
  });
  return { remaining, totals, totalCards: total };
}

function pushCardsHistory(cards, entry) {
  if (!cards.history) cards.history = [];
  cards.history.push(entry);
  if (cards.history.length > CARDS_HISTORY_LIMIT) {
    cards.history = cards.history.slice(cards.history.length - CARDS_HISTORY_LIMIT);
  }
}

function cardsBuildFace(letter, { type = 'letter', size = 'hand' } = {}) {
  const isJoker = type === 'joker';
  if (isJoker) {
    return `<span class="cards-card-face cards-card-face-joker"><span class="cards-card-icon cards-card-icon-joker" aria-hidden="true">🃏</span></span>`;
  }
  const letterClasses = ['cards-card-letter'];
  if (size === 'table') letterClasses.push('cards-card-letter-table');
  return `<span class="cards-card-face"><span class="${letterClasses.join(' ')}">${letter}</span></span>`;
}

function resetModeTracking() {
  lastWordsRoundHadHardLetter = false;
  randomHardLetterCooldown = 0;
  recentRandomLetters = [];
  recentRandomCategories = [];
  storyFinishToken++;
  clearStoryFinishOverlayTimer();
}

function isStoryMode() { return CURRENT_MODE === "ستوري كومبليت"; }
function isCardsMode() { return CURRENT_MODE === CARDS_MODE_NAME; }
function isHangmanMode() { return CURRENT_MODE === HANGMAN_MODE_NAME; }

function setButtonLoading(btn, loading, text) {
  if (!btn) return;
  if (loading) {
    if (!btn.dataset.originalText) { btn.dataset.originalText = btn.textContent || ''; }
    if (text) { btn.textContent = text; }
    btn.disabled = true;
    btn.classList.add('btn-busy');
    btn.setAttribute('aria-busy', 'true');
  } else {
    btn.disabled = false;
    btn.classList.remove('btn-busy');
    btn.removeAttribute('aria-busy');
    if (btn.dataset.originalText) {
      btn.textContent = btn.dataset.originalText;
      delete btn.dataset.originalText;
    }
  }
}


// ===== State =====
let UID = null, GAME_ID = null, IS_HOST = false, PLAYER_NAME = '', CURRENT_MODE = null; let storyListener = null; let storyTimerInterval = null; let storyFinishTimeout = null; let storyFinishToken = 0; let latestStorySnapshot = null;
let CURRENT_ROUND_ID = null, CURRENT_ROUND_NUM = 0, CURRENT_LETTER = '-';
let queryParams = new URLSearchParams(location.search);
let roundListener = null, myAnswersListener = null; let cardsListener = null;
let lobbyPlayersUnsub = null, lobbySettingsUnsub = null;
let lastWordsRoundHadHardLetter = false;
let randomHardLetterCooldown = 0;
let recentRandomLetters = [];
let recentRandomCategories = [];
let cardsTimerInterval = null;
let cardsTurnDeadline = null;
let cardsTimerAutoPass = true;
let cardsLocalState = { selectedHandId: null, selectedHandType: null, selectedHandLetter: null, selectedTableIndex: null, lastTurnId: null, canAct: false, pendingMove: false, switchUsed: false, canForceNext: false };
let cardsLastHandClick = { id: null, ts: 0, count: 0 };
let cardsActionBusy = false;
let cardsScoringBusy = false;
let hangmanActionBusy = false;
let CURRENT_PLAYERS = {};
let LAST_AGG_CALLBACK = null;
let LAST_AGG_TOTALS = {};
let SERVER_TIME_OFFSET = 0;
const serverNow = () => Date.now() + SERVER_TIME_OFFSET;

// ===== Utils =====
const genCode = () => { const c = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let s = ''; for (let i = 0; i < 6; i++)s += c[Math.floor(Math.random() * c.length)]; return s };
const randomId = (prefix = 'c') => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
const getParam = (k) => new URLSearchParams(location.search).get(k);
const setParam = (k, v) => { const u = new URL(location.href); u.searchParams.set(k, v); history.replaceState({}, '', u) };
const removeParam = (k) => { const u = new URL(location.href); u.searchParams.delete(k); history.replaceState({}, '', u) };
const fillLetter = (sel) => { sel.innerHTML = ARABIC_LETTERS.map(l => `<option value="${l}">${l}</option>`).join(''); if (sel.options.length) sel.selectedIndex = 0; };
const slug = (s) => s
  .replace(/\s+/g, '_')
  .replace(/[()\/؟?!،.]/g, '')
  .replace(/\u0640/g, '')
  .toLowerCase();

function normalizeArabicWord(word = '') {
  return String(word)
    .trim()
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, '')
    .toLowerCase();
}

function normalizeHangmanLetter(letter = '', language = 'arabic') {
  const raw = String(letter || '').trim();
  if (!raw) return '';
  if (language === 'english') return raw.toLowerCase();
  return normalizeArabicWord(raw).charAt(0);
}

function getHangmanAlphabet(language = 'arabic') {
  return language === 'english' ? HANGMAN_ENGLISH_ALPHABET : HANGMAN_ARABIC_ALPHABET;
}

function renderHangmanFigure(step = 0) {
  const s = Math.max(0, Math.min(HANGMAN_MAX_WRONG, Number(step) || 0));
  const stroke = 'stroke="#f8fafc" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"';
  const head = s >= 1 ? `<circle cx="250" cy="160" r="28" ${stroke}></circle>` : '';
  const body = s >= 2 ? `<line x1="250" y1="188" x2="250" y2="272" ${stroke}></line>` : '';
  const rightArm = s >= 3 ? `<line x1="250" y1="214" x2="292" y2="246" ${stroke}></line>` : '';
  const leftArm = s >= 4 ? `<line x1="250" y1="214" x2="208" y2="246" ${stroke}></line>` : '';
  const legs = s >= 5
    ? `<line x1="250" y1="272" x2="214" y2="328" ${stroke}></line><line x1="250" y1="272" x2="286" y2="328" ${stroke}></line>`
    : '';
  return `<svg viewBox="0 0 420 420" role="img" aria-label="hangman-stage-${s}">
      <line x1="56" y1="360" x2="320" y2="360" ${stroke}></line>
      <line x1="96" y1="360" x2="96" y2="54" ${stroke}></line>
      <line x1="96" y1="54" x2="250" y2="54" ${stroke}></line>
      <line x1="250" y1="54" x2="250" y2="120" ${stroke}></line>
      ${head}${body}${rightArm}${leftArm}${legs}
    </svg>`;
}

async function loadHangmanWords() {
  if (HANGMAN_WORD_BANK) return HANGMAN_WORD_BANK;
  const res = await fetch('data/hangman-words.json', { cache: 'no-store' });
  if (!res.ok) throw new Error('failed_hangman_words');
  HANGMAN_WORD_BANK = await res.json();
  return HANGMAN_WORD_BANK;
}

function pickHangmanWord(bank, language = 'arabic', lengthKey = 'random') {
  const langRoot = language === 'english' ? bank?.english : bank?.arabic;
  if (!langRoot) return '';
  const key = lengthKey === 'random'
    ? HANGMAN_LENGTH_KEYS[Math.floor(Math.random() * HANGMAN_LENGTH_KEYS.length)]
    : lengthKey;
  const poolRaw = Array.isArray(langRoot[key]) ? langRoot[key] : [];
  if (!poolRaw.length) return '';
  const selected = poolRaw[Math.floor(Math.random() * poolRaw.length)] || '';
  return language === 'english' ? String(selected).trim().toLowerCase() : normalizeArabicWord(selected);
}

function buildHangmanMask(word = '', revealed = []) {
  const chars = Array.from(word);
  return chars.map((ch, idx) => (revealed[idx] ? ch : '-')).join(' ');
}

function pickRandomIndices(total = 0, count = 0) {
  const n = Math.max(0, Math.min(Number(total) || 0, Number(count) || 0));
  const pool = Array.from({ length: Number(total) || 0 }, (_, i) => i);
  const out = [];
  for (let i = 0; i < n && pool.length; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    out.push(pool.splice(idx, 1)[0]);
  }
  return out;
}

// ===== Auth with fallback =====
const auth = getAuth(app);
(async function bootAuth() {
  // Fast path: Check local storage first to render UI immediately
  // This bypasses the Firebase Auth hang on Safari
  let localUID = localStorage.getItem('COMPLETE_UID_V4');
  let authSuccess = false;

  // Attempt real Auth only if we don't have a specific reason to avoid it, 
  // or do it in background. 
  // However, for Safari, avoiding the blocking call is key.

  try {
    const authPromise = new Promise((resolve) => {
      const unsub = onAuthStateChanged(auth, async (user) => {
        if (user) {
          UID = user.uid;
          unsub();
          resolve(true); // Success
        } else {
          // No user logged in
          resolve(false);
        }
      });
    });

    // We race Auth check against a short timeout (1.5s)
    // If it takes too long, we assume network hang and use Local UID
    const result = await Promise.race([
      authPromise,
      new Promise(r => setTimeout(() => r(null), 1500))
    ]);

    if (result === true) {
      authSuccess = true;
    } else {
      // If result is false (not logged in) or null (timeout)
      // We check if we need to sign in
      if (!localUID && result === false) {
        // Only try sign in if we usually don't have a local UID
        // And do it without awaiting to avoid UI block
        signInAnonymously(auth).catch(() => { });
      }
    }
  } catch (e) { }

  if (!UID) {
    if (auth.currentUser) {
      UID = auth.currentUser.uid;
    } else {
      // Use Local UID
      if (localUID) {
        UID = localUID;
      } else {
        UID = 'L' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('COMPLETE_UID_V4', UID);
      }
      console.log('Using Local UID:', UID);

      // Detect Safari/iPhone to show toast? No need.
      // We explicitly do NOT await signInAnonymously here to prevent the 60s hang.
      // If auth eventually connects, onAuthStateChanged (if we kept it) would fire, 
      // but we unsubscribed. This is fine. We stick to Local UID for this session 
      // to ensure stability.
    }
  }
  bootApp();
})();

// ===== App boot =====
startStoryBtn?.addEventListener('click', async () => { if (!IS_HOST) { toast('فقط المضيف يمكنه البدء'); return; } await startStory(); });
function bootApp() {
  // Reset connection state to fix potential socket hangs on Safari
  try { goOffline(db); setTimeout(() => goOnline(db), 50); } catch (e) { }

  let createBusy = false, joinBusy = false, lastCreateTouch = 0, lastJoinTouch = 0;

  // Restore name if available
  const savedName = localStorage.getItem('COMPLETE_LAST_NAME');
  if (savedName && creatorName) creatorName.value = savedName;
  if (savedName && joinerName) joinerName.value = savedName;

  const saveName = (n) => { if (n) localStorage.setItem('COMPLETE_LAST_NAME', n); };

  // Accordion Logic
  const toggleCreateBtn = document.getElementById('toggleCreateBtn');
  const createGameForm = document.getElementById('createGameForm');
  const arrowCreate = document.getElementById('arrowCreate');

  const toggleJoinBtn = document.getElementById('toggleJoinBtn');
  const joinGameForm = document.getElementById('joinGameForm');
  const arrowJoin = document.getElementById('arrowJoin');

  const showCreate = () => {
    createGameForm.classList.remove('hidden');
    createGameForm.classList.add('animate-fade-in-down');
    arrowCreate.style.transform = 'rotate(180deg)';
    joinGameForm.classList.add('hidden');
    arrowJoin.style.transform = 'rotate(0deg)';
  };
  const showJoin = () => {
    joinGameForm.classList.remove('hidden');
    joinGameForm.classList.add('animate-fade-in-down');
    arrowJoin.style.transform = 'rotate(180deg)';
    createGameForm.classList.add('hidden');
    arrowCreate.style.transform = 'rotate(0deg)';
  };

  if (toggleCreateBtn) {
    toggleCreateBtn.addEventListener('click', () => {
      const isHidden = createGameForm.classList.contains('hidden');
      if (isHidden) showCreate();
      else { createGameForm.classList.add('hidden'); arrowCreate.style.transform = 'rotate(0deg)'; }
    });
  }
  if (toggleJoinBtn) {
    toggleJoinBtn.addEventListener('click', () => {
      const isHidden = joinGameForm.classList.contains('hidden');
      if (isHidden) showJoin();
      else { joinGameForm.classList.add('hidden'); arrowJoin.style.transform = 'rotate(0deg)'; }
    });
  }

  const handleCreate = async (ev) => {
    if (ev.type === 'touchend') {
      lastCreateTouch = Date.now();
      ev.preventDefault();
    } else if (Date.now() - lastCreateTouch < 400) {
      return;
    }
    if (createBusy) return;
    const name = (creatorName?.value || '').trim();
    const mode = modeSelect?.value;
    if (!name) { toast('رجاء اكتب اسمك أولاً'); return; }
    saveName(name);
    if (!UID) { toast('جاري تهيئة الاتصال... جرّب خلال لحظات'); return; }
    createBusy = true;
    setButtonLoading(createBtn, true, '... جارٍ إنشاء الغرفة');
    try {
      creatorName?.blur();
      const code = genCode();
      await createGame(code, name, mode);
    } catch (err) {
      console.error('create room failed', err);
      // Suppress toast as we are optimistic
    } finally {
      createBusy = false;
      setButtonLoading(createBtn, false);
    }
  };

  const handleJoin = async (ev) => {
    if (ev.type === 'touchend') {
      lastJoinTouch = Date.now();
      ev.preventDefault();
    } else if (Date.now() - lastJoinTouch < 400) {
      return;
    }
    if (joinBusy) return;
    const name = (joinerName?.value || '').trim();
    const code = (roomCode?.value || '').trim().toUpperCase();
    if (!name || !code) { toast('أدخل الاسم ورمز الغرفة'); return; }
    saveName(name);
    if (!UID) { toast('جاري تهيئة الاتصال... جرّب خلال لحظات'); return; }
    joinBusy = true;
    setButtonLoading(joinBtn, true, '... جارٍ الانضمام');
    try {
      joinerName?.blur();
      roomCode?.blur();
      await joinGame(code, name);
    } catch (err) {
      console.error('join room failed', err);
      // Suppress toast
    } finally {
      joinBusy = false;
      setButtonLoading(joinBtn, false);
    }
  };

  if (createBtn) {
    createBtn.addEventListener('click', handleCreate);
    createBtn.addEventListener('touchend', handleCreate, { passive: false });
  }

  if (joinBtn) {
    joinBtn.addEventListener('click', handleJoin);
    joinBtn.addEventListener('touchend', handleJoin, { passive: false });
  }

  copyLinkBtn.addEventListener('click', async () => {
    if (!GAME_ID) { toast('لا توجد غرفة حالياً'); return; }
    try { await navigator.clipboard.writeText(GAME_ID); toast('تم نسخ كود الغرفة ✅') } catch (e) { toast('انسخ الكود: ' + GAME_ID) }
  });

  if (copyCodeBtn) { copyCodeBtn.addEventListener('click', async () => { if (!GAME_ID) { toast('لا توجد غرفة حالياً'); return; } try { await navigator.clipboard.writeText(GAME_ID); toast('تم نسخ كود الغرفة ✅') } catch (e) { toast('انسخ الكود: ' + GAME_ID) } }); }
  if (endGameBtn) { endGameBtn.addEventListener('click', endGame); }

  enterGameBtn.addEventListener('click', () => { lobbyView.classList.add('hidden'); gameView.classList.remove('hidden'); updateWaiting(); });

  startRoundBtn.addEventListener('click', async () => {
    if (!IS_HOST) { toast('فقط المضيف يمكنه البدء'); return; }
    if (isStoryMode()) { await startStory(); return; }
    if (isHangmanMode()) { await startHangmanRound(); return; }
    const autoModes = ["كوِّن كلمة", "راندم كومبليت"];
    if (autoModes.includes(CURRENT_MODE)) {
      await startNewRound('AUTO');
    } else {
      const letter = letterPicker.value || ARABIC_LETTERS[0];
      await startNewRound(letter);
    }
  });

  newRoundBtn.addEventListener('click', async () => {
    if (!IS_HOST) return;
    if (isHangmanMode()) { await startHangmanRound(); return; }
    const letter = headerLetterPicker.value || ARABIC_LETTERS[0];
    await startNewRound(letter);
  });

  const g = getParam('g');
  if (g) { autoJoinGame(g); }

  // Refresh button handler
  $('#refreshBtn')?.addEventListener('click', () => {
    window.location.reload();
  });
}

// ===== Flows =====
async function autoJoinGame(code) {
  GAME_ID = code;
  // Optimistic check
  let exists = true;
  try {
    const s = await get(ref(db, `games/${GAME_ID}/settings`));
    if (!s.exists()) exists = false;
    else {
      const st = s.val(); CURRENT_MODE = st.mode || null; IS_HOST = (st.hostId === UID);
      const savedName = localStorage.getItem('COMPLETE_LAST_NAME');
      PLAYER_NAME = savedName || (IS_HOST ? 'المضيف' : ('ضيف-' + UID.slice(-4)));
    }
  } catch (e) {
    console.warn('AutoJoin check failed, assuming exists');
  }

  if (!exists) { toast('الغرفة غير موجودة'); return; }

  joinAsPlayer(PLAYER_NAME); // Fire and forget
  afterJoin();
  lobbyView.classList.remove('hidden');
  updateWaiting();
}

async function createGame(code, name, mode) {
  PLAYER_NAME = name; CURRENT_MODE = mode; IS_HOST = true; GAME_ID = code;
  // Optimistic update: Fire and forget
  Promise.all([
    set(ref(db, `games/${GAME_ID}`), {
      settings: { mode: CURRENT_MODE, hostId: UID, createdAt: Date.now(), status: 'lobby', currentRound: 0, currentRoundId: null },
      aggregateTotals: {}
    }),
    joinAsPlayer(name)
  ]).catch(err => console.error(err));

  afterJoin();
}

async function joinGame(code, name) {
  GAME_ID = code; PLAYER_NAME = name;

  // Race checking the room existence.
  let exists = true;
  let mode = null;
  let hostId = null;

  try {
    const checkPromise = get(ref(db, `games/${GAME_ID}/settings`));
    const timeoutPromise = new Promise(r => setTimeout(() => r('TIMEOUT'), 2500));

    const result = await Promise.race([checkPromise, timeoutPromise]);

    if (result === 'TIMEOUT') {
      console.log('Join check timed out, proceeding optimistically');
      // Optimistic defaults (will be corrected by listener if wrong)
      exists = true;
    } else {
      if (!result.exists()) { exists = false; }
      else {
        const st = result.val();
        mode = st.mode;
        hostId = st.hostId;
      }
    }
  } catch (e) {
    console.warn('Join check failed, proceeding optimistically', e);
  }

  if (!exists) { toast('الغرفة غير موجودة'); return }

  CURRENT_MODE = mode || CURRENT_MODE; // Update if we got it
  if (hostId) IS_HOST = (hostId === UID);

  joinAsPlayer(name); // Fire and forget
  afterJoin();
}

async function joinAsPlayer(name) {
  const pRef = ref(db, `games/${GAME_ID}/players/${UID}`);
  // Fire and forget set & onDisconnect
  set(pRef, { name, joinedAt: Date.now(), online: true }).catch(() => { });
  onDisconnect(pRef).update({ online: false }).catch(() => { });
  subscribeLobby(); subscribeRoundPointers();
}

function afterJoin() {
  setupView.classList.add('hidden'); lobbyView.classList.remove('hidden');
  gameCodeLabel.textContent = GAME_ID; modeLabel.textContent = CURRENT_MODE; hostLabel.textContent = IS_HOST ? `${PLAYER_NAME} (أنت)` : '—';
  const share = `${location.origin}${location.pathname}?g=${GAME_ID}`; shareUrlEl.textContent = share + (location.protocol === 'file:' ? '  (محلي)' : '');
  const autoLetter = (CURRENT_MODE === "كوِّن كلمة" || CURRENT_MODE === "راندم كومبليت");
  const storyMode = isStoryMode();
  const cardsMode = isCardsMode();
  const hangmanMode = isHangmanMode();
  startRoundBtn.classList.toggle('hidden', !IS_HOST || storyMode);
  if (IS_HOST && !storyMode) { startRoundBtn.classList.remove('hidden'); }
  letterPickerWrap.classList.toggle('hidden', !IS_HOST || autoLetter || storyMode || cardsMode || hangmanMode);
  if (IS_HOST && !autoLetter && !storyMode && !cardsMode && !hangmanMode) fillLetter(letterPicker);
  if (cardsLobbyConfig) {
    cardsLobbyConfig.classList.toggle('hidden', !IS_HOST || !cardsMode);
  }
  if (hangmanLobbyConfig) {
    hangmanLobbyConfig.classList.toggle('hidden', !IS_HOST || !hangmanMode);
  }
  if (copyCodeBtn) {
    copyCodeBtn.classList.toggle('hidden', !IS_HOST);
    if (IS_HOST) copyCodeBtn.classList.remove('hidden');
  }
  if (endGameBtn) {
    endGameBtn.classList.toggle('hidden', !IS_HOST);
    if (IS_HOST) endGameBtn.classList.remove('hidden');
  }
  setParam('g', GAME_ID);
  updateModeIcons();
  if (storyMode) {
    attachStoryListeners();
  }
  if (hangmanMode) {
    renderHangmanLobbyLeaderboard();
  }
  aggregateTotals();
}

function updateModeIcons() {
  const mapping = {
    "حروف كومبليت": "icons/horouf.svg",
    "سيما كومبليت": "icons/sema.svg",
    "كورة كومبليت": "icons/kora.svg",
    "افيهات كومبليت": "icons/afihat.svg",
    "كوِّن كلمة": "icons/brand.svg",
    "راندم كومبليت": "icons/brand.svg",
    "كروت كومبليت": "icons/brand.svg",
    "ستوري كومبليت": "icons/brand.svg",
    "Hang Man": "icons/brand.svg",
  };
  const src = mapping[CURRENT_MODE] || "icons/brand.svg";
  modeIcon.src = src; modeHeroIcon.src = src; $('#modeBadge').textContent = CURRENT_MODE || '-';
}

function subscribeLobby() {
  if (lobbyPlayersUnsub) { lobbyPlayersUnsub(); lobbyPlayersUnsub = null; }
  lobbyPlayersUnsub = onValue(ref(db, `games/${GAME_ID}/players`), (snap) => {
    const players = snap.val() || {}; CURRENT_PLAYERS = players;
    playersList.innerHTML = '';
    Object.entries(players).forEach(([pid, p]) => {
      const el = document.createElement('div'); el.className = `chip px-3 py-2 rounded-xl flex items-center gap-2 ${pid === UID ? 'bg-cyan-500/15 border-cyan-400/30' : ''}`;
      const initial = (p.name || '؟').toString().trim().charAt(0);
      el.innerHTML = `<span class="w-6 h-6 rounded-lg grid place-items-center bg-white/10 border border-white/15 text-xs">${initial}</span> <b>${p.name}</b>` + (pid === (IS_HOST ? UID : 'x') ? ' <span class="text-xs text-white/60">(المضيف)</span>' : '');
      playersList.appendChild(el); if (p && p.name && pid === (IS_HOST ? UID : 'x')) hostLabel.textContent = p.name + ' (أنت)';
    });
    if (Object.keys(LAST_AGG_TOTALS).length) {
      renderCumulativeLeaderboard(LAST_AGG_TOTALS);
    }
  });

  if (lobbySettingsUnsub) { lobbySettingsUnsub(); lobbySettingsUnsub = null; }
  lobbySettingsUnsub = onValue(ref(db, `games/${GAME_ID}/settings`), (snap) => {
    const st = snap.val() || {};
    const incomingMode = st.mode;
    if (incomingMode && incomingMode !== CURRENT_MODE) {
      resetModeTracking();
    }
    CURRENT_MODE = incomingMode;
    IS_HOST = (st.hostId === UID);

    if (st.status === 'ended') {
      const url = new URL(location.href);
      url.searchParams.delete('g');
      window.location.href = url.href;
      return;
    }

    const autoLetter = (CURRENT_MODE === "كوِّن كلمة" || CURRENT_MODE === "راندم كومبليت");
    const isStory = (CURRENT_MODE === "ستوري كومبليت");
    const isCards = isCardsMode();
    const isHangman = isHangmanMode();
    // Controls visibility for round controls
    startRoundBtn.classList.toggle('hidden', !IS_HOST || isStory);
    if (IS_HOST && !isStory) { startRoundBtn.classList.remove('hidden'); }
    letterPickerWrap.classList.toggle('hidden', !IS_HOST || autoLetter || isStory || isCards || isHangman);
    // inside lobby letter picker: hide the select if auto/random/story
    const lpLabel = letterPickerWrap.querySelector('label');
    if (lpLabel) lpLabel.classList.toggle('hidden', autoLetter || isStory || isCards || isHangman);
    if (letterPicker) letterPicker.classList.toggle('hidden', autoLetter || isStory || isCards || isHangman);
    if (cardsLobbyConfig) {
      cardsLobbyConfig.classList.toggle('hidden', !IS_HOST || !isCards);
    }
    if (hangmanLobbyConfig) {
      hangmanLobbyConfig.classList.toggle('hidden', !IS_HOST || !isHangman);
    }

    headerLetterPickerWrap.classList.toggle('hidden', !IS_HOST || !st.currentRoundId);
    // inside header picker: hide the select if auto/random/story, but keep the New Round button
    const hpLabel = headerLetterPickerWrap.querySelector('label');
    if (hpLabel) hpLabel.classList.toggle('hidden', autoLetter || isStory || isCards || isHangman);
    if (headerLetterPicker) headerLetterPicker.classList.toggle('hidden', autoLetter || isStory || isCards || isHangman);

    if (copyCodeBtn) {
      copyCodeBtn.classList.toggle('hidden', !IS_HOST);
      if (IS_HOST) copyCodeBtn.classList.remove('hidden');
    }
    if (endGameBtn) {
      endGameBtn.classList.toggle('hidden', !IS_HOST);
      if (IS_HOST) endGameBtn.classList.remove('hidden');
    }
    if (IS_HOST && !autoLetter && !isStory && !isCards && !isHangman) { fillLetter(letterPicker); fillLetter(headerLetterPicker); }
    // Update button text in story mode
    if (isStory) { startRoundBtn.textContent = 'ابدأ القصة'; } else { startRoundBtn.textContent = 'ابدأ الجولة'; }
    if (isStory) {
      if (!storyListener) attachStoryListeners();
    } else {
      storyStage?.classList.add('hidden');
      storySetup?.classList.add('hidden');
      storyPlay?.classList.add('hidden');
      storyWaiting?.classList.add('hidden');
      clearStoryTimer();
      if (storyListener) { off(storyListener); storyListener = null; }
    }
    if (!isHangman) {
      hangmanStage?.classList.add('hidden');
    }
    updateModeIcons();
  });
}

function subscribeRoundPointers() {
  onValue(ref(db, `games/${GAME_ID}/settings/currentRound`), (snap) => {
    CURRENT_ROUND_NUM = snap.val() || 0; roundNo.textContent = roundNo2.textContent = CURRENT_ROUND_NUM || '-'; scorebar.classList.toggle('hidden', !CURRENT_ROUND_NUM);
  });
  onValue(ref(db, `games/${GAME_ID}/settings/currentRoundId`), (snap) => {
    const rid = snap.val(); if (rid === CURRENT_ROUND_ID) { updateWaiting(); return; } CURRENT_ROUND_ID = rid; attachRoundListeners(); updateWaiting();
  });
}

function updatePlaceholdersWithCurrentLetter(r) {
  if (isCardsMode()) return;
  const cats = (MODES[CURRENT_MODE] || []);
  const endsMode = (CURRENT_MODE === 'آخر حرف كومبليت');
  const isWords = (CURRENT_MODE === 'كوِّن كلمة');
  const isRand = (CURRENT_MODE === 'راندم كومبليت');
  const isAfihat = (CURRENT_MODE === 'افيهات كومبليت');
  const lettersStr = (r && Array.isArray(r.letters)) ? (r.letters.join(' - ')) : CURRENT_LETTER;
  const randCat = r && r.randomCategory ? r.randomCategory : null;
  cats.forEach(function (c) {
    const k = slug(c);
    const inp = document.querySelector('#myInputs input[data-cat="' + k + '"]');
    if (!inp) return;
    if (isWords) {
      inp.placeholder = 'كلمة تحتوي على الأحرف: ' + lettersStr;
    } else if (isRand) {
      inp.placeholder = 'إجابة تبدأ بحرف ' + CURRENT_LETTER + (randCat ? (' • الفئة: ' + randCat) : '');
    } else if (isAfihat && !AFIHAT_HINT_CATEGORIES.has(c)) {
      inp.placeholder = '';
    } else if (endsMode) {
      inp.placeholder = 'أدخل إجابة تنتهي بحرف ' + CURRENT_LETTER;
    } else {
      inp.placeholder = 'أدخل إجابة تبدأ بحرف ' + CURRENT_LETTER;
    }
  });
}


function attachRoundListeners() {
  if (roundListener) { off(roundListener); roundListener = null; }
  if (myAnswersListener) { off(myAnswersListener); myAnswersListener = null; }
  if (storyListener) { off(storyListener); storyListener = null; }
  if (cardsListener) { off(cardsListener); cardsListener = null; clearCardsTimer(); }
  if (isStoryMode()) {
    attachStoryListeners();
    return;
  }
  if (isCardsMode()) {
    attachCardsListeners();
    return;
  }
  if (isHangmanMode()) {
    attachHangmanListeners();
    return;
  }
  if (!CURRENT_ROUND_ID) {
    updateWaiting();
    return;
  }
  roundListener = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}`);
  onValue(roundListener, (s) => {
    const r = s.val() || {};
    // Determine letter/details per mode
    if (Array.isArray(r.letters) && r.letters.length) {
      CURRENT_LETTER = r.letters.join(' - ');
      if (roundExtra) roundExtra.textContent = '';
    } else {
      CURRENT_LETTER = r.letter || '-';
      if (roundExtra && r.randomCategory) roundExtra.textContent = '• الفئة: ' + r.randomCategory;
      else if (roundExtra) roundExtra.textContent = '';
    }
    currentLetter.textContent = letterText.textContent = CURRENT_LETTER; updatePlaceholdersWithCurrentLetter(r);
    const stage = r.status || 'open';
    answerStage.classList.toggle('hidden', stage !== 'open');
    scoringStage.classList.toggle('hidden', stage === 'open');
    headerLetterPickerWrap.classList.toggle('hidden', !IS_HOST || stage === 'open');
    waitingNotice.classList.add('hidden');
    if (stage === 'complete') { renderScoring(r); aggregateTotals(); }
    lobbyView.classList.add('hidden'); gameView.classList.remove('hidden');
  });

  buildMyInputs();
  const myPath = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/answers/${UID}`);
  myAnswersListener = myPath;
  onValue(myPath, (s) => {
    const a = s.val() || {}; const cats = MODES[CURRENT_MODE] || [];
    const allHave = cats.every(c => (a[slug(c)] || '').trim().length > 0);
    completeBtn.classList.toggle('hidden', !allHave || answerStage.classList.contains('hidden'));
    cats.forEach(c => { const k = slug(c); const inp = myInputs.querySelector(`input[data-cat="${k}"]`); if (!inp) return; if (document.activeElement === inp) return; if (typeof a[k] === 'string' && a[k] !== inp.value) inp.value = a[k]; });
  });
}


function updateWaiting() {
  if (!GAME_ID) return;
  if (isStoryMode()) {
    storyStage?.classList.remove('hidden');
    lobbyView.classList.add('hidden'); gameView.classList.remove('hidden');
    waitingNotice.classList.add('hidden'); answerStage.classList.add('hidden'); scoringStage.classList.add('hidden');
    return;
  }
  if (isCardsMode()) {
    if (!CURRENT_ROUND_ID) {
      cardsStage?.classList.add('hidden');
      answerStage.classList.add('hidden');
      scoringStage.classList.add('hidden');
      if (IS_HOST) {
        waitingNotice.classList.add('hidden');
        lobbyView.classList.remove('hidden');
        gameView.classList.add('hidden');
      } else {
        lobbyView.classList.add('hidden');
        gameView.classList.remove('hidden');
        waitingNotice.classList.remove('hidden');
      }
      return;
    }
    storyStage?.classList.add('hidden');
    answerStage.classList.add('hidden');
    scoringStage.classList.add('hidden');
    waitingNotice.classList.add('hidden');
    lobbyView.classList.add('hidden');
    gameView.classList.remove('hidden');
    cardsStage?.classList.remove('hidden');
    return;
  }
  if (isHangmanMode()) {
    storyStage?.classList.add('hidden');
    cardsStage?.classList.add('hidden');
    answerStage.classList.add('hidden');
    scoringStage.classList.add('hidden');
    if (!CURRENT_ROUND_ID) {
      waitingNotice.classList.add('hidden');
      hangmanStage?.classList.add('hidden');
      lobbyView.classList.remove('hidden');
      gameView.classList.add('hidden');
      renderHangmanLobbyLeaderboard();
      return;
    }
    waitingNotice.classList.add('hidden');
    lobbyView.classList.add('hidden');
    gameView.classList.remove('hidden');
    hangmanStage?.classList.remove('hidden');
    return;
  }
  if (!CURRENT_ROUND_ID) {
    if (IS_HOST) {
      waitingNotice.classList.add('hidden');
      answerStage.classList.add('hidden');
      scoringStage.classList.add('hidden');
      lobbyView.classList.remove('hidden');
      gameView.classList.add('hidden');
    } else {
      lobbyView.classList.add('hidden');
      gameView.classList.remove('hidden');
      waitingNotice.classList.remove('hidden');
      answerStage.classList.add('hidden');
      scoringStage.classList.add('hidden');
    }
  }
}

function buildMyInputs() {
  if (isStoryMode() || isCardsMode() || isHangmanMode()) { myInputs.innerHTML = ''; return; }
  const cats = MODES[CURRENT_MODE] || []; myInputs.innerHTML = '';
  cats.forEach((c) => {
    const key = slug(c); const wrap = document.createElement('div'); wrap.className = 'grid md:grid-cols-3 items-center gap-2';
    wrap.innerHTML = `<label class="text-white/80">${c}</label><input data-cat="${key}" type="text" class="md:col-span-2 w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 focus:border-cyan-400/60" placeholder="">`;
    const input = wrap.querySelector('input');
    input.addEventListener('change', () => saveAnswer(key, input.value));
    input.addEventListener('keyup', (e) => { if (e.key === 'Enter') saveAnswer(key, input.value) });
    myInputs.appendChild(wrap);
  });
  updatePlaceholdersWithCurrentLetter();
  if (CURRENT_ROUND_ID) { get(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/answers/${UID}`)).then(s => { const a = s.val() || {}; Object.entries(a).forEach(([k, v]) => { const inp = myInputs.querySelector(`input[data-cat="${k}"]`); if (inp) inp.value = v; }); }); }
}

async function saveAnswer(key, value) { if (!CURRENT_ROUND_ID) return; await set(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/answers/${UID}/${key}`), (value || '').trim()); }

function renderScoring(r) {
  if (isCardsMode()) return;
  const cats = MODES[CURRENT_MODE] || []; get(ref(db, `games/${GAME_ID}/players`)).then(ps => {
    const players = ps.val() || {}; const pids = Object.keys(players);
    const table = document.createElement('table'); table.className = 'w-full text-sm';
    const thead = document.createElement('thead'); const htr = document.createElement('tr'); htr.innerHTML = `<th class="p-2 text-left">اللاعب</th>` + cats.map(c => `<th class="p-2">${c}</th>`).join('') + `<th class="p-2">المجموع</th>`; thead.appendChild(htr); table.appendChild(thead);
    const tbody = document.createElement('tbody');

    pids.forEach(pid => {
      const tr = document.createElement('tr'); tr.className = pid === UID ? 'bg-cyan-500/10' : ''; const name = players[pid].name || 'لاعب'; const ans = (r.answers && r.answers[pid]) || {}; const scoresRow = (r.scores && r.scores[pid]) || {};
      const firstTd = document.createElement('td'); firstTd.className = 'p-2 font-bold whitespace-nowrap'; firstTd.textContent = name + (pid === UID ? ' (أنا)' : ''); tr.appendChild(firstTd);

      cats.forEach(c => {
        const key = slug(c); const td = document.createElement('td'); td.className = 'p-2 align-top'; const ansText = ans[key] || '—';
        if (pid === UID) {
          const wrap = document.createElement('div'); wrap.className = 'space-y-1';
          const aEl = document.createElement('div'); aEl.className = 'px-2 py-1 rounded-lg bg-white/5 border border-white/10'; aEl.textContent = ansText;
          const sel = document.createElement('select'); sel.className = 'mt-1 w-full px-2 py-1 rounded-lg bg-white/10 border border-white/15 focus:border-cyan-400/60';[0, 5, 10].forEach(v => { const o = document.createElement('option'); o.value = v; o.textContent = v; sel.appendChild(o) }); sel.value = scoresRow[key] ?? 0;
          sel.addEventListener('change', async () => { const v = Number(sel.value); await set(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/scores/${UID}/${key}`), v); await recomputeRoundTotalFor(UID) });
          wrap.appendChild(aEl); wrap.appendChild(sel); td.appendChild(wrap);
        } else {
          const sc = Number(scoresRow[key] || 0); const badge = document.createElement('span'); badge.className = 'ml-2 text-xs px-2 py-0.5 rounded-lg border'; badge.textContent = String(sc); td.innerHTML = `<div class="px-2 py-1 rounded-lg bg-white/5 border border-white/10">${ansText}</div>`; td.appendChild(badge);
        }
        tr.appendChild(td);
      });

      const totalTd = document.createElement('td'); totalTd.className = 'p-2 text-center font-black'; totalTd.textContent = (r.totals && r.totals[pid]) || 0; tr.appendChild(totalTd); tbody.appendChild(tr);
    });

    table.appendChild(tbody); answersTableWrap.innerHTML = ''; answersTableWrap.appendChild(table);
  })
}

async function recomputeRoundTotalFor(pid) { if (!CURRENT_ROUND_ID) return; const s = await get(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/scores/${pid}`)); const scores = s.val() || {}; let sum = 0; Object.values(scores).forEach(v => sum += Number(v || 0)); await set(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/totals/${pid}`), sum); aggregateTotals(); }

function renderCumulativeLeaderboard(totalsMap = {}, callback) {
  LAST_AGG_TOTALS = { ...totalsMap };
  const applyRender = (playersMap) => {
    CURRENT_PLAYERS = playersMap || {};
    const keys = new Set([...Object.keys(CURRENT_PLAYERS), ...Object.keys(totalsMap)]);
    const arr = Array.from(keys).map((pid) => {
      const player = CURRENT_PLAYERS[pid];
      return {
        pid,
        name: player?.name || 'لاعب',
        total: Number(totalsMap[pid] || 0)
      };
    }).sort((a, b) => b.total - a.total);
    leaderboard.innerHTML = '';
    arr.forEach((row, idx) => {
      const card = document.createElement('div');
      card.className = `rounded-xl glass2 p-3 flex items-center justify-between ${row.pid === UID ? 'border border-cyan-400/30 bg-cyan-500/10' : ''}`;
      card.innerHTML = `<div class="flex items-center gap-3"><div class="w-9 h-9 rounded-xl grid place-items-center bg-white/10">${idx + 1}</div><div><div class="font-bold">${row.name}</div><div class="text-xs text-white/60">${row.pid === UID ? 'أنت' : 'لاعب'}</div></div></div><div class="text-lg font-black">${row.total}</div>`;
      leaderboard.appendChild(card);
    });
    if (myTotal) {
      myTotal.textContent = String(Number(totalsMap[UID] || 0));
    }
    if (typeof callback === 'function') { LAST_AGG_CALLBACK = callback; }
    const cb = typeof callback === 'function' ? callback : LAST_AGG_CALLBACK;
    if (typeof cb === 'function') {
      cb(arr, totalsMap);
    }
  };
  if (CURRENT_PLAYERS && Object.keys(CURRENT_PLAYERS).length) {
    applyRender(CURRENT_PLAYERS);
  } else {
    get(ref(db, `games/${GAME_ID}/players`)).then(s => {
      applyRender(s.val() || {});
    });
  }
}

function aggregateTotals(callback, options = {}) {
  if (!GAME_ID) return;
  get(ref(db, `games/${GAME_ID}/rounds`)).then(s => {
    const rounds = s.val() || {}; const totals = {};
    const addScore = (pid, val) => { totals[pid] = (totals[pid] || 0) + Number(val || 0); };
    Object.values(rounds).forEach(r => {
      if (r && r.totals) {
        Object.entries(r.totals).forEach(([pid, sum]) => addScore(pid, sum));
      } else if (r && r.cards && r.cards.results) {
        Object.entries(r.cards.results).forEach(([pid, res]) => addScore(pid, res?.score || 0));
      }
    });
    renderCumulativeLeaderboard(totals, callback);
    if (options.sync && IS_HOST) {
      set(ref(db, `games/${GAME_ID}/aggregateTotals`), totals).catch(() => { });
    }
  }).catch(err => console.error('aggregateTotals error', err));
}

function markPlayerTurn(cards, pid) {
  if (!pid) return 0;
  if (!cards.turnCounts) cards.turnCounts = {};
  const next = (cards.turnCounts[pid] || 0) + 1;
  cards.turnCounts[pid] = next;
  return next;
}

function maybeResolvePendingWinner(cards, round) {
  const pending = cards.pendingWinner;
  if (!pending) return false;
  const counts = cards.turnCounts || {};
  const players = cards.players || {};
  const target = pending.turn || 0;
  const allReached = Object.keys(players).every((pid) => {
    const player = players[pid];
    if (!player) return true;
    const playerTurns = counts[pid] || 0;
    if (playerTurns >= target) return true;
    const hand = Array.isArray(player.hand) ? player.hand : [];
    return hand.length === 0;
  });
  if (!allReached) return false;
  cards.pendingWinner = null;
  cards.state = 'finished';
  cards.needsScoring = true;
  cards.finishedReason = 'winner';
  cards.winner = pending.pid;
  cards.currentTurn = null;
  cards.currentTurnIndex = null;
  cards.turnDeadline = null;
  round.status = 'cards_finished';
  return true;
}

function handleTurnTimerExpired() {
  if (!IS_HOST || cardsActionBusy || !CURRENT_ROUND_ID) return;
  autoPassDueToTimer();
}

async function autoPassDueToTimer() {
  cardsActionBusy = true;
  try {
    await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || cards.state !== 'playing') return false;
      if (cards.pendingMove) return round;
      const currentId = cards.currentTurn;
      if (!currentId) return round;
      const player = cards.players?.[currentId];
      if (!player) return round;
      player.passes = (player.passes || 0) + 1;
      pushCardsHistory(cards, { type: 'auto_pass', pid: currentId, at: serverNow() });
      markPlayerTurn(cards, currentId);
      if (maybeResolvePendingWinner(cards, round)) {
        return round;
      }
      const next = findNextCardsPlayer(cards, cards.currentTurnIndex);
      if (next.nextPlayerId) {
        cards.currentTurn = next.nextPlayerId;
        cards.currentTurnIndex = next.nextIndex;
        cards.turnDeadline = cards.timerSec ? (serverNow() + cards.timerSec * 1000) : null;
      } else {
        cards.currentTurn = null;
        cards.currentTurnIndex = null;
        cards.turnDeadline = null;
        cards.state = 'finished';
        cards.needsScoring = true;
        cards.finishedReason = 'no_moves';
        round.status = 'cards_finished';
      }
      return round;
    });
  } catch (err) {
    console.error('autoPassDueToTimer', err);
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
  }
}

// ===== Round control =====

async function startNewRound(letter) {
  if (!IS_HOST) { toast('فقط المضيف يمكنه البدء'); return; }
  if (isCardsMode()) {
    await startCardsRound();
    return;
  }
  const settingsRef = ref(db, `games/${GAME_ID}/settings`); const stSnap = await get(settingsRef); if (!stSnap.exists()) return; const st = stSnap.val();
  const number = (st.currentRound || 0) + 1; const rid = push(ref(db, `games/${GAME_ID}/rounds`)).key;

  // Determine round meta by mode
  let roundPayload = { number, alphabet: 'ar', status: 'open', startedAt: Date.now() };
  if (CURRENT_MODE === "كوِّن كلمة") {
    const letters = generateWordsModeLetters();
    roundPayload.letters = letters;
    roundPayload.letter = letters.join('');
  } else if (CURRENT_MODE === "راندم كومبليت") {
    const randomLetter = selectRandomModeLetter();
    const randomCategory = selectRandomModeCategory();
    roundPayload.letter = randomLetter;
    roundPayload.randomCategory = randomCategory;
  } else {
    const chosen = (letter && letter !== 'AUTO') ? letter : (ARABIC_LETTERS[0]);
    roundPayload.letter = chosen;
  }

  await set(ref(db, `games/${GAME_ID}/rounds/${rid}`), roundPayload);
  await update(settingsRef, { currentRound: number, currentRoundId: rid });
  aggregateTotals();

  // Local update for host
  CURRENT_ROUND_ID = rid; CURRENT_ROUND_NUM = number;
  if (roundPayload.letters) { CURRENT_LETTER = roundPayload.letters.join(' - '); } else { CURRENT_LETTER = roundPayload.letter; }
  roundNo.textContent = roundNo2.textContent = number;
  currentLetter.textContent = letterText.textContent = CURRENT_LETTER;
  if (roundExtra) { roundExtra.textContent = roundPayload.randomCategory ? ('• الفئة: ' + roundPayload.randomCategory) : ''; }
  waitingNotice.classList.add('hidden');
  lobbyView.classList.add('hidden'); gameView.classList.remove('hidden');
  headerLetterPickerWrap.classList.add('hidden');
  buildMyInputs();
  updatePlaceholdersWithCurrentLetter(roundPayload);
  attachRoundListeners();
  toast('تم بدء الجولة الجديدة ✨');
}


async function endRoundIfFirst() {
  if (!CURRENT_ROUND_ID) return; const statusRef = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/status`);
  try {
    const res = await runTransaction(statusRef, (cur) => { if (cur === 'open') return 'complete'; return cur; });
    if (res.committed && res.snapshot.val() === 'complete') {
      await update(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}`), { completedBy: UID, completedAt: Date.now() }); toast('انتهت الجولة! ابدأ التقييم الآن.');
      const cats = MODES[CURRENT_MODE] || []; for (const c of cats) { const k = slug(c); const cur = await get(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/scores/${UID}/${k}`)); if (!cur.exists()) await set(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/scores/${UID}/${k}`), 0) }
      await recomputeRoundTotalFor(UID);
      if (IS_HOST) { headerLetterPickerWrap.classList.remove('hidden'); fillLetter(headerLetterPicker); }
    } else {
      toast('سبقك لاعب آخر في الضغط على كومبليت.');
    }
  } catch (e) { console.error(e); toast('تعذر إنهاء الجولة، أعد المحاولة.'); }
}

function renderHangmanLobbyLeaderboard() {
  if (!hangmanLeaderboard) return;
  aggregateTotals((arr) => {
    hangmanLeaderboard.innerHTML = '';
    arr.forEach((entry, idx) => {
      const card = document.createElement('div');
      card.className = `rounded-xl glass2 p-3 flex items-center justify-between ${entry.pid === UID ? 'border border-cyan-400/30 bg-cyan-500/10' : ''}`;
      card.innerHTML = `<div class="flex items-center gap-3"><div class="w-8 h-8 rounded-lg grid place-items-center bg-white/10">${idx + 1}</div><div><div class="font-bold">${entry.name}</div><div class="text-xs text-white/60">${entry.pid === UID ? 'أنت' : 'لاعب'}</div></div></div><div class="text-lg font-black">${entry.total}</div>`;
      hangmanLeaderboard.appendChild(card);
    });
  });
}

function attachHangmanListeners() {
  if (roundListener) { off(roundListener); roundListener = null; }
  if (!CURRENT_ROUND_ID) {
    hangmanStage?.classList.add('hidden');
    return;
  }
  roundListener = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}`);
  onValue(roundListener, (snap) => {
    renderHangmanRound(snap.val() || {});
  });
}

function renderHangmanRound(round) {
  if (!isHangmanMode()) {
    hangmanStage?.classList.add('hidden');
    return;
  }
  const hg = round?.hangman;
  if (!hg) {
    hangmanStage?.classList.add('hidden');
    return;
  }
  hangmanStage?.classList.remove('hidden');
  cardsStage?.classList.add('hidden');
  storyStage?.classList.add('hidden');
  answerStage.classList.add('hidden');
  scoringStage.classList.add('hidden');
  waitingNotice.classList.add('hidden');
  lobbyView.classList.add('hidden');
  gameView.classList.remove('hidden');
  CURRENT_LETTER = hg.language === 'english' ? 'EN' : 'AR';
  letterText.textContent = currentLetter.textContent = CURRENT_LETTER;
  if (roundExtra) {
    const lenLabel = hg.lengthKey === '3_letters' ? '3' : hg.lengthKey === '4_letters' ? '4' : hg.lengthKey === '5_letters' ? '5' : 'random';
    const diffLabel = hg.difficulty === 'easy' ? 'Easy' : (hg.difficulty === 'medium' ? 'Medium' : 'Hard');
    roundExtra.textContent = `${hg.language === 'english' ? 'English' : 'عربي'} • ${lenLabel} • ${diffLabel}`;
  }

  const me = hg.players?.[UID] || null;
  const revealed = Array.isArray(me?.revealed) ? me.revealed : Array.from(hg.solution || '').map(() => false);
  const wrongCount = Number(me?.wrongCount || 0);
  const stage = hg.stage || 'playing';
  const winnerId = hg.winnerId || null;
  const winnerName = winnerId ? (hg.players?.[winnerId]?.name || 'لاعب') : '';
  const finalWord = hg.solution || '';

  if (hangmanSvgWrap) hangmanSvgWrap.innerHTML = renderHangmanFigure(Math.min(HANGMAN_MAX_WRONG, wrongCount));
  const shouldRevealAllWord = stage === 'finished' || me?.status === 'lost';
  const displayReveal = shouldRevealAllWord ? Array.from(finalWord).map(() => true) : revealed;
  if (hangmanWordMask) {
    hangmanWordMask.textContent = buildHangmanMask(finalWord, displayReveal);
    hangmanWordMask.classList.toggle('is-english', hg.language === 'english');
    hangmanWordMask.setAttribute('dir', hg.language === 'english' ? 'ltr' : 'rtl');
  }
  if (hangmanAttemptsLeft) hangmanAttemptsLeft.textContent = String(Math.max(0, HANGMAN_MAX_WRONG - wrongCount));

  let statusMsg = 'اختر حرفًا من لوحة الأحرف.';
  if (me?.status === 'lost' && stage !== 'finished') {
    statusMsg = hg.language === 'english' ? 'You lost. Waiting for other players...' : 'لقد خسرت. بانتظار باقي اللاعبين...';
  }
  if (stage === 'finished') {
    if (winnerId && winnerId === UID) statusMsg = hg.language === 'english' ? 'You won' : 'لقد فزت';
    else if (winnerId) statusMsg = hg.language === 'english' ? `${winnerName} won this round.` : `فاز ${winnerName} بهذه الجولة`;
    else statusMsg = hg.language === 'english' ? 'Round ended. No winner.' : 'انتهت الجولة بدون فائز.';
  }
  if (hangmanStatusText) {
    hangmanStatusText.textContent = statusMsg;
    hangmanStatusText.classList.toggle('is-win', stage === 'finished' && winnerId === UID);
    hangmanStatusText.classList.toggle('is-round-win', stage === 'finished' && !!winnerId && winnerId !== UID);
    hangmanStatusText.classList.toggle('is-loss', me?.status === 'lost' && stage !== 'finished');
  }

  if (hangmanWordReveal) {
    hangmanWordReveal.textContent = shouldRevealAllWord ? `${hg.language === 'english' ? 'Word:' : 'الكلمة:'} ${finalWord}` : '';
  }

  if (hangmanKeyboard) {
    const alphabet = getHangmanAlphabet(hg.language);
    const guessed = me?.guessed || {};
    const canPlay = stage === 'playing' && me?.status === 'playing';
    hangmanKeyboard.innerHTML = '';
    alphabet.forEach((letter) => {
      const key = normalizeHangmanLetter(letter, hg.language);
      const state = guessed[key] || '';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `hangman-key ${state ? `is-${state}` : ''}`;
      btn.textContent = letter;
      btn.disabled = !canPlay || !!state;
      btn.addEventListener('click', () => submitHangmanGuess(letter));
      hangmanKeyboard.appendChild(btn);
    });
  }

  const announcements = Array.isArray(hg.announcements) ? hg.announcements.slice(-3) : [];
  if (hangmanRoundResult) {
    if (announcements.length) {
      hangmanRoundResult.textContent = announcements.map((a) => a?.text || '').filter(Boolean).join(' • ');
    } else {
      hangmanRoundResult.textContent = stage === 'finished' ? 'انتهت الجولة' : 'الجولة مستمرة';
    }
  }

  if (hangmanHostActions) {
    hangmanHostActions.classList.toggle('hidden', !IS_HOST || stage !== 'finished');
  }
  renderHangmanLobbyLeaderboard();
}

async function startHangmanRound() {
  if (!IS_HOST || !GAME_ID) return;
  try {
    const bank = await loadHangmanWords();
    const language = hangmanLangSelect?.value === 'english' ? 'english' : 'arabic';
    const lengthKey = HANGMAN_LENGTH_KEYS.includes(hangmanLengthSelect?.value) ? hangmanLengthSelect.value : 'random';
    const rawDifficulty = hangmanDifficultySelect?.value;
    const difficulty = rawDifficulty === 'easy' || rawDifficulty === 'medium' || rawDifficulty === 'hard' ? rawDifficulty : 'medium';
    const solution = pickHangmanWord(bank, language, lengthKey);
    if (!solution) { toast('تعذر اختيار كلمة من بنك الكلمات'); return; }
    const settingsRef = ref(db, `games/${GAME_ID}/settings`);
    const stSnap = await get(settingsRef);
    if (!stSnap.exists()) return;
    const st = stSnap.val();
    const number = (st.currentRound || 0) + 1;
    const rid = push(ref(db, `games/${GAME_ID}/rounds`)).key;
    const playersSnap = await get(ref(db, `games/${GAME_ID}/players`));
    const players = playersSnap.val() || {};
    const chars = Array.from(solution);
    const initialRevealCount = difficulty === 'easy' ? 2 : (difficulty === 'medium' ? 1 : 0);
    const hintIndices = pickRandomIndices(chars.length, initialRevealCount);
    const playersState = {};
    Object.entries(players).forEach(([pid, p]) => {
      const revealed = chars.map((_, idx) => hintIndices.includes(idx));
      playersState[pid] = {
        name: p?.name || 'لاعب',
        wrongCount: 0,
        guessed: {},
        revealed,
        status: 'playing'
      };
    });
    const roundPayload = {
      number,
      alphabet: language === 'english' ? 'en' : 'ar',
      status: 'hangman_playing',
      startedAt: serverNow(),
      letter: language === 'english' ? 'EN' : 'AR',
      hangman: {
        language,
        lengthKey,
        difficulty,
        solution,
        maxWrong: HANGMAN_MAX_WRONG,
        hintIndices,
        stage: 'playing',
        winnerId: null,
        endedReason: null,
        players: playersState,
        announcements: []
      }
    };
    await set(ref(db, `games/${GAME_ID}/rounds/${rid}`), roundPayload);
    await update(settingsRef, { currentRound: number, currentRoundId: rid });
    CURRENT_ROUND_ID = rid;
    CURRENT_ROUND_NUM = number;
    roundNo.textContent = roundNo2.textContent = number;
    CURRENT_LETTER = language === 'english' ? 'EN' : 'AR';
    currentLetter.textContent = letterText.textContent = CURRENT_LETTER;
    const diffLabel = difficulty === 'easy' ? 'Easy' : (difficulty === 'medium' ? 'Medium' : 'Hard');
    if (roundExtra) roundExtra.textContent = `${language === 'english' ? 'English' : 'عربي'} • ${diffLabel}`;
    updateWaiting();
    attachHangmanListeners();
    toast('تم بدء جولة Hang Man');
  } catch (err) {
    console.error('startHangmanRound', err);
    toast('تعذر بدء جولة Hang Man');
  }
}

async function submitHangmanGuess(letter) {
  if (!CURRENT_ROUND_ID) return;
  try {
    const roundSnap = await get(ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}`));
    const round = roundSnap.val() || {};
    const hg = round.hangman;
    if (!hg || hg.stage !== 'playing') return;
    const guess = normalizeHangmanLetter(letter, hg.language);
    if (!guess) return;
    const solutionChars = Array.from(hg.solution || '');
    const playerRef = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}/hangman/players/${UID}`);
    const playerRes = await runTransaction(playerRef, (me) => {
      if (!me || me.status !== 'playing') return me;
      if (!me.guessed) me.guessed = {};
      if (me.guessed[guess]) return me;
      if (!Array.isArray(me.revealed) || me.revealed.length !== solutionChars.length) {
        me.revealed = solutionChars.map(() => false);
        const hintList = Array.isArray(hg.hintIndices) ? hg.hintIndices : [];
        hintList.forEach((idx) => {
          if (typeof idx === 'number' && idx >= 0 && idx < me.revealed.length) {
            me.revealed[idx] = true;
          }
        });
      }
      let hit = false;
      solutionChars.forEach((ch, idx) => {
        if (normalizeHangmanLetter(ch, hg.language) === guess) {
          me.revealed[idx] = true;
          hit = true;
        }
      });
      me.guessed[guess] = hit ? 'hit' : 'miss';
      if (!hit) {
        me.wrongCount = Number(me.wrongCount || 0) + 1;
        if (me.wrongCount >= (hg.maxWrong || HANGMAN_MAX_WRONG)) {
          me.status = 'lost';
        }
      }
      if (me.revealed.every(Boolean)) {
        me.status = 'won';
      }
      return me;
    });
    const meNow = playerRes?.snapshot?.val();
    if (!playerRes?.committed || !meNow) return;

    const stateRef = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}`);
    await runTransaction(stateRef, (r) => {
      if (!r?.hangman) return r;
      const h = r.hangman;
      if (!Array.isArray(h.announcements)) h.announcements = [];
      const p = h.players?.[UID];
      if (!p) return r;
      p.guessed = meNow.guessed || {};
      p.revealed = meNow.revealed || [];
      p.wrongCount = Number(meNow.wrongCount || 0);
      p.status = meNow.status || p.status;

      const alreadyLostMsg = h.announcements.some((a) => a?.type === 'lost' && a?.pid === UID);
      if (p.status === 'lost' && !alreadyLostMsg) {
        h.announcements.push({ type: 'lost', pid: UID, text: `${p.name || 'لاعب'} ${h.language === 'english' ? 'lost' : 'خسر'}`, at: serverNow() });
      }

      if (h.stage === 'playing' && p.status === 'won') {
        h.stage = 'finished';
        h.winnerId = UID;
        h.endedReason = 'winner';
        r.status = 'hangman_finished';
        r.completedAt = serverNow();
        r.totals = {};
        Object.keys(h.players || {}).forEach((pid) => { r.totals[pid] = pid === UID ? 10 : 0; });
        h.announcements.push({ type: 'won', pid: UID, text: `${p.name || 'لاعب'} ${h.language === 'english' ? 'won the round' : 'فاز بالجولة'}`, at: serverNow() });
      }

      if (h.stage === 'playing') {
        const alive = Object.values(h.players || {}).filter((x) => x?.status === 'playing').length;
        if (alive === 0) {
          h.stage = 'finished';
          h.winnerId = null;
          h.endedReason = 'all_lost';
          r.status = 'hangman_finished';
          r.completedAt = serverNow();
          r.totals = {};
          Object.keys(h.players || {}).forEach((pid) => { r.totals[pid] = 0; });
        }
      }
      return r;
    });
    aggregateTotals();
  } catch (err) {
    console.error('submitHangmanGuess', err);
  }
}

async function hangmanBackToLobby() {
  if (!IS_HOST || !GAME_ID) return;
  try {
    await update(ref(db, `games/${GAME_ID}/settings`), { currentRoundId: null });
    toast('تمت العودة إلى اللوبي');
  } catch (err) {
    console.error('hangmanBackToLobby', err);
    toast('تعذر العودة إلى اللوبي');
  }
}

// ===== Cards Mode =====
function clearCardsTimer() {
  if (cardsTimerInterval) {
    clearInterval(cardsTimerInterval);
    cardsTimerInterval = null;
  }
  cardsTurnDeadline = null;
  cardsTimerAutoPass = true;
  if (cardsTimerEl) { cardsTimerEl.textContent = '--:--'; }
  if (cardsTimerBlockEl) {
    cardsTimerBlockEl.classList.add('hidden');
    cardsTimerBlockEl.classList.remove('cards-timer-danger');
  }
}

function setupCardsTimer(deadline, autoPass = true) {
  if (!cardsTimerEl || !cardsTimerBlockEl) {
    clearCardsTimer();
    return;
  }
  if (!deadline) {
    clearCardsTimer();
    return;
  }
  cardsTurnDeadline = deadline;
  cardsTimerAutoPass = !!autoPass;
  const update = () => {
    const remainingMs = deadline - serverNow();
    const remainingSec = Math.max(0, Math.floor(remainingMs / 1000));
    const mm = String(Math.floor(remainingSec / 60)).padStart(2, '0');
    const ss = String(remainingSec % 60).padStart(2, '0');
    cardsTimerEl.textContent = `${mm}:${ss}`;
    cardsTimerBlockEl.classList.toggle('cards-timer-danger', remainingSec <= 10);
    if (remainingMs <= 0) {
      clearCardsTimer();
      if (cardsTimerAutoPass) {
        handleTurnTimerExpired();
      }
    }
  };
  clearCardsTimer();
  cardsTimerBlockEl.classList.remove('hidden');
  update();
  cardsTimerInterval = setInterval(update, 500);
}

function resetCardsSelections() {
  cardsLocalState.selectedHandId = null;
  cardsLocalState.selectedHandType = null;
  cardsLocalState.selectedHandLetter = null;
  cardsLocalState.selectedTableIndex = null;
  cardsJokerWrap?.classList.add('hidden');
  cardsRefreshSelectionUI();
  cardsUpdateActionButtons();
}

async function cardsReturnToLobby() {
  if (!IS_HOST || cardsActionBusy || !GAME_ID) return;
  cardsActionBusy = true;
  try {
    await update(ref(db, `games/${GAME_ID}/settings`), { currentRoundId: null });
    toast('تم الانتقال إلى اللوبي');
    aggregateTotals();
    resetCardsSelections();
  } catch (err) {
    console.error('cardsReturnToLobby', err);
    toast('تعذر الانتقال إلى اللوبي الآن');
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
  }
}

function ensureCardsJokerOptions() {
  if (!cardsJokerSelect) return;
  if (cardsJokerSelect.options.length === ARABIC_LETTERS.length) return;
  cardsJokerSelect.innerHTML = ARABIC_LETTERS.map((letter) => `<option value="${letter}">${letter}</option>`).join('');
  cardsJokerSelect.selectedIndex = 0;
}

function cardsRefreshSelectionUI() {
  if (cardsHand) {
    cardsHand.querySelectorAll('[data-card-id]').forEach((el) => {
      const id = el.getAttribute('data-card-id');
      el.classList.toggle('cards-card-selected', id === cardsLocalState.selectedHandId);
      const disabled = !cardsLocalState.canAct || cardsActionBusy;
      el.classList.toggle('cards-card-disabled', disabled);
    });
  }
  if (cardsTable) {
    cardsTable.querySelectorAll('[data-table-index]').forEach((el) => {
      const idx = Number(el.getAttribute('data-table-index'));
      el.classList.toggle('cards-card-selected', idx === cardsLocalState.selectedTableIndex);
      const disabled = !cardsLocalState.canAct || cardsActionBusy;
      el.classList.toggle('cards-card-disabled', disabled);
    });
  }
}

function cardsUpdateActionButtons() {
  if (cardsWordInput) {
    cardsWordInput.disabled = !cardsLocalState.canAct;
    cardsWordInput.placeholder = cardsLocalState.canAct ? 'اكتب الكلمة التي ستكوّنها' : 'بانتظار دورك...';
  }
  cardsRefreshSelectionUI();
  const wordReady = !!(cardsWordInput?.value || '').trim();
  const hasCard = !!cardsLocalState.selectedHandId;
  const hasTable = cardsLocalState.selectedTableIndex !== null && cardsLocalState.selectedTableIndex !== undefined;
  const needsJoker = cardsLocalState.selectedHandType === 'joker';
  const jokerReady = !needsJoker || !!(cardsJokerSelect && cardsJokerSelect.value);
  const canPlay = cardsLocalState.canAct && !cardsLocalState.pendingMove && !cardsActionBusy;
  if (cardsPlayBtn) {
    cardsPlayBtn.disabled = !(canPlay && hasCard && hasTable && wordReady && jokerReady);
  }
  if (cardsPassBtn) {
    cardsPassBtn.disabled = !(cardsLocalState.canAct && !cardsLocalState.pendingMove && !cardsActionBusy);
  }
  if (cardsSwitchBtn) {
    const canSwitch = cardsLocalState.canAct && !cardsLocalState.pendingMove && !cardsActionBusy && !cardsLocalState.switchUsed;
    cardsSwitchBtn.disabled = !canSwitch;
    cardsSwitchBtn.textContent = cardsLocalState.switchUsed ? 'Switch ✓' : 'Switch';
  }
  if (cardsApproveBtn) {
    cardsApproveBtn.disabled = !(IS_HOST && cardsLocalState.pendingMove && !cardsActionBusy);
  }
  if (cardsRejectBtn) {
    cardsRejectBtn.disabled = !(IS_HOST && cardsLocalState.pendingMove && !cardsActionBusy);
  }
  if (cardsForceNextBtn) {
    cardsForceNextBtn.disabled = !(IS_HOST && cardsLocalState.canForceNext && !cardsActionBusy);
  }
  if (cardsHostFinishBtn) {
    cardsHostFinishBtn.disabled = !(IS_HOST && !cardsActionBusy);
  }
  if (cardsReturnBtn) {
    cardsReturnBtn.disabled = cardsActionBusy;
  }
  if (cardsStartNextBtn) {
    cardsStartNextBtn.disabled = cardsActionBusy;
  }
}

function handleCardsHandClick(card) {
  if (!cardsLocalState.canAct || cardsActionBusy) return;
  if (!card) return;
  const now = Date.now();
  if (cardsLastHandClick.id === card.id) {
    if (now - cardsLastHandClick.ts <= CARDS_DOUBLE_CLICK_WINDOW) {
      cardsLastHandClick.count += 1;
    } else {
      cardsLastHandClick.count = 1;
    }
    cardsLastHandClick.ts = now;
  } else {
    cardsLastHandClick = { id: card.id, ts: now, count: 1 };
  }
  cardsLocalState.selectedHandId = card.id;
  cardsLocalState.selectedHandType = card.type;
  cardsLocalState.selectedHandLetter = card.letter;
  if (card.type === 'joker') {
    ensureCardsJokerOptions();
    cardsJokerWrap?.classList.remove('hidden');
  } else {
    cardsJokerWrap?.classList.add('hidden');
  }
  cardsRefreshSelectionUI();
  cardsUpdateActionButtons();
}

function handleCardsTableClick(idx) {
  if (!cardsLocalState.canAct || cardsActionBusy) return;
  if (typeof idx !== 'number') return;
  cardsLocalState.selectedTableIndex = idx;
  cardsRefreshSelectionUI();
  cardsUpdateActionButtons();
}

function attachCardsListeners() {
  if (cardsListener) { off(cardsListener); cardsListener = null; }
  if (!CURRENT_ROUND_ID) {
    clearCardsTimer();
    cardsStage?.classList.add('hidden');
    return;
  }
  const roundRef = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}`);
  cardsListener = roundRef;
  onValue(cardsListener, (snap) => {
    renderCardsRound(snap.val());
  });
}

function renderCardsRound(round) {
  if (!isCardsMode()) {
    cardsStage?.classList.add('hidden');
    clearCardsTimer();
    return;
  }
  const cards = round?.cards;
  if (!cards) {
    cardsStage?.classList.add('hidden');
    clearCardsTimer();
    return;
  }
  cardsStage?.classList.remove('hidden');
  storyStage?.classList.add('hidden');
  answerStage.classList.add('hidden');
  scoringStage.classList.add('hidden');
  completeBtn?.classList.add('hidden');
  const tableLetters = Array.isArray(cards.table) ? cards.table.map((c) => c.letter).join(' - ') : '-';
  CURRENT_LETTER = tableLetters || '-';
  letterText.textContent = currentLetter.textContent = CURRENT_LETTER;
  if (roundExtra) {
    const info = [];
    const cfg = cards.config || {};
    if (cfg.tableSize) { info.push(`كروت الطاولة: ${cfg.tableSize}`); }
    if (cfg.handSize) { info.push(`كروت اليد: ${cfg.handSize}`); }
    if (cfg.timerSec) {
      info.push(cfg.timerSec >= 120 ? 'الوقت: دقيقتان' : cfg.timerSec >= 60 ? 'الوقت: دقيقة' : `الوقت: ${cfg.timerSec} ث`);
    } else {
      info.push('الوقت: مفتوح');
    }
    roundExtra.textContent = info.join(' • ');
  }
  const players = cards.players || {};
  const currentTurnId = cards.currentTurn || null;
  const currentState = currentTurnId ? players[currentTurnId] : null;
  const pending = cards.pendingMove || null;
  const myState = players[UID] || null;
  const hand = Array.isArray(myState?.hand) ? myState.hand : [];
  const isFinished = cards.state === 'finished';

  if (cardsLocalState.lastTurnId !== currentTurnId) {
    cardsLocalState.lastTurnId = currentTurnId;
    cardsLocalState.selectedHandId = null;
    cardsLocalState.selectedHandType = null;
    cardsLocalState.selectedHandLetter = null;
    cardsLocalState.selectedTableIndex = null;
    cardsJokerWrap?.classList.add('hidden');
  }
  if (cardsLocalState.selectedHandId && !hand.some((c) => c.id === cardsLocalState.selectedHandId)) {
    cardsLocalState.selectedHandId = null;
    cardsLocalState.selectedHandType = null;
    cardsLocalState.selectedHandLetter = null;
    cardsJokerWrap?.classList.add('hidden');
  }
  if (cardsLocalState.selectedTableIndex != null && (!Array.isArray(cards.table) || !cards.table[cardsLocalState.selectedTableIndex])) {
    cardsLocalState.selectedTableIndex = null;
  }
  const isMyTurn = currentTurnId === UID;
  cardsLocalState.canAct = isMyTurn && !pending && cards.state !== 'finished';
  cardsLocalState.pendingMove = !!pending;
  cardsLocalState.switchUsed = !!myState?.switchUsed;
  cardsLocalState.canForceNext = !!(cards.state === 'playing' && currentTurnId && !pending);

  if (cardsWordInput) {
    cardsWordInput.disabled = !cardsLocalState.canAct;
    if (!cardsLocalState.canAct && currentTurnId !== UID) {
      cardsWordInput.blur();
    }
  }

  if (cardsHand) {
    cardsHand.innerHTML = '';
    if (hand.length === 0) {
      const msg = document.createElement('div');
      msg.className = 'text-sm';
      msg.style.color = 'rgba(30,41,59,.65)';
      msg.textContent = isMyTurn ? 'لا توجد كروت متبقية لديك.' : 'لا توجد كروت في يدك.';
      cardsHand.appendChild(msg);
    } else {
      hand.forEach((card) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.cardId = card.id;
        btn.className = 'cards-card cards-card-hand' + (card.type === 'joker' ? ' cards-card-joker' : '');
        if (cardsLocalState.selectedHandId === card.id) { btn.classList.add('cards-card-selected'); }
        const selectable = cardsLocalState.canAct && !cardsActionBusy;
        if (!selectable) {
          btn.classList.add('cards-card-disabled');
        }
        btn.addEventListener('click', () => handleCardsHandClick(card));
        btn.setAttribute('aria-label', card.type === 'joker' ? 'كارت جوكر' : `كارت حرف ${card.letter}`);
        btn.innerHTML = cardsBuildFace(card.letter, { type: card.type, size: 'hand' });
        cardsHand.appendChild(btn);
      });
    }
  }
  if (cardsTable) {
    cardsTable.innerHTML = '';
    if (Array.isArray(cards.table)) {
      cards.table.forEach((card, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.tableIndex = String(idx);
        btn.className = 'cards-card cards-card-table';
        if (cardsLocalState.selectedTableIndex === idx) { btn.classList.add('cards-card-selected'); }
        const selectable = cardsLocalState.canAct && !cardsActionBusy;
        if (!selectable) {
          btn.classList.add('cards-card-disabled');
        }
        btn.addEventListener('click', () => handleCardsTableClick(idx));
        btn.setAttribute('aria-label', `كارت الطاولة رقم ${idx + 1} حرف ${card.letter}`);
        btn.innerHTML = cardsBuildFace(card.letter, { type: 'letter', size: 'table' });
        cardsTable.appendChild(btn);
      });
    }
  }
  if (cardsStatusText) {
    if (cards.state === 'finished') {
      const winnerName = cards.winner ? (players[cards.winner]?.name || 'لاعب') : null;
      let reasonText;
      if (cards.finishedReason === 'winner') {
        reasonText = winnerName ? `انتهت الجولة — فاز ${winnerName}` : 'انتهت الجولة بإنهاء الكروت';
      } else if (cards.finishedReason === 'no_moves') {
        reasonText = 'انتهت الجولة بعد تعذر تكوين كلمات جديدة';
      } else {
        reasonText = 'انتهت الجولة بقرار المضيف';
      }
      cardsStatusText.textContent = reasonText;
    } else if (pending) {
      const pendingName = players[pending.pid]?.name || 'لاعب';
      cardsStatusText.textContent = `بانتظار المضيف لتقييم كلمة ${pending.word || ''} من ${pendingName}`;
    } else if (currentState) {
      cardsStatusText.textContent = `الدور على ${currentState.name || 'لاعب'}`;
    } else {
      cardsStatusText.textContent = 'بانتظار بداية الجولة';
    }
  }
  if (cardsTurnName) {
    cardsTurnName.textContent = currentState?.name || '—';
  }
  if (cardsTurnRemaining) {
    cardsTurnRemaining.textContent = Array.isArray(currentState?.hand) ? currentState.hand.length : 0;
  }
  if (cardsTurnNumber) {
    const counts = cards.turnCounts || {};
    const currentTurnCount = counts[currentTurnId] || 0;
    const displayCount = cards.state === 'finished' ? currentTurnCount : (currentTurnCount + 1);
    cardsTurnNumber.textContent = currentTurnId ? String(displayCount) : '-';
  }
  if (pending && IS_HOST && cardsPendingBlock) {
    cardsPendingBlock.classList.remove('hidden');
    if (cardsPendingWord) cardsPendingWord.textContent = pending.word || '—';
    if (cardsPendingInfo) {
      const playerName = players[pending.pid]?.name || 'لاعب';
      const tableInfo = Array.isArray(cards.table) && cards.table[pending.tableIndex] ? cards.table[pending.tableIndex].letter : '?';
      cardsPendingInfo.textContent = `من ${playerName} • على كارت رقم ${pending.tableIndex + 1} (الحرف الحالي: ${tableInfo})`;
    }
  } else if (cardsPendingBlock) {
    cardsPendingBlock.classList.add('hidden');
  }
  if (cardsPlayerPanel) {
    cardsPlayerPanel.classList.toggle('hidden', isFinished);
  }
  if (cardsHostPanel) {
    cardsHostPanel.classList.toggle('hidden', !IS_HOST);
    if (cardsApproveBtn) cardsApproveBtn.classList.toggle('hidden', !IS_HOST || isFinished);
    if (cardsRejectBtn) cardsRejectBtn.classList.toggle('hidden', !IS_HOST || isFinished);
    if (cardsForceNextBtn) cardsForceNextBtn.classList.toggle('hidden', !IS_HOST || isFinished);
    if (cardsHostFinishBtn) {
      cardsHostFinishBtn.classList.toggle('hidden', !IS_HOST || isFinished);
      cardsHostFinishBtn.disabled = !IS_HOST || cardsActionBusy || isFinished;
    }
  }
  if (cardsStartNextBtn) {
    cardsStartNextBtn.classList.toggle('hidden', !IS_HOST || !isFinished);
    cardsStartNextBtn.disabled = !IS_HOST || cardsActionBusy;
  }
  if (cardsReturnBtn) {
    cardsReturnBtn.classList.toggle('hidden', !IS_HOST || !isFinished);
    cardsReturnBtn.disabled = !IS_HOST || cardsActionBusy;
  }
  if (cardsLastPlay) {
    const last = cards.lastAction;
    if (last && last.type === 'play') {
      cardsLastPlay.classList.remove('hidden');
      if (cardsLastWord) cardsLastWord.textContent = last.word || '—';
      if (cardsLastPlayer) {
        const lpName = players[last.pid]?.name || 'لاعب';
        cardsLastPlayer.textContent = `من ${lpName} • كارت رقم ${typeof last.tableIndex === 'number' ? (last.tableIndex + 1) : '-'}`;
      }
    } else {
      cardsLastPlay.classList.add('hidden');
    }
  }
  if (cardsResults) {
    if (cards.state === 'finished' && cards.results) {
      cardsResults.classList.remove('hidden');
      cardsResultsList.innerHTML = '';
      const order = Array.isArray(cards.resultsOrder) ? cards.resultsOrder : Object.keys(cards.results);
      order.sort((a, b) => (cards.results[b]?.score || 0) - (cards.results[a]?.score || 0));
      order.forEach((pid) => {
        const result = cards.results[pid];
        if (!result) return;
        const row = document.createElement('div');
        row.className = 'cards-results-card' + (pid === UID ? ' me' : '');
        row.innerHTML = `<div><div class="name">${result.name || 'لاعب'}</div><div class="meta">كروت متبقية: ${result.remaining ?? 0}</div></div><div class="score">${result.score ?? 0}</div>`;
        cardsResultsList.appendChild(row);
      });
      if (cardsResultsMeta) {
        if (cards.finishedReason === 'winner' && cards.winner) {
          const winnerName = players[cards.winner]?.name || 'لاعب';
          cardsResultsMeta.textContent = `الفائز: ${winnerName}`;
        } else if (cards.finishedReason === 'no_moves') {
          cardsResultsMeta.textContent = 'الجولة انتهت بعد تعذر إيجاد كلمات جديدة';
        } else {
          cardsResultsMeta.textContent = 'تم حساب النتائج';
        }
      }
      if (cardsResultsTotals) {
        cardsResultsTotals.classList.remove('hidden');
        if (cardsAggregateList) cardsAggregateList.innerHTML = '';
        const updateResultsTotals = (arr) => {
          if (!cardsAggregateList) return;
          cardsAggregateList.innerHTML = '';
          arr.forEach((entry, idx) => {
            const row = document.createElement('div');
            row.className = 'cards-results-card' + (entry.pid === UID ? ' me' : '');
            row.innerHTML = `<div><div class="name">${entry.name}</div><div class="meta">الترتيب: ${idx + 1}</div></div><div class="score">${entry.total}</div>`;
            cardsAggregateList.appendChild(row);
          });
        };
        aggregateTotals(updateResultsTotals);
        setTimeout(() => aggregateTotals(null), 400);
      }
    } else {
      cardsResults.classList.add('hidden');
      cardsResultsList.innerHTML = '';
      if (cardsResultsMeta) cardsResultsMeta.textContent = '';
      if (cardsResultsTotals) {
        cardsResultsTotals.classList.add('hidden');
        if (cardsAggregateList) cardsAggregateList.innerHTML = '';
      }
    }
  }
  if (cards.timerSec && cards.turnDeadline && cards.state === 'playing' && cards.currentTurn) {
    const shouldAuto = cards.currentTurn === UID;
    setupCardsTimer(cards.turnDeadline, shouldAuto);
  } else {
    clearCardsTimer();
  }
  cardsRefreshSelectionUI();
  cardsUpdateActionButtons();
  if (IS_HOST && cards.needsScoring) {
    maybeHandleCardsScoring(round);
  }
}

function mutateCardsRound(mutator) {
  if (!CURRENT_ROUND_ID) return Promise.resolve({ committed: false });
  const roundRef = ref(db, `games/${GAME_ID}/rounds/${CURRENT_ROUND_ID}`);
  return runTransaction(roundRef, (round) => {
    if (!round || !round.cards) return round;
    const res = mutator(round);
    if (res === false) return round;
    return round;
  });
}

async function startCardsRound() {
  if (!IS_HOST || cardsActionBusy) return;
  cardsActionBusy = true;
  try {
    const settingsRef = ref(db, `games/${GAME_ID}/settings`);
    const stSnap = await get(settingsRef); if (!stSnap.exists()) throw new Error('settings missing');
    const st = stSnap.val();
    const number = (st.currentRound || 0) + 1;
    const rid = push(ref(db, `games/${GAME_ID}/rounds`)).key;
    const handChoice = Number(cardsLobbyHand?.value || '5') === 10 ? 10 : 5;
    const tableChoice = Number(cardsLobbyTable?.value || '3') === 4 ? 4 : 3;
    const timerChoiceRaw = Number(cardsLobbyTimer?.value || '60');
    const timerSec = timerChoiceRaw > 0 ? timerChoiceRaw : null;
    const lettersPerHand = handChoice === 10 ? 8 : 4;
    const jokersPerHand = handChoice === 10 ? 2 : 1;
    const playersSnap = await get(ref(db, `games/${GAME_ID}/players`));
    const playersData = playersSnap.val() || {};
    const order = Object.entries(playersData).map(([pid, p]) => ({ pid, name: p?.name || 'لاعب', joinedAt: p?.joinedAt || 0 }));
    if (!order.length) { toast('لا يوجد لاعبين في الغرفة'); return; }
    shuffleArray(order);
    const turnOrder = order.map((o) => o.pid);
    const tableCards = buildCardsTable(tableChoice);
    const now = serverNow();
    const cardsPlayers = {};
    order.forEach(({ pid, name }) => {
      cardsPlayers[pid] = {
        name,
        hand: createCardsHand(lettersPerHand, jokersPerHand),
        switchUsed: false,
        passes: 0,
        lastWord: null
      };
    });
    const turnCounts = {};
    order.forEach(({ pid }) => { turnCounts[pid] = 0; });
    const roundPayload = {
      number,
      alphabet: 'ar',
      status: 'cards_playing',
      startedAt: now,
      letter: tableCards.map((c) => c.letter).join(' - '),
      cards: {
        state: 'playing',
        config: {
          handSize: handChoice,
          lettersPerPlayer: lettersPerHand,
          jokersPerPlayer: jokersPerHand,
          tableSize: tableChoice,
          timerSec
        },
        table: tableCards,
        players: cardsPlayers,
        turnCounts,
        pendingWinner: null,
        turnOrder,
        currentTurn: turnOrder[0],
        currentTurnIndex: 0,
        pendingMove: null,
        history: [],
        lastAction: null,
        lastWord: null,
        lastPlayer: null,
        timerSec,
        turnDeadline: timerSec ? (now + timerSec * 1000) : null,
        switchLog: [],
        needsScoring: false,
        finishedReason: null,
        winner: null
      }
    };
    await set(ref(db, `games/${GAME_ID}/rounds/${rid}`), roundPayload);
    await update(settingsRef, { currentRound: number, currentRoundId: rid });
    CURRENT_ROUND_ID = rid; CURRENT_ROUND_NUM = number;
    CURRENT_LETTER = roundPayload.letter;
    roundNo.textContent = roundNo2.textContent = number;
    currentLetter.textContent = letterText.textContent = CURRENT_LETTER;
    const extras = [
      `كروت الطاولة: ${tableChoice}`,
      `كروت اليد: ${handChoice}`,
      timerSec ? (timerSec >= 120 ? 'الوقت: دقيقتان' : timerSec >= 60 ? 'الوقت: دقيقة' : `الوقت: ${timerSec} ث`) : 'الوقت: مفتوح'
    ];
    if (roundExtra) roundExtra.textContent = extras.join(' • ');
    waitingNotice.classList.add('hidden');
    lobbyView.classList.add('hidden'); gameView.classList.remove('hidden');
    headerLetterPickerWrap.classList.add('hidden');
    cardsLocalState = { selectedHandId: null, selectedHandType: null, selectedHandLetter: null, selectedTableIndex: null, lastTurnId: null, canAct: false, pendingMove: false, switchUsed: false, canForceNext: false };
    cardsLastHandClick = { id: null, ts: 0, count: 0 };
    resetCardsSelections();
    attachRoundListeners();
    toast('تم بدء جولة كروت كومبليت 🎴');
  } catch (err) {
    console.error('startCardsRound', err);
    toast('تعذر بدء جولة كروت كومبليت');
  } finally {
    cardsActionBusy = false;
  }
}

async function cardsPlayMove() {
  if (cardsActionBusy) return;
  if (!cardsLocalState.canAct || cardsLocalState.pendingMove) {
    toast('ليس دورك الآن');
    return;
  }
  const word = (cardsWordInput?.value || '').trim();
  if (!word) {
    toast('اكتب الكلمة أولاً');
    return;
  }
  if (!cardsLocalState.selectedHandId) {
    toast('اختر الكارت من يدك');
    return;
  }
  if (cardsLocalState.selectedTableIndex === null || cardsLocalState.selectedTableIndex === undefined) {
    toast('اختر كارت من الطاولة');
    return;
  }
  const jokerLetter = cardsLocalState.selectedHandType === 'joker' ? (cardsJokerSelect?.value || '') : null;
  if (cardsLocalState.selectedHandType === 'joker' && !jokerLetter) {
    toast('اختر حرف الجوكر');
    return;
  }
  cardsActionBusy = true;
  let autoApproveAfterPlay = false;
  try {
    const res = await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || cards.state !== 'playing') return false;
      if (cards.currentTurn !== UID) return false;
      if (cards.pendingMove) return false;
      const player = cards.players?.[UID];
      if (!player) return false;
      const hand = Array.isArray(player.hand) ? player.hand : [];
      const cardIndex = hand.findIndex((c) => c.id === cardsLocalState.selectedHandId);
      if (cardIndex === -1) return false;
      const card = hand[cardIndex];
      if (card.type === 'joker' && !jokerLetter) return false;
      const tableIndex = cardsLocalState.selectedTableIndex;
      const table = Array.isArray(cards.table) ? cards.table : [];
      if (tableIndex < 0 || tableIndex >= table.length) return false;
      const tableCard = table[tableIndex];
      const newLetter = card.type === 'joker' ? jokerLetter : card.letter;
      const prevLetter = tableCard.letter;
      hand.splice(cardIndex, 1);
      player.hand = hand;
      tableCard.letter = newLetter;
      tableCard.replacedAt = Date.now();
      tableCard.replacedBy = UID;
      table[tableIndex] = tableCard;
      cards.table = table;
      cards.pendingMove = {
        pid: UID,
        word,
        tableIndex,
        previousLetter: prevLetter,
        newLetter,
        submittedAt: Date.now(),
        handCard: card
      };
      cards.state = 'awaiting_host';
      cards.lastPendingWord = word;
      cards.lastPendingPlayer = UID;
      cards.turnDeadline = null;
      pushCardsHistory(cards, { type: 'play_attempt', pid: UID, word, tableIndex, at: Date.now(), newLetter });
      return round;
    });
    if (!res.committed) {
      toast('لم يتم إرسال الحركة، حاول مرة أخرى');
    } else {
      cardsWordInput.value = '';
      resetCardsSelections();
      if (IS_HOST) autoApproveAfterPlay = true;
    }
  } catch (err) {
    console.error('cardsPlayMove', err);
    toast('حدث خطأ أثناء لعب الكارت');
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
    if (autoApproveAfterPlay) {
      autoApprovePendingForHost();
    }
  }
}

async function cardsPassTurn() {
  if (cardsActionBusy) return;
  if (!cardsLocalState.canAct || cardsLocalState.pendingMove) {
    toast('لا يمكن تمرير الدور الآن');
    return;
  }
  cardsActionBusy = true;
  try {
    const res = await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || cards.state !== 'playing') return false;
      if (cards.currentTurn !== UID) return false;
      if (cards.pendingMove) return false;
      const player = cards.players?.[UID];
      if (!player) return false;
      player.passes = (player.passes || 0) + 1;
      pushCardsHistory(cards, { type: 'pass', pid: UID, at: Date.now() });
      markPlayerTurn(cards, UID);
      if (maybeResolvePendingWinner(cards, round)) {
        return round;
      }
      const next = findNextCardsPlayer(cards, cards.currentTurnIndex);
      if (next.nextPlayerId) {
        cards.currentTurn = next.nextPlayerId;
        cards.currentTurnIndex = next.nextIndex;
        cards.turnDeadline = cards.timerSec ? (serverNow() + cards.timerSec * 1000) : null;
      } else {
        cards.currentTurn = null;
        cards.currentTurnIndex = null;
        cards.turnDeadline = null;
        cards.state = 'finished';
        cards.needsScoring = true;
        cards.finishedReason = 'no_moves';
        round.status = 'cards_finished';
      }
      return round;
    });
    if (!res.committed) {
      toast('تعذر تمرير الدور');
    } else {
      toast('تم تمرير الدور');
      resetCardsSelections();
      cardsWordInput.value = '';
    }
  } catch (err) {
    console.error('cardsPassTurn', err);
    toast('حدث خطأ أثناء تمرير الدور');
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
  }
}

async function cardsTriggerSwitch() {
  if (cardsActionBusy) return;
  if (!cardsLocalState.canAct || cardsLocalState.pendingMove) {
    toast('لا يمكن استخدام Switch الآن');
    return;
  }
  if (cardsLocalState.switchUsed) {
    toast('استخدمت Switch بالفعل في هذه الجولة');
    return;
  }
  cardsActionBusy = true;
  try {
    const res = await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || cards.state !== 'playing') return false;
      if (cards.currentTurn !== UID) return false;
      if (cards.pendingMove) return false;
      const player = cards.players?.[UID];
      if (!player || player.switchUsed) return false;
      const size = cards.config?.tableSize || (Array.isArray(cards.table) ? cards.table.length : 3);
      cards.table = buildCardsTable(size);
      player.switchUsed = true;
      pushCardsHistory(cards, { type: 'switch', pid: UID, at: Date.now(), table: cards.table.map((c) => c.letter) });
      return round;
    });
    if (!res.committed) {
      toast('فشل Switch، حاول مرة أخرى');
    } else {
      toast('تم تحديث كروت الطاولة 🎲');
    }
  } catch (err) {
    console.error('cardsTriggerSwitch', err);
    toast('حدث خطأ أثناء Switch');
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
  }
}

async function cardsApprovePending() {
  await approvePendingMove(false);
}

async function autoApprovePendingForHost() {
  await approvePendingMove(true);
}

async function approvePendingMove(autoMode) {
  if (!IS_HOST || !CURRENT_ROUND_ID) return;
  if (!autoMode && cardsActionBusy) return;
  if (!autoMode) cardsActionBusy = true;
  try {
    const res = await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || !cards.pendingMove) return false;
      const pending = cards.pendingMove;
      if (autoMode && pending.pid !== UID) return false;
      const player = cards.players?.[pending.pid];
      const table = Array.isArray(cards.table) ? cards.table.slice() : [];
      const hand = Array.isArray(player?.hand) ? player.hand.slice() : [];
      const cardIndex = hand.findIndex((c) => c && c.id === pending.handCard?.id);
      if (cardIndex >= 0) { hand.splice(cardIndex, 1); }
      if (player) {
        player.hand = hand;
        player.lastWord = pending.word;
        cards.players[pending.pid] = player;
      }
      if (table[pending.tableIndex]) {
        table[pending.tableIndex].letter = pending.newLetter;
      }
      cards.pendingMove = null;
      cards.lastAction = { type: 'play', pid: pending.pid, word: pending.word, at: serverNow(), tableIndex: pending.tableIndex };
      cards.lastWord = pending.word;
      cards.lastPlayer = pending.pid;
      cards.table = table;
      cards.state = 'playing';
      pushCardsHistory(cards, { type: 'play', pid: pending.pid, word: pending.word, tableIndex: pending.tableIndex, at: serverNow(), result: 'approved' });
      const turnCount = markPlayerTurn(cards, pending.pid);
      if (player && player.hand.length === 0) {
        if (!cards.pendingWinner) { cards.pendingWinner = { pid: pending.pid, turn: turnCount }; }
        if (maybeResolvePendingWinner(cards, round)) return round;
      } else if (maybeResolvePendingWinner(cards, round)) {
        return round;
      }
      const next = findNextCardsPlayer(cards, cards.currentTurnIndex);
      cards.currentTurn = next.nextPlayerId;
      cards.currentTurnIndex = next.nextIndex;
      cards.turnDeadline = (cards.timerSec && next.nextPlayerId) ? (serverNow() + cards.timerSec * 1000) : null;
      return round;
    });
    if (!res.committed) {
      if (!autoMode) toast('تعذر اعتماد الكلمة');
    } else if (!autoMode) {
      toast('تم اعتماد الكلمة ✅');
    }
    if (res.committed) {
      const latest = res.snapshot?.val();
      if (latest?.cards?.needsScoring) { await applyCardsScores(latest); }
      else { maybeHandleCardsScoring(latest); }
    }
  } catch (err) {
    console.error('cardsApprovePending', err);
    if (!autoMode) toast('حدث خطأ أثناء الاعتماد');
  } finally {
    if (!autoMode) {
      cardsActionBusy = false;
      cardsUpdateActionButtons();
    }
  }
}
async function cardsRejectPending() {
  if (!IS_HOST || cardsActionBusy) return;
  cardsActionBusy = true;
  try {
    const res = await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || !cards.pendingMove) return false;
      const pending = cards.pendingMove;
      const player = cards.players?.[pending.pid];
      const table = Array.isArray(cards.table) ? cards.table : [];
      if (table[pending.tableIndex]) {
        table[pending.tableIndex].letter = pending.previousLetter;
      }
      cards.table = table;
      if (player) {
        const hand = Array.isArray(player.hand) ? player.hand : [];
        hand.push(pending.handCard);
        player.hand = shuffleArray(hand);
      }
      cards.pendingMove = null;
      cards.state = 'playing';
      pushCardsHistory(cards, { type: 'play', pid: pending.pid, word: pending.word, tableIndex: pending.tableIndex, at: Date.now(), result: 'rejected' });
      const next = findNextCardsPlayer(cards, cards.currentTurnIndex);
      if (next.nextPlayerId) {
        cards.currentTurn = next.nextPlayerId;
        cards.currentTurnIndex = next.nextIndex;
        cards.turnDeadline = cards.timerSec ? (serverNow() + cards.timerSec * 1000) : null;
      } else {
        cards.currentTurn = null;
        cards.currentTurnIndex = null;
        cards.turnDeadline = null;
        cards.state = 'finished';
        cards.needsScoring = true;
        cards.finishedReason = 'no_moves';
        round.status = 'cards_finished';
      }
      return round;
    });
    if (!res.committed) {
      toast('تعذر إعادة الكارت');
    } else {
      toast('تمت إعادة الكارت للاعب');
    }
  } catch (err) {
    console.error('cardsRejectPending', err);
    toast('حدث خطأ أثناء إعادة الكارت');
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
  }
}

async function cardsForceNext() {
  if (!IS_HOST || cardsActionBusy) return;
  cardsActionBusy = true;
  try {
    const res = await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || cards.state !== 'playing') return false;
      if (cards.pendingMove) return false;
      const currentId = cards.currentTurn;
      pushCardsHistory(cards, { type: 'force_next', pid: UID, at: Date.now(), skipped: currentId });
      if (currentId) {
        markPlayerTurn(cards, currentId);
        if (maybeResolvePendingWinner(cards, round)) {
          return round;
        }
      }
      const next = findNextCardsPlayer(cards, cards.currentTurnIndex);
      if (next.nextPlayerId) {
        cards.currentTurn = next.nextPlayerId;
        cards.currentTurnIndex = next.nextIndex;
        cards.turnDeadline = cards.timerSec ? (serverNow() + cards.timerSec * 1000) : null;
      } else {
        cards.currentTurn = null;
        cards.currentTurnIndex = null;
        cards.turnDeadline = null;
        cards.state = 'finished';
        cards.needsScoring = true;
        cards.finishedReason = 'no_moves';
        round.status = 'cards_finished';
      }
      return round;
    });
    if (!res.committed) {
      toast('لم يتم تخطي اللاعب');
    } else {
      toast('تم تخطي اللاعب الحالي');
    }
  } catch (err) {
    console.error('cardsForceNext', err);
    toast('تعذر تخطي اللاعب');
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
  }
}

async function cardsEndRound(reason = 'host_end') {
  if (!IS_HOST || cardsActionBusy) return;
  cardsActionBusy = true;
  try {
    const res = await mutateCardsRound((round) => {
      const cards = round.cards;
      if (!cards || cards.state === 'finished') return false;
      if (cards.pendingMove) {
        const pending = cards.pendingMove;
        const player = cards.players?.[pending.pid];
        const table = Array.isArray(cards.table) ? cards.table : [];
        if (table[pending.tableIndex]) {
          table[pending.tableIndex].letter = pending.previousLetter;
        }
        cards.table = table;
        if (player) {
          const hand = Array.isArray(player.hand) ? player.hand : [];
          hand.push(pending.handCard);
          player.hand = shuffleArray(hand);
        }
        cards.pendingMove = null;
      }
      cards.state = 'finished';
      cards.needsScoring = true;
      cards.finishedReason = reason;
      cards.turnDeadline = null;
      cards.currentTurn = null;
      cards.currentTurnIndex = null;
      cards.pendingWinner = null;
      round.status = 'cards_finished';
      pushCardsHistory(cards, { type: 'end_round', pid: UID, at: Date.now(), reason });
      return round;
    });
    if (!res.committed) {
      toast('تعذر إنهاء الجولة');
    } else {
      toast('تم إنهاء الجولة');
      maybeHandleCardsScoring(res.snapshot.val());
    }
  } catch (err) {
    console.error('cardsEndRound', err);
    toast('حدث خطأ أثناء إنهاء الجولة');
  } finally {
    cardsActionBusy = false;
    cardsUpdateActionButtons();
  }
}

async function applyCardsScores(roundSnapshot) {
  if (!IS_HOST || cardsScoringBusy) return;
  if (!CURRENT_ROUND_ID) return;
  cardsScoringBusy = true;
  try {
    const roundId = CURRENT_ROUND_ID;
    const roundRef = ref(db, `games/${GAME_ID}/rounds/${roundId}`);
    const res = await runTransaction(roundRef, (round) => {
      if (!round || !round.cards || !round.cards.needsScoring) return round;
      const cards = round.cards;
      const { remaining, totals } = summarizeCardsScores(cards);
      const results = {};
      Object.entries(cards.players || {}).forEach(([pid, state]) => {
        results[pid] = {
          name: state?.name || 'لاعب',
          remaining: remaining[pid] ?? 0,
          score: totals[pid] ?? 0
        };
      });
      const order = Object.keys(results).sort((a, b) => (totals[b] || 0) - (totals[a] || 0));
      const finishedAt = Date.now();
      cards.results = results;
      cards.resultsOrder = order;
      cards.remaining = remaining;
      cards.needsScoring = false;
      cards.state = 'finished';
      cards.finishedAt = finishedAt;
      if (!cards.finishedReason) cards.finishedReason = 'host_end';
      round.status = 'cards_finished';
      round.completedAt = finishedAt;
      round.totals = totals;
      return round;
    });
    if (!res.committed) {
      cardsScoringBusy = false;
      return;
    }
    aggregateTotals(null, { sync: true });
    toast('تم حساب نتائج الجولة 👑');
  } catch (err) {
    console.error('applyCardsScores', err);
    toast('تعذر حساب النتائج، حاول مرة أخرى');
  } finally {
    cardsScoringBusy = false;
  }
}

function maybeHandleCardsScoring(roundSnapshot) {
  if (!IS_HOST) return;
  if (!roundSnapshot?.cards?.needsScoring) return;
  if (cardsScoringBusy) return;
  applyCardsScores(roundSnapshot);
}

// ===== Story Mode =====
function clearStoryTimer() {
  if (storyTimerInterval) { clearInterval(storyTimerInterval); storyTimerInterval = null; }
}

function clearStoryFinishOverlayTimer() {
  if (storyFinishTimeout) { clearTimeout(storyFinishTimeout); storyFinishTimeout = null; }
}

function formatLineNumber(n) {
  return String(n).padStart(2, '0');
}

function formatTimer(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const mm = String(Math.floor(total / 60)).padStart(2, '0');
  const ss = String(total % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

const escapeHtml = (str = '') => String(str)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#039;');

function renderStoryLines(story) {
  if (!storyLines) return;
  const lines = Array.isArray(story?.lines) ? story.lines : [];
  storyLines.innerHTML = '';
  const baseLi = document.createElement('li');
  baseLi.className = 'story-line story-line-base';
  baseLi.innerHTML = `<span class="story-line-text">في يومٍ من الأيام كان في...</span>`;
  storyLines.appendChild(baseLi);
  lines.forEach((ln, idx) => {
    const li = document.createElement('li');
    const classes = ['story-line'];
    if (ln.final) classes.push('story-line-final');
    li.className = classes.join(' ');
    const lineNumber = formatLineNumber(idx + 1);
    const name = (story?.names && story.names[ln.pid]) || ln.name || 'لاعب';
    const text = escapeHtml(ln.text || '');
    li.innerHTML = `<span class="story-line-index">${lineNumber}</span><div class="flex-1"><span class="story-line-text">${text}</span><span class="story-line-author">${escapeHtml(name)}</span></div>`;
    storyLines.appendChild(li);
  });
}

function setupStoryTimer(story) {
  if (!storyTimerBlock || !storyTimer) return;
  const active = story && story.stage === 'writing' && story.deadlineAt;
  if (!active) {
    storyTimerBlock.classList.add('hidden');
    storyTimer.textContent = '—';
    clearStoryTimer();
    return;
  }
  const deadline = story.deadlineAt;
  const update = () => {
    const remainingMs = deadline - Date.now();
    const remainingSec = Math.max(0, Math.round(remainingMs / 1000));
    storyTimer.textContent = formatTimer(remainingSec);
    if (remainingSec <= 0) {
      clearStoryTimer();
    }
  };
  clearStoryTimer();
  storyTimerBlock.classList.remove('hidden');
  update();
  storyTimerInterval = setInterval(update, 500);
}

function updateStoryUI(story) {
  latestStorySnapshot = story || null;
  if (!storyStage) return;
  storyStage.classList.remove('hidden');
  answerStage.classList.add('hidden'); scoringStage.classList.add('hidden');
  lobbyView.classList.add('hidden'); gameView.classList.remove('hidden');
  scorebar.classList.add('hidden');

  if (!story || !story.status) {
    storyPlay?.classList.add('hidden');
    storyFinishedOverlay?.classList.add('hidden');
    hideStoryReadView();
    if (storyLinesMeta) storyLinesMeta.textContent = '0 سطر مكتوب';
    storyTitleShow.textContent = '—';
    renderStoryLines(null);
    storySetup?.classList.toggle('hidden', !IS_HOST);
    storyWaiting?.classList.toggle('hidden', !!IS_HOST);
    storyHostControls?.classList.add('hidden');
    storyInputWrap?.classList.add('hidden');
    clearStoryTimer();
    clearStoryFinishOverlayTimer();
    storyFinishToken++;
    if (storyAuthors) storyAuthors.textContent = '';
    return;
  }

  storySetup?.classList.add('hidden');
  storyWaiting?.classList.add('hidden');
  storyPlay?.classList.remove('hidden');
  renderStoryLines(story);
  storyTitleShow.textContent = story.title || '—';

  const lines = Array.isArray(story.lines) ? story.lines : [];
  const lineCount = lines.length;
  if (storyLinesMeta) {
    if (story.maxLines) {
      storyLinesMeta.textContent = `${lineCount} / ${story.maxLines} أسطر`;
    } else {
      storyLinesMeta.textContent = `${lineCount} سطر مكتوب`;
    }
  }

  const order = Array.isArray(story.order) ? story.order : [];
  const names = story.names || {};
  const curIdx = story.currentTurnIndex || 0;
  const currentPlayerId = story.currentPlayer || (order.length ? order[curIdx % order.length] : null);
  const currentPlayerName = currentPlayerId ? (names[currentPlayerId] || 'لاعب') : '—';
  const nextLineNumber = lineCount + 1;
  const isFinalLine = !!story.finalMode || (!!story.maxLines && nextLineNumber >= story.maxLines);

  const stage = story.stage || 'idle';
  if (stage === 'writing') {
    storyTurnLabel.textContent = currentPlayerName;
    storyNextPrompt.textContent = isFinalLine ? 'ضع ختامًا للقصة' : `السطر رقم ${nextLineNumber}`;
  } else if (stage === 'awaiting_next') {
    storyTurnLabel.textContent = 'بانتظار المضيف';
    storyNextPrompt.textContent = story.finalQueued ? 'السطر القادم سيكون الختام' : 'استعدوا للسطر التالي';
  } else if (stage === 'finished') {
    storyTurnLabel.textContent = 'اكتملت القصة';
    storyNextPrompt.textContent = 'يمكنكم قراءة القصة كاملة';
  } else {
    storyTurnLabel.textContent = 'قيد التحضير';
    storyNextPrompt.textContent = 'اضغط ابدأ الجولة لبدء أول سطر';
  }

  setupStoryTimer(story);

  const canSubmit = stage === 'writing' && currentPlayerId === UID && story.status === 'active';
  if (storyInputWrap) {
    storyInputWrap.classList.toggle('hidden', !canSubmit);
    if (submitStoryLineBtn) submitStoryLineBtn.classList.toggle('hidden', !canSubmit);
    if (canSubmit) {
      if (storyInputLabel) storyInputLabel.textContent = isFinalLine ? 'ضع ختامًا مميزًا' : 'أضف سطرًا للقصة';
      storyInputPlaceholderUpdate(isFinalLine);
    } else {
      if (storyInput) storyInput.value = '';
    }
  }

  if (storyHostControls) {
    const isFinished = story.status === 'finished';
    storyHostControls.classList.toggle('hidden', !IS_HOST);
    if (IS_HOST) {
      startStoryRoundBtn?.classList.toggle('hidden', !(stage === 'idle'));
      nextStoryPlayerBtn?.classList.toggle('hidden', !(stage === 'awaiting_next'));
      requestStoryFinalBtn?.classList.toggle('hidden', !(!story.maxLines && stage === 'awaiting_next' && lineCount >= 5 && !story.finalQueued && story.status === 'active'));
      resetStoryBtn?.classList.toggle('hidden', !isFinished);
    }
  }

  if (story.status === 'finished') {
    const seen = new Set();
    const authorNames = [];
    lines.forEach(ln => {
      if (ln && ln.pid && !seen.has(ln.pid)) {
        seen.add(ln.pid);
        authorNames.push(names[ln.pid] || ln.name || 'لاعب');
      }
    });
    if (storyAuthors) {
      if (authorNames.length) {
        storyAuthors.textContent = 'قصة من تأليف: ' + authorNames.join('، ');
      } else {
        storyAuthors.textContent = 'قصة مشتركة';
      }
    }
    clearStoryTimer();
    storyInputWrap?.classList.add('hidden');
    hideStoryReadView();
    clearStoryFinishOverlayTimer();
    storyFinishedOverlay?.classList.add('hidden');
    storyFinishToken++;
    const token = storyFinishToken;
    storyFinishTimeout = setTimeout(() => {
      if (token !== storyFinishToken) return;
      if (latestStorySnapshot && latestStorySnapshot.status === 'finished') {
        storyFinishedOverlay?.classList.remove('hidden');
      }
      storyFinishTimeout = null;
    }, 5000);
  } else {
    storyFinishToken++;
    storyFinishedOverlay?.classList.add('hidden');
    if (storyAuthors) storyAuthors.textContent = '';
    hideStoryReadView();
    clearStoryFinishOverlayTimer();
  }
}

function storyInputPlaceholderUpdate(isFinalLine) {
  if (!storyInput) return;
  storyInput.placeholder = isFinalLine ? 'اكتب نهاية القصة هنا...' : 'اكتب السطر هنا...';
  if (storyInputHint) {
    storyInputHint.textContent = isFinalLine ? 'حاول أن تمنح القصة نهاية مذهلة!' : 'الجملة يجب أن تحتوي على ثلاث كلمات على الأقل.';
  }
}

function hideStoryReadView() {
  storyReadView?.classList.add('hidden');
}

function showStoryReadView() {
  const story = latestStorySnapshot;
  if (!story || story.status !== 'finished') { return; }
  storyFinishedOverlay?.classList.add('hidden');
  clearStoryFinishOverlayTimer();
  storyFinishToken++;
  const lines = Array.isArray(story.lines) ? story.lines : [];
  const names = story.names || {};
  const paragraphs = ['في يومٍ من الأيام كان في...'].concat(lines.map(ln => ln?.text || ''));
  if (storyReadContent) {
    storyReadContent.innerHTML = paragraphs.map(txt => `<p>${escapeHtml(txt)}</p>`).join('');
  }
  if (storyReadTitle) {
    storyReadTitle.textContent = story.title || '—';
  }
  const seen = new Set();
  const authorNames = [];
  lines.forEach(ln => {
    if (ln && ln.pid && !seen.has(ln.pid)) {
      seen.add(ln.pid);
      authorNames.push(names[ln.pid] || ln.name || 'لاعب');
    }
  });
  const authorsLabel = authorNames.length ? 'قصة من تأليف: ' + authorNames.join('، ') : 'قصة مشتركة';
  if (storyReadAuthors) {
    storyReadAuthors.textContent = authorsLabel;
  }
  storyReadView?.classList.remove('hidden');
}

function attachStoryListeners() {
  storyStage.classList.remove('hidden');
  answerStage.classList.add('hidden'); scoringStage.classList.add('hidden');
  lobbyView.classList.add('hidden'); gameView.classList.remove('hidden');
  scorebar.classList.add('hidden');
  if (storyListener) { off(storyListener); storyListener = null; }
  storyListener = ref(db, `games/${GAME_ID}/story`);
  onValue(storyListener, (snap) => {
    updateStoryUI(snap.val());
  });
}

async function startStory() {
  if (!IS_HOST) return;
  const title = (storyTitle?.value || '').trim();
  if (!title) { toast('اكتب عنوان القصة أولًا'); return; }
  const lenVal = storyLengthSelect?.value || '6';
  const timerVal = Number(storyTimerSelect?.value || '0');
  const maxLines = (lenVal === 'open') ? null : Number(lenVal);
  // Freeze player order
  const ps = await get(ref(db, `games/${GAME_ID}/players`));
  const players = ps.val() || {};
  const order = Object.entries(players).sort((a, b) => (a[1].joinedAt || 0) - (b[1].joinedAt || 0)).map(([pid]) => pid);
  if (!order.length) { toast('لا يوجد لاعبين بعد'); return; }
  const names = {}; order.forEach(pid => names[pid] = (players[pid]?.name) || 'لاعب');
  await set(ref(db, `games/${GAME_ID}/story`), {
    status: 'active',
    title,
    maxLines: maxLines || null,
    timePerPlayer: timerVal > 0 ? timerVal : null,
    order,
    names,
    lines: [],
    currentTurnIndex: 0,
    currentPlayer: null,
    stage: 'idle',
    turnStartedAt: null,
    deadlineAt: null,
    finalQueued: false,
    finalMode: false,
    createdAt: Date.now()
  });
  toast('تم تجهيز القصة!');
}

async function beginStoryRound() {
  if (!IS_HOST) return;
  const storyRef = ref(db, `games/${GAME_ID}/story`);
  const res = await runTransaction(storyRef, (story) => {
    if (!story || story.status !== 'active') return story;
    if (story.stage !== 'idle') return story;
    const order = Array.isArray(story.order) ? story.order : [];
    if (!order.length) return story;
    const idx = story.currentTurnIndex || 0;
    const playerId = order[idx % order.length];
    story.currentPlayer = playerId;
    story.stage = 'writing';
    story.turnStartedAt = Date.now();
    const timePer = story.timePerPlayer ? Number(story.timePerPlayer) : 0;
    story.deadlineAt = timePer ? (story.turnStartedAt + timePer * 1000) : null;
    story.finalMode = !!story.finalQueued;
    story.finalQueued = false;
    return story;
  });
  if (!res.committed) { toast('تعذر بدء الجولة. تأكد أن القصة جاهزة.'); }
}

async function advanceStoryPlayer() {
  if (!IS_HOST) return;
  const storyRef = ref(db, `games/${GAME_ID}/story`);
  const res = await runTransaction(storyRef, (story) => {
    if (!story || story.status !== 'active') return story;
    if (story.stage !== 'awaiting_next') return story;
    const order = Array.isArray(story.order) ? story.order : [];
    if (!order.length) return story;
    story.currentTurnIndex = ((story.currentTurnIndex || 0) + 1) % order.length;
    const playerId = order[story.currentTurnIndex];
    story.currentPlayer = playerId;
    story.stage = 'writing';
    story.turnStartedAt = Date.now();
    const timePer = story.timePerPlayer ? Number(story.timePerPlayer) : 0;
    story.deadlineAt = timePer ? (story.turnStartedAt + timePer * 1000) : null;
    story.finalMode = !!story.finalQueued;
    story.finalQueued = false;
    return story;
  });
  if (!res.committed) { toast('تعذر الانتقال لللاعب التالي.'); }
}

async function requestStoryFinal() {
  if (!IS_HOST) return;
  const storyRef = ref(db, `games/${GAME_ID}/story`);
  await runTransaction(storyRef, (story) => {
    if (!story || story.status !== 'active') return story;
    if (story.maxLines) return story;
    if (story.stage !== 'awaiting_next') return story;
    const lines = Array.isArray(story.lines) ? story.lines : [];
    if (lines.length < 5) return story;
    if (story.finalQueued) return story;
    story.finalQueued = true;
    return story;
  });
}

async function resetStory() {
  if (!IS_HOST) return;
  await set(ref(db, `games/${GAME_ID}/story`), null);
  clearStoryTimer();
  hideStoryReadView();
  clearStoryFinishOverlayTimer();
  storyFinishToken++;
  storyFinishedOverlay?.classList.add('hidden');
  latestStorySnapshot = null;
  toast('تمت إعادة تعيين القصة.');
}

async function submitStoryLine() {
  const txt = (storyInput?.value || '').trim();
  if (!txt) { toast('اكتب السطر أولًا'); return; }
  const wc = txt.split(/\s+/).filter(Boolean).length;
  if (wc < 3) { toast('السطر يجب أن يحتوي على ثلاث كلمات على الأقل'); return; }
  const storyRef = ref(db, `games/${GAME_ID}/story`);
  const res = await runTransaction(storyRef, (story) => {
    if (!story || story.status !== 'active') return story;
    if (story.stage !== 'writing') return story;
    if (story.currentPlayer !== UID) return story;
    const lines = Array.isArray(story.lines) ? story.lines.slice() : [];
    const isFinal = !!story.finalMode || (!!story.maxLines && (lines.length + 1) >= story.maxLines);
    lines.push({ pid: UID, text: txt, at: Date.now(), final: isFinal });
    story.lines = lines;
    story.stage = isFinal ? 'finished' : 'awaiting_next';
    if (isFinal) {
      story.status = 'finished';
      story.currentPlayer = null;
      story.turnStartedAt = null;
      story.deadlineAt = null;
      story.finalMode = false;
      story.finalQueued = false;
      story.finishedAt = Date.now();
    } else {
      story.currentPlayer = null;
      story.turnStartedAt = null;
      story.deadlineAt = null;
      story.finalMode = false;
    }
    return story;
  });
  if (!res.committed) {
    toast('لم يتم حفظ السطر. تأكد أن دورك ما زال قائمًا.');
    return;
  }
  storyInput.value = '';
}

cardsPlayBtn?.addEventListener('click', cardsPlayMove);
cardsPassBtn?.addEventListener('click', cardsPassTurn);
cardsSwitchBtn?.addEventListener('click', cardsTriggerSwitch);
cardsApproveBtn?.addEventListener('click', cardsApprovePending);
cardsRejectBtn?.addEventListener('click', cardsRejectPending);
cardsForceNextBtn?.addEventListener('click', cardsForceNext);
cardsHostFinishBtn?.addEventListener('click', () => cardsEndRound('host_end'));
cardsReturnBtn?.addEventListener('click', cardsReturnToLobby);
cardsStartNextBtn?.addEventListener('click', async () => {
  if (!IS_HOST || cardsActionBusy) return;
  if (cardsLocalState.pendingMove) return;
  await startCardsRound();
});
cardsWordInput?.addEventListener('input', cardsUpdateActionButtons);
cardsJokerSelect?.addEventListener('change', cardsUpdateActionButtons);
cardsUpdateActionButtons();
hangmanNextRoundBtn?.addEventListener('click', async () => {
  if (!IS_HOST) return;
  await startHangmanRound();
});
hangmanBackLobbyBtn?.addEventListener('click', hangmanBackToLobby);
hangmanEndGameBtn?.addEventListener('click', endGame);

submitStoryLineBtn?.addEventListener('click', submitStoryLine);
startStoryBtn?.addEventListener('click', startStory);
startStoryRoundBtn?.addEventListener('click', beginStoryRound);
nextStoryPlayerBtn?.addEventListener('click', advanceStoryPlayer);
requestStoryFinalBtn?.addEventListener('click', requestStoryFinal);
resetStoryBtn?.addEventListener('click', resetStory);
storyReadButton?.addEventListener('click', showStoryReadView);
closeStoryReadBtn?.addEventListener('click', () => {
  hideStoryReadView();
  if (latestStorySnapshot && latestStorySnapshot.status === 'finished') {
    storyFinishedOverlay?.classList.remove('hidden');
  }
});

completeBtn.addEventListener('click', endRoundIfFirst);

// ===== Session end =====
function resetToHome(clearGame) {
  if (lobbyPlayersUnsub) { lobbyPlayersUnsub(); lobbyPlayersUnsub = null; }
  if (lobbySettingsUnsub) { lobbySettingsUnsub(); lobbySettingsUnsub = null; }
  lobbyView.classList.add('hidden'); gameView.classList.add('hidden'); setupView.classList.remove('hidden');
  CURRENT_ROUND_ID = null; CURRENT_ROUND_NUM = 0; CURRENT_LETTER = '-';
  roundNo.textContent = roundNo2.textContent = '-'; currentLetter.textContent = letterText.textContent = '-'; if (roundExtra) roundExtra.textContent = '';
  myInputs.innerHTML = ''; answersTableWrap.innerHTML = ''; leaderboard.innerHTML = '';
  cardsStage?.classList.add('hidden');
  hangmanStage?.classList.add('hidden');
  cardsResults?.classList.add('hidden');
  if (cardsResultsList) cardsResultsList.innerHTML = '';
  if (cardsResultsTotals) cardsResultsTotals.classList.add('hidden');
  if (cardsAggregateList) cardsAggregateList.innerHTML = '';
  if (cardsTable) cardsTable.innerHTML = '';
  if (cardsHand) cardsHand.innerHTML = '';
  if (cardsPendingBlock) cardsPendingBlock.classList.add('hidden');
  if (cardsStatusText) cardsStatusText.textContent = 'بانتظار بدء الجولة.';
  if (hangmanKeyboard) hangmanKeyboard.innerHTML = '';
  if (hangmanWordMask) hangmanWordMask.textContent = '-';
  if (hangmanWordReveal) hangmanWordReveal.textContent = '';
  if (hangmanStatusText) hangmanStatusText.textContent = 'بانتظار بدء الجولة...';
  if (hangmanRoundResult) hangmanRoundResult.textContent = '';
  if (hangmanLeaderboard) hangmanLeaderboard.innerHTML = '';
  if (cardsListener) { off(cardsListener); cardsListener = null; }
  clearCardsTimer();
  cardsLocalState = { selectedHandId: null, selectedHandType: null, selectedHandLetter: null, selectedTableIndex: null, lastTurnId: null, canAct: false, pendingMove: false, switchUsed: false, canForceNext: false };
  cardsLastHandClick = { id: null, ts: 0, count: 0 };
  cardsActionBusy = false;
  cardsScoringBusy = false;
  hangmanActionBusy = false;
  LAST_AGG_TOTALS = {};
  LAST_AGG_CALLBACK = null;
  CURRENT_PLAYERS = {};
  cardsUpdateActionButtons();
  storyStage?.classList.add('hidden'); storyPlay?.classList.add('hidden'); storySetup?.classList.add('hidden'); storyWaiting?.classList.add('hidden');
  storyFinishedOverlay?.classList.add('hidden');
  hideStoryReadView();
  clearStoryFinishOverlayTimer();
  storyFinishToken++;
  latestStorySnapshot = null;
  if (storyLines) { storyLines.innerHTML = `<li class="story-line story-line-base"><span class="story-line-text">في يومٍ من الأيام كان في...</span></li>`; }
  if (storyListener) { off(storyListener); storyListener = null; }
  clearStoryTimer();
  resetModeTracking();
  if (clearGame) {
    const prevGame = GAME_ID;
    if (prevGame) {
      update(ref(db, `games/${prevGame}`), { aggregateTotals: {} }).catch(() => { });
    }
    GAME_ID = null;
    if (copyCodeBtn) copyCodeBtn.classList.add('hidden');
    if (endGameBtn) endGameBtn.classList.add('hidden');
    removeParam('g');
  }
  toast('تم إنهاء اللعبة والعودة إلى القائمة الرئيسية');
}

async function endGame() {
  if (!IS_HOST || !GAME_ID) return;
  await update(ref(db, `games/${GAME_ID}/settings`), { status: 'ended', endedAt: Date.now() });
  resetToHome(true);
}
