/* ===================================================
   English Every Day — store.js v4.0
   localStorage persistence + XP / Achievements / Roadmap
   =================================================== */

const STORE_KEY = 'eed_v4';

const Store = (() => {
  // ─── Defaults ───────────────────────────────────────
  const DEFAULT = {
    // Core
    streak: 0,
    bestStreak: 0,
    lastActive: null,         // ISO "YYYY-MM-DD"
    startDate: null,           // first-ever open date

    // Words
    wordsLearned: 0,
    savedWords: [],            // word IDs

    // Quiz
    quizBest: 0,               // best percentage
    quizCount: 0,              // total quizzes completed
    quizPerfect: 0,            // 100 % scores

    // Skills (email, meeting, presentation, smalltalk)
    skillProgress: { email: 0, meeting: 0, presentation: 0, smalltalk: 0 },

    // Grammar
    grammarDone: [],           // completed grammar card IDs

    // XP / Level
    xp: 0,

    // Achievements
    unlockedAch: [],           // achievement IDs

    // Roadmap
    roadmapWeek: 1,            // current week (1-12)
    weeksDone: [],             // completed week numbers

    // Study tracking
    studyLog: [],              // [{date,mins}] — daily study minutes
    sessStart: null            // ms timestamp when session opened
  };

  // ─── Helpers ────────────────────────────────────────
  function today() {
    return new Date().toISOString().slice(0, 10);
  }

  function nowHour() {
    return new Date().getHours();
  }

  // ─── Core load / save ──────────────────────────────
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return fresh();

      // Migrate from v3 if present
      let parsed = JSON.parse(raw);
      return merge(parsed);
    } catch {
      return fresh();
    }
  }

  function fresh() {
    return JSON.parse(JSON.stringify(DEFAULT));
  }

  function merge(p) {
    return {
      ...fresh(),
      ...p,
      skillProgress: { ...DEFAULT.skillProgress, ...(p.skillProgress || {}) },
      savedWords:    Array.isArray(p.savedWords)  ? p.savedWords  : [],
      grammarDone:   Array.isArray(p.grammarDone) ? p.grammarDone : [],
      unlockedAch:   Array.isArray(p.unlockedAch) ? p.unlockedAch : [],
      weeksDone:     Array.isArray(p.weeksDone)   ? p.weeksDone   : [],
      studyLog:      Array.isArray(p.studyLog)    ? p.studyLog    : []
    };
  }

  function save(data) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch {}
  }

  // ─── Migrate v3 → v4 (run once) ───────────────────
  function migrateV3() {
    const old = localStorage.getItem('eed_v3');
    if (!old) return;
    if (localStorage.getItem(STORE_KEY)) return; // already migrated
    try {
      const p = JSON.parse(old);
      const data = merge(p);
      data.startDate = data.lastActive || today();
      save(data);
    } catch {}
  }

  // ─── Streak ─────────────────────────────────────────
  function checkStreak() {
    const data = load();
    const t    = today();

    if (data.lastActive === t) return data.streak;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yd = yesterday.toISOString().slice(0, 10);

    if (data.lastActive === yd) {
      data.streak = (data.streak || 0) + 1;
    } else {
      data.streak = 1;
    }

    if (data.streak > (data.bestStreak || 0)) {
      data.bestStreak = data.streak;
    }

    if (!data.startDate) data.startDate = t;
    data.lastActive = t;

    // Start session timer
    data.sessStart = Date.now();

    save(data);
    return data.streak;
  }

  // ─── Stats ──────────────────────────────────────────
  function getStats() {
    const data = load();
    return {
      streak:       data.streak       || 0,
      bestStreak:   data.bestStreak   || 0,
      wordsLearned: data.wordsLearned || 0,
      quizBest:     data.quizBest     || 0,
      quizCount:    data.quizCount    || 0,
      quizPerfect:  data.quizPerfect  || 0,
      lastActive:   data.lastActive   || null,
      startDate:    data.startDate    || null,
      xp:           data.xp           || 0,
      roadmapWeek:  data.roadmapWeek  || 1,
      grammarCount: (data.grammarDone || []).length,
      skillsDone:   Object.values(data.skillProgress || {}).filter(v => v >= 4).length,
      totalMins:    (data.studyLog || []).reduce((s, e) => s + (e.mins || 0), 0)
    };
  }

  // ─── XP System ──────────────────────────────────────
  function addXP(amount) {
    if (!amount || amount <= 0) return;
    const data = load();
    data.xp = (data.xp || 0) + amount;
    save(data);
    return data.xp;
  }

  function getXP()    { return load().xp || 0; }

  function getLevel() {
    const xp = getXP();
    // XP_LEVELS imported from data.js (available globally)
    if (typeof XP_LEVELS === 'undefined') return { level: 1, title: 'Beginner', title_vi: 'Người mới', xp: 0, next: 100 };

    let current = XP_LEVELS[0];
    for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
      if (xp >= XP_LEVELS[i].xp) { current = XP_LEVELS[i]; break; }
    }

    const idx  = XP_LEVELS.indexOf(current);
    const next = idx < XP_LEVELS.length - 1 ? XP_LEVELS[idx + 1].xp : current.xp;
    const prev = current.xp;
    const pct  = next > prev ? Math.min(100, ((xp - prev) / (next - prev)) * 100) : 100;

    return {
      level:    current.level,
      title:    current.title,
      title_vi: current.title_vi,
      xp,
      nextXP:   next,
      prevXP:   prev,
      pct:      Math.round(pct)
    };
  }

  // ─── Words ──────────────────────────────────────────
  function addWordsLearned(n) {
    const data = load();
    data.wordsLearned = (data.wordsLearned || 0) + (n || 1);
    save(data);
    addXP(5 * (n || 1));         // 5 XP per word
  }

  function getSavedWords() { return load().savedWords || []; }

  function saveWord(id) {
    const data = load();
    if (!data.savedWords) data.savedWords = [];
    if (!data.savedWords.includes(id)) {
      data.savedWords.push(id);
      save(data);
    }
  }

  function removeSavedWord(id) {
    const data = load();
    data.savedWords = (data.savedWords || []).filter(x => x !== id);
    save(data);
  }

  // ─── Quiz ───────────────────────────────────────────
  function saveQuizScore(pct) {
    const data = load();
    data.quizCount = (data.quizCount || 0) + 1;
    if (pct > (data.quizBest || 0)) data.quizBest = pct;
    if (pct === 100) data.quizPerfect = (data.quizPerfect || 0) + 1;
    save(data);
    addXP(Math.round(pct / 5));  // 0-20 XP per quiz
  }

  // ─── Skills ─────────────────────────────────────────
  function getSkillProgress(skill) {
    return (load().skillProgress || {})[skill] || 0;
  }

  function setSkillProgress(skill, stepNum) {
    const data = load();
    if (!data.skillProgress) data.skillProgress = {};
    const prev = data.skillProgress[skill] || 0;
    data.skillProgress[skill] = stepNum;
    save(data);
    if (stepNum > prev) addXP(10);  // 10 XP per new step
  }

  // ─── Grammar ────────────────────────────────────────
  function getGrammarDone() { return load().grammarDone || []; }

  function markGrammarDone(id) {
    const data = load();
    if (!data.grammarDone) data.grammarDone = [];
    if (!data.grammarDone.includes(id)) {
      data.grammarDone.push(id);
      save(data);
      addXP(15);                 // 15 XP per grammar card
    }
  }

  // ─── Roadmap ────────────────────────────────────────
  function getRoadmapWeek()  { return load().roadmapWeek || 1; }
  function getWeeksDone()    { return load().weeksDone   || []; }

  function setRoadmapWeek(w) {
    const data = load();
    data.roadmapWeek = w;
    save(data);
  }

  function completeWeek(w) {
    const data = load();
    if (!data.weeksDone) data.weeksDone = [];
    if (!data.weeksDone.includes(w)) {
      data.weeksDone.push(w);
      save(data);
      addXP(50);                 // 50 XP per week completed
    }
  }

  // ─── Study time tracking ───────────────────────────
  function startSession() {
    const data = load();
    data.sessStart = Date.now();
    save(data);
  }

  function endSession() {
    const data = load();
    if (!data.sessStart) return;
    const mins = Math.round((Date.now() - data.sessStart) / 60000);
    if (mins < 1) { data.sessStart = null; save(data); return; }

    if (!data.studyLog) data.studyLog = [];
    const t = today();
    const entry = data.studyLog.find(e => e.date === t);
    if (entry) { entry.mins += mins; } else { data.studyLog.push({ date: t, mins }); }

    // Keep only last 90 days
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 90);
    const cutStr = cutoff.toISOString().slice(0, 10);
    data.studyLog = data.studyLog.filter(e => e.date >= cutStr);

    data.sessStart = null;
    save(data);

    if (mins >= 5) addXP(mins);  // 1 XP per minute (min 5)
  }

  function getTotalMins() {
    return (load().studyLog || []).reduce((s, e) => s + (e.mins || 0), 0);
  }

  function getTodayMins() {
    const t = today();
    const entry = (load().studyLog || []).find(e => e.date === t);
    return entry ? entry.mins : 0;
  }

  // ─── Achievements ──────────────────────────────────
  function getUnlockedAch()  { return load().unlockedAch || []; }

  function checkAchievements() {
    if (typeof ACHIEVEMENTS === 'undefined') return [];
    const data   = load();
    const newly  = [];

    // Build evaluation context
    const ctx = {
      streak:           data.streak         || 0,
      best_streak:      data.bestStreak     || 0,
      words_learned:    data.wordsLearned   || 0,
      quiz_count:       data.quizCount      || 0,
      quiz_best:        data.quizBest       || 0,
      quiz_perfect:     data.quizPerfect    || 0,
      grammar_done:     (data.grammarDone   || []).length,
      weeks_done:       (data.weeksDone     || []).length,
      roadmap_week:     data.roadmapWeek    || 1,
      xp:               data.xp             || 0,
      saved_words:      (data.savedWords    || []).length,
      skills_done:      Object.values(data.skillProgress || {}).filter(v => v >= 4).length,
      total_mins:       (data.studyLog || []).reduce((s, e) => s + (e.mins || 0), 0),
      hour:             nowHour(),
      level:            0
    };

    // Compute level
    if (typeof XP_LEVELS !== 'undefined') {
      for (let i = XP_LEVELS.length - 1; i >= 0; i--) {
        if (ctx.xp >= XP_LEVELS[i].xp) { ctx.level = XP_LEVELS[i].level; break; }
      }
    }

    if (!data.unlockedAch) data.unlockedAch = [];

    for (const ach of ACHIEVEMENTS) {
      if (data.unlockedAch.includes(ach.id)) continue;
      try {
        // Safely evaluate condition string against ctx
        const pass = evalCondition(ach.condition, ctx);
        if (pass) {
          data.unlockedAch.push(ach.id);
          newly.push(ach);
          data.xp = (data.xp || 0) + (ach.xp || 0);
        }
      } catch {}
    }

    if (newly.length > 0) save(data);
    return newly;   // array of newly unlocked achievement objects
  }

  // Safe condition evaluator (no eval())
  function evalCondition(cond, ctx) {
    // Supported patterns:
    //   "key >= N"   "key > N"   "key == N"   "key <= N"   "key < N"
    //   "keyA >= N && keyB >= M"  (AND chains)
    if (!cond) return false;

    const parts = cond.split('&&').map(s => s.trim());
    return parts.every(part => {
      const m = part.match(/^(\w+)\s*(>=|<=|==|!=|>|<)\s*(\d+)$/);
      if (!m) return false;
      const val = ctx[m[1]];
      if (val === undefined) return false;
      const num = Number(m[3]);
      switch (m[2]) {
        case '>=': return val >= num;
        case '<=': return val <= num;
        case '==': return val == num;
        case '!=': return val != num;
        case '>':  return val >  num;
        case '<':  return val <  num;
        default:   return false;
      }
    });
  }

  // ─── Full reset ─────────────────────────────────────
  function reset() {
    localStorage.removeItem(STORE_KEY);
    localStorage.removeItem('eed_v3');
  }

  // ─── Init: migrate on first load ────────────────────
  migrateV3();

  // ─── Public API ─────────────────────────────────────
  return {
    checkStreak,
    getStats,
    // Words
    addWordsLearned,
    getSavedWords,
    saveWord,
    removeSavedWord,
    // Quiz
    saveQuizScore,
    // Skills
    getSkillProgress,
    setSkillProgress,
    // Grammar
    getGrammarDone,
    markGrammarDone,
    // XP
    addXP,
    getXP,
    getLevel,
    // Achievements
    getUnlockedAch,
    checkAchievements,
    // Roadmap
    getRoadmapWeek,
    getWeeksDone,
    setRoadmapWeek,
    completeWeek,
    // Study time
    startSession,
    endSession,
    getTotalMins,
    getTodayMins,
    // Reset
    reset
  };
})();
