/* ===================================================
   English Every Day — store.js v3.0
   localStorage persistence layer
   =================================================== */

const STORE_KEY = 'eed_v3';

const Store = (() => {
  // ─── Defaults ───────────────────────────────────────
  const DEFAULT = {
    streak: 0,
    lastActive: null,  // ISO date string YYYY-MM-DD
    wordsLearned: 0,
    savedWords: [],     // array of word IDs
    quizBest: 0,
    skillProgress: {
      email: 0,
      meeting: 0,
      presentation: 0,
      smalltalk: 0
    }
  };

  // ─── Core load/save ─────────────────────────────────
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { ...DEFAULT, skillProgress: { ...DEFAULT.skillProgress } };
      const parsed = JSON.parse(raw);
      // Merge with defaults for forward-compatibility
      return {
        ...DEFAULT,
        ...parsed,
        skillProgress: { ...DEFAULT.skillProgress, ...(parsed.skillProgress || {}) },
        savedWords: Array.isArray(parsed.savedWords) ? parsed.savedWords : []
      };
    } catch {
      return { ...DEFAULT, skillProgress: { ...DEFAULT.skillProgress } };
    }
  }

  function save(data) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(data));
    } catch {
      // Storage full or unavailable — silent fail
    }
  }

  // ─── Today's date string ────────────────────────────
  function today() {
    return new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  }

  // ─── Streak logic ───────────────────────────────────
  function checkStreak() {
    const data = load();
    const t    = today();

    if (data.lastActive === t) return; // already counted today

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yd = yesterday.toISOString().slice(0, 10);

    if (data.lastActive === yd) {
      data.streak = (data.streak || 0) + 1;
    } else if (data.lastActive !== t) {
      // Missed a day — reset streak
      data.streak = 1;
    }

    data.lastActive = t;
    save(data);
  }

  // ─── Stats ──────────────────────────────────────────
  function getStats() {
    const data = load();
    return {
      streak:       data.streak       || 0,
      wordsLearned: data.wordsLearned || 0,
      quizBest:     data.quizBest     || 0,
      lastActive:   data.lastActive   || null
    };
  }

  // ─── Words learned ──────────────────────────────────
  function addWordsLearned(n) {
    const data = load();
    data.wordsLearned = (data.wordsLearned || 0) + (n || 1);
    save(data);
  }

  // ─── Saved words ────────────────────────────────────
  function getSavedWords() {
    return load().savedWords || [];
  }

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

  // ─── Quiz score ─────────────────────────────────────
  function saveQuizScore(pct) {
    const data = load();
    if (pct > (data.quizBest || 0)) {
      data.quizBest = pct;
      save(data);
    }
  }

  // ─── Skill progress ─────────────────────────────────
  function getSkillProgress(skill) {
    const data = load();
    return (data.skillProgress || {})[skill] || 0;
  }

  function setSkillProgress(skill, stepNum) {
    const data = load();
    if (!data.skillProgress) data.skillProgress = {};
    data.skillProgress[skill] = stepNum;
    save(data);
  }

  // ─── Full reset ─────────────────────────────────────
  function reset() {
    localStorage.removeItem(STORE_KEY);
  }

  // ─── Public API ─────────────────────────────────────
  return {
    checkStreak,
    getStats,
    addWordsLearned,
    getSavedWords,
    saveWord,
    removeSavedWord,
    saveQuizScore,
    getSkillProgress,
    setSkillProgress,
    reset
  };
})();
