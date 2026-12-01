/* ===================================================
   English Every Day — app.js v4.0
   12-week roadmap · Grammar · Rewards · XP
   =================================================== */

'use strict';

// ─── State ───────────────────────────────────────────
let currentSkill    = 'email';
let currentStep     = 0;
let currentWordSet  = Object.keys(WORD_SETS)[0];
let currentWordIdx  = 0;
let cardFlipped     = false;
let quizIdx         = 0;
let quizCorrect     = 0;
let quizAnswered    = false;
let shuffledQuizzes = [];
let currentGrammarFilter = 'all';
let currentGrammarId = null;

// ─── Navigation ──────────────────────────────────────
function navigate(page, param) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  const navBtn = document.querySelector(`.nav-btn[data-page="${page}"]`);
  if (navBtn) navBtn.classList.add('active');

  // Show/hide XP bar on content pages
  const xpBar = document.getElementById('xpTopbar');
  xpBar.style.display = ['lesson','grammar-detail'].includes(page) ? 'none' : '';

  switch(page) {
    case 'home':           renderHome(); break;
    case 'lesson':         currentSkill = param || 'email'; currentStep = 0; renderLesson(); break;
    case 'vocab':          renderVocab(); break;
    case 'quiz':           initQuiz(); break;
    case 'phrases':        renderPhrases(''); break;
    case 'grammar':        renderGrammar(); break;
    case 'grammar-detail': currentGrammarId = param; renderGrammarDetail(); break;
    case 'roadmap':        renderRoadmap(); break;
    case 'rewards':        renderRewards(); break;
    case 'profile':        renderProfile(); break;
  }

  updateXPBar();
  window.scrollTo(0, 0);
}

// ─── XP BAR (global) ─────────────────────────────────
function updateXPBar() {
  const lv = Store.getLevel();
  document.getElementById('xpLevelBadge').textContent = 'Lv.' + lv.level;
  document.getElementById('xpLabel').textContent = lv.xp + ' / ' + lv.nextXP + ' XP';
  document.getElementById('xpTopbarFill').style.width = lv.pct + '%';
}

// ─── ACHIEVEMENT TOAST ───────────────────────────────
function checkAndShowAchievements() {
  const newly = Store.checkAchievements();
  if (!newly.length) return;
  updateXPBar();
  // Show first unlocked
  const ach = newly[0];
  const toast = document.getElementById('achToast');
  document.getElementById('achToastIcon').textContent  = ach.icon;
  document.getElementById('achToastTitle').textContent  = ach.name;
  document.getElementById('achToastDesc').textContent   = ach.desc + ' (+' + ach.xp + ' XP)';
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
}

// ─── HOME ─────────────────────────────────────────────
function renderHome() {
  const h = new Date().getHours();
  const greeting = h < 12 ? 'Good morning! 👋' : h < 18 ? 'Good afternoon! ☀️' : 'Good evening! 🌙';
  const sub = h < 12 ? 'Bắt đầu ngày với 15 phút tiếng Anh nhé!' :
              h < 18 ? 'Hôm nay học được rồi chứ?' : 'Ôn bài buổi tối — 15 phút thôi!';
  document.getElementById('greetingText').textContent = greeting;
  document.getElementById('greetingSub').textContent  = sub;

  const st = Store.getStats();
  document.getElementById('streakNum').textContent     = st.streak;
  document.getElementById('homeTotalWords').textContent = st.wordsLearned;
  document.getElementById('homeSavedWords').textContent = (Store.getSavedWords() || []).length;
  document.getElementById('homeQuizScore').textContent  = st.quizBest > 0 ? st.quizBest + '%' : '—';

  // Skill progress
  ['email','meeting','presentation','smalltalk'].forEach(skill => {
    const steps = LESSONS[skill].steps.length;
    const done  = Store.getSkillProgress(skill);
    const pct   = Math.round((done / steps) * 100);
    const el    = document.getElementById('prog-' + skill);
    if (el) el.style.width = pct + '%';
  });

  // Daily tip
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 86400000);
  const tip = DAILY_TIPS[dayOfYear % DAILY_TIPS.length];
  document.getElementById('tipBody').textContent = tip;

  // Phrase of the day
  const podIdx = dayOfYear % PHRASES.length;
  const pod    = PHRASES[podIdx];
  document.getElementById('podEn').textContent  = pod.phrase;
  document.getElementById('podVn').textContent  = pod.vn;
  document.getElementById('podCtx').textContent = pod.context;
  document.getElementById('podTip').textContent = pod.tip ? '💡 ' + pod.tip : '';

  // Roadmap preview
  const rw = Store.getRoadmapWeek();
  const wd = Store.getWeeksDone();
  if (typeof ROADMAP !== 'undefined' && ROADMAP[rw - 1]) {
    const week = ROADMAP[rw - 1];
    document.getElementById('rpWeek').textContent  = 'Tuần ' + rw;
    document.getElementById('rpTitle').textContent  = week.title;
    document.getElementById('rpFill').style.width   = Math.round((wd.length / 12) * 100) + '%';
  }

  checkAndShowAchievements();
}

// ─── LESSON ───────────────────────────────────────────
function renderLesson() {
  const lesson   = LESSONS[currentSkill];
  const steps    = lesson.steps;
  const total    = steps.length;
  const step     = steps[currentStep];

  document.getElementById('lessonSkillName').textContent = lesson.name;
  document.getElementById('lessonSkillName').style.color = lesson.color;
  document.getElementById('lessonStepTitle').textContent = step.title;

  document.getElementById('lessonProgressFill').style.width = ((currentStep + 1) / total) * 100 + '%';

  document.getElementById('stepDots').innerHTML = steps.map((_, i) =>
    `<span class="step-dot ${i === currentStep ? 'active' : i < currentStep ? 'done' : ''}"></span>`
  ).join('');

  document.getElementById('lessonBody').innerHTML = `
    <div class="lesson-duration">⏱ ${step.duration} · ${lesson.name}</div>
    ${step.content}
  `;

  document.getElementById('prevStepBtn').style.display = currentStep === 0 ? 'none' : '';
  const nextBtn = document.getElementById('nextStepBtn');
  if (currentStep === total - 1) {
    nextBtn.innerHTML = '✅ Hoàn thành';
    nextBtn.onclick = finishLesson;
  } else {
    nextBtn.innerHTML = 'Tiếp theo <span>→</span>';
    nextBtn.onclick = nextStep;
  }

  const prev = Store.getSkillProgress(currentSkill);
  if (currentStep + 1 > prev) Store.setSkillProgress(currentSkill, currentStep + 1);
}

function nextStep() {
  const total = LESSONS[currentSkill].steps.length;
  if (currentStep < total - 1) { currentStep++; renderLesson(); window.scrollTo(0, 0); }
}

function prevStep() {
  if (currentStep > 0) { currentStep--; renderLesson(); window.scrollTo(0, 0); }
}

function finishLesson() {
  Store.addWordsLearned(5);
  Store.addXP(25);
  navigate('home');
  setTimeout(() => {
    showToast('🎉 Bài học hoàn thành! +25 XP');
    checkAndShowAchievements();
  }, 300);
}

// ─── VOCAB ────────────────────────────────────────────
function renderVocab() {
  renderVocabTabs();
  loadWordSet(currentWordSet);
  renderSavedWords();
}

function renderVocabTabs() {
  const container = document.getElementById('vocabTabs');
  const sets = Object.keys(WORD_SETS);
  container.innerHTML = sets.map(key =>
    `<button class="vocab-tab ${key === currentWordSet ? 'active' : ''}"
      onclick="switchWordSet('${key}')">${WORD_SETS[key].name}</button>`
  ).join('');
}

function switchWordSet(key) {
  currentWordSet = key; currentWordIdx = 0; cardFlipped = false;
  renderVocabTabs(); loadWordSet(key);
}

function loadWordSet(key) {
  const words = WORDS.filter(w => w.set === key);
  if (!words.length) return;
  updateWordCard(words[currentWordIdx % words.length]);
  document.getElementById('wordCounter').textContent =
    `${(currentWordIdx % words.length) + 1} / ${words.length}`;
  updateSaveBtn(words[currentWordIdx % words.length].id);
}

function updateWordCard(word) {
  cardFlipped = false;
  document.getElementById('wordCard').classList.remove('flipped');
  document.getElementById('cardWord').textContent    = word.word;
  document.getElementById('cardPhonetic').textContent = word.phonetic || '';
  document.getElementById('cardContext').textContent  = word.context || '';
  document.getElementById('cardVn').textContent       = word.vn;
  document.getElementById('cardEx').textContent       = '📌 ' + word.example;
  document.getElementById('cardLevel').textContent    = word.level || 'A1';
}

function flipCard() {
  cardFlipped = !cardFlipped;
  document.getElementById('wordCard').classList.toggle('flipped', cardFlipped);
  if (cardFlipped) Store.addWordsLearned(1);
}

function nextWord() {
  const words = WORDS.filter(w => w.set === currentWordSet);
  currentWordIdx = (currentWordIdx + 1) % words.length;
  updateWordCard(words[currentWordIdx]);
  document.getElementById('wordCounter').textContent = `${currentWordIdx + 1} / ${words.length}`;
  updateSaveBtn(words[currentWordIdx].id);
}

function prevWord() {
  const words = WORDS.filter(w => w.set === currentWordSet);
  currentWordIdx = (currentWordIdx - 1 + words.length) % words.length;
  updateWordCard(words[currentWordIdx]);
  document.getElementById('wordCounter').textContent = `${currentWordIdx + 1} / ${words.length}`;
  updateSaveBtn(words[currentWordIdx].id);
}

function toggleSaveWord() {
  const words = WORDS.filter(w => w.set === currentWordSet);
  const word  = words[currentWordIdx];
  const saved = Store.getSavedWords();
  if (saved.includes(word.id)) {
    Store.removeSavedWord(word.id);
    showToast('Đã bỏ lưu từ này');
  } else {
    Store.saveWord(word.id);
    showToast('❤️ Đã lưu từ này!');
  }
  updateSaveBtn(word.id);
  renderSavedWords();
}

function updateSaveBtn(wordId) {
  const isSaved = Store.getSavedWords().includes(wordId);
  document.getElementById('saveWordIcon').textContent = isSaved ? '❤️' : '🤍';
  document.getElementById('saveWordText').textContent = isSaved ? 'Đã lưu' : 'Lưu từ này';
}

function renderSavedWords() {
  const saved   = Store.getSavedWords();
  const section = document.getElementById('savedSection');
  if (saved.length === 0) { section.style.display = 'none'; return; }
  section.style.display = '';
  document.getElementById('savedCount').textContent = saved.length;
  document.getElementById('savedWordsPills').innerHTML = saved.map(id => {
    const w = WORDS.find(x => x.id === id);
    return w ? `<span class="saved-pill" title="${w.vn}">${w.word}</span>` : '';
  }).join('');
}

// ─── QUIZ ─────────────────────────────────────────────
function initQuiz() {
  quizIdx = 0; quizCorrect = 0;
  shuffledQuizzes = [...QUIZZES].sort(() => Math.random() - 0.5);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const total = shuffledQuizzes.length;
  document.getElementById('quizCounter').textContent = `Câu ${quizIdx + 1}/${total}`;
  document.getElementById('quizScoreNum').textContent = quizCorrect;
  document.getElementById('quizProgressFill').style.width = ((quizIdx / total) * 100) + '%';

  if (quizIdx >= total) { renderQuizResult(); return; }

  const q = shuffledQuizzes[quizIdx];
  quizAnswered = false;
  document.getElementById('quizBody').innerHTML = `
    <div class="quiz-scenario">
      <div class="quiz-scenario-label">🏢 ${q.scenario}</div>
      <div class="quiz-q">${q.question}</div>
    </div>
    <div class="quiz-options" id="quizOptions">
      ${q.options.map((opt, i) =>
        `<button class="quiz-option" onclick="answerQuiz(${i})" data-idx="${i}">${opt}</button>`
      ).join('')}
    </div>
  `;
}

function answerQuiz(idx) {
  if (quizAnswered) return;
  quizAnswered = true;
  const q = shuffledQuizzes[quizIdx];
  document.querySelectorAll('.quiz-option').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === idx && i !== q.correct) btn.classList.add('wrong');
  });
  if (idx === q.correct) {
    quizCorrect++;
    document.getElementById('quizScoreNum').textContent = quizCorrect;
  }
  document.getElementById('quizBody').insertAdjacentHTML('beforeend', `
    <div class="quiz-explain ${idx === q.correct ? 'correct' : 'wrong'}">
      ${idx === q.correct ? '✅' : '❌'} ${q.explanation}
    </div>
    <button class="btn-primary quiz-next-btn" onclick="nextQuiz()">
      ${quizIdx + 1 < shuffledQuizzes.length ? 'Câu tiếp theo →' : 'Xem kết quả →'}
    </button>
  `);
}

function nextQuiz() { quizIdx++; renderQuizQuestion(); }

function renderQuizResult() {
  const total = shuffledQuizzes.length;
  const pct = Math.round((quizCorrect / total) * 100);
  Store.saveQuizScore(pct);
  const grade = pct >= 80 ? '🌟 Xuất sắc!' : pct >= 60 ? '👍 Khá tốt!' : '💪 Cần luyện thêm!';
  document.getElementById('quizBody').innerHTML = `
    <div class="quiz-result">
      <div class="quiz-result-score">${pct}%</div>
      <div class="quiz-result-grade">${grade}</div>
      <div class="quiz-result-detail">${quizCorrect} / ${total} câu đúng</div>
      <button class="btn-primary" onclick="initQuiz()" style="margin-top:16px">🔄 Làm lại</button>
      <button class="btn-secondary" onclick="navigate('home')" style="margin-top:8px;display:block;width:100%;text-align:center">🏠 Về trang chủ</button>
    </div>
  `;
  document.getElementById('quizProgressFill').style.width = '100%';
  checkAndShowAchievements();
}

// ─── GRAMMAR ──────────────────────────────────────────
function renderGrammar() {
  const list   = document.getElementById('grammarList');
  const done   = Store.getGrammarDone();
  const keys   = Object.keys(GRAMMAR);
  const filter = currentGrammarFilter;

  const filtered = filter === 'all'
    ? keys
    : keys.filter(k => GRAMMAR[k].level === filter);

  list.innerHTML = filtered.map(k => {
    const g = GRAMMAR[k];
    const isDone = done.includes(g.id);
    return `
      <div class="grammar-card ${isDone ? 'done' : ''}" onclick="navigate('grammar-detail','${g.id}')">
        <div class="gc-top">
          <span class="gc-level gc-level-${g.level}">${g.level}</span>
          ${isDone ? '<span class="gc-check">✓</span>' : ''}
        </div>
        <div class="gc-title">${g.title}</div>
        <div class="gc-title-en">${g.title_en}</div>
        <div class="gc-summary">${g.summary}</div>
      </div>
    `;
  }).join('');

  // Update filter buttons
  document.querySelectorAll('.gf-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.level === filter);
  });
}

function filterGrammar(level) {
  currentGrammarFilter = level;
  renderGrammar();
}

// ─── GRAMMAR DETAIL ──────────────────────────────────
function renderGrammarDetail() {
  const g = GRAMMAR[currentGrammarId];
  if (!g) { navigate('grammar'); return; }

  const isDone = Store.getGrammarDone().includes(g.id);
  document.getElementById('gdTitle').textContent = g.title;
  document.getElementById('gdLevel').textContent = g.level;

  const doneBtn = document.getElementById('gdDoneBtn');
  if (isDone) {
    doneBtn.textContent = '✓ Đã hoàn thành';
    doneBtn.classList.add('completed');
  } else {
    doneBtn.textContent = '✓ Đã học';
    doneBtn.classList.remove('completed');
  }

  const body = document.getElementById('grammarDetailBody');
  body.innerHTML = `
    <div class="gd-section">
      <h2>${g.title_en}</h2>
      <p class="gd-summary">${g.summary}</p>
    </div>

    ${g.formula ? `
    <div class="gd-section">
      <div class="gd-label">📐 Công thức</div>
      <div class="gd-formula">${g.formula}</div>
    </div>` : ''}

    <div class="gd-section">
      <div class="gd-label">📝 Ví dụ</div>
      ${g.examples.map(ex => `
        <div class="gd-example">
          <div class="gd-en">${ex.en}</div>
          <div class="gd-vi">${ex.vi}</div>
        </div>
      `).join('')}
    </div>

    ${g.tips && g.tips.length ? `
    <div class="gd-section">
      <div class="gd-label">💡 Mẹo nhớ</div>
      <ul class="gd-tips">
        ${g.tips.map(t => `<li>${t}</li>`).join('')}
      </ul>
    </div>` : ''}

    ${g.common_mistakes && g.common_mistakes.length ? `
    <div class="gd-section">
      <div class="gd-label">⚠️ Lỗi thường gặp</div>
      ${g.common_mistakes.map(m => `
        <div class="gd-mistake">
          <div class="gd-wrong">❌ ${m.wrong}</div>
          <div class="gd-correct">✅ ${m.correct}</div>
          ${m.note ? `<div class="gd-note">${m.note}</div>` : ''}
        </div>
      `).join('')}
    </div>` : ''}
  `;
}

function markGrammarComplete() {
  if (!currentGrammarId) return;
  const done = Store.getGrammarDone();
  if (done.includes(currentGrammarId)) return;

  Store.markGrammarDone(currentGrammarId);
  showToast('📖 Đã hoàn thành! +15 XP');
  updateXPBar();

  const doneBtn = document.getElementById('gdDoneBtn');
  doneBtn.textContent = '✓ Đã hoàn thành';
  doneBtn.classList.add('completed');

  checkAndShowAchievements();
}

// ─── ROADMAP ──────────────────────────────────────────
function renderRoadmap() {
  const timeline = document.getElementById('roadmapTimeline');
  const rw = Store.getRoadmapWeek();
  const wd = Store.getWeeksDone();

  timeline.innerHTML = ROADMAP.map((week, i) => {
    const num = i + 1;
    const isCurrent  = num === rw;
    const isComplete = wd.includes(num);
    const isLocked   = num > rw && !isComplete;
    const statusCls  = isComplete ? 'complete' : isCurrent ? 'current' : isLocked ? 'locked' : '';

    return `
      <div class="rm-week ${statusCls}">
        <div class="rm-line">
          <div class="rm-dot">${isComplete ? '✓' : num}</div>
        </div>
        <div class="rm-content">
          <div class="rm-header">
            <span class="rm-week-num">Tuần ${num}</span>
            ${isCurrent ? '<span class="rm-badge-current">Đang học</span>' : ''}
            ${isComplete ? '<span class="rm-badge-done">Hoàn thành</span>' : ''}
          </div>
          <div class="rm-title">${week.title}</div>
          <div class="rm-title-en">${week.title_en}</div>
          <div class="rm-goals">
            ${week.goals.map(g => `<div class="rm-goal">✦ ${g}</div>`).join('')}
          </div>
          <div class="rm-tags">
            ${week.grammar.map(gid => {
              const gc = GRAMMAR[gid];
              return gc ? `<span class="rm-tag rm-tag-grammar" onclick="navigate('grammar-detail','${gid}')">${gc.title}</span>` : '';
            }).join('')}
            ${week.vocab_sets.map(vs => {
              const ws = WORD_SETS[vs];
              return ws ? `<span class="rm-tag rm-tag-vocab" onclick="switchWordSet('${vs}');navigate('vocab')">${ws.name}</span>` : '';
            }).join('')}
          </div>
          ${isCurrent ? `
            <div class="rm-actions">
              <button class="btn-primary btn-sm" onclick="completeCurrentWeek()">✅ Hoàn thành tuần này</button>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function completeCurrentWeek() {
  const rw = Store.getRoadmapWeek();
  Store.completeWeek(rw);
  if (rw < 12) Store.setRoadmapWeek(rw + 1);
  showToast('🎉 Tuần ' + rw + ' hoàn thành! +50 XP');
  updateXPBar();
  renderRoadmap();
  checkAndShowAchievements();
}

// ─── REWARDS ──────────────────────────────────────────
function renderRewards() {
  const unlocked = Store.getUnlockedAch();
  const lv       = Store.getLevel();

  document.getElementById('rewardsSubtitle').textContent = unlocked.length + ' / ' + ACHIEVEMENTS.length + ' đã mở khóa';
  document.getElementById('lcTitle').textContent = lv.title_vi || lv.title;
  document.getElementById('lcXP').textContent    = lv.xp + ' XP';
  document.getElementById('lcLevel').textContent = 'Lv.' + lv.level;
  document.getElementById('xpFillBig').style.width = lv.pct + '%';
  document.getElementById('xpCurrent').textContent = lv.xp + ' XP';
  document.getElementById('xpNext').textContent    = lv.nextXP + ' XP';

  const grid = document.getElementById('achievementsGrid');
  grid.innerHTML = ACHIEVEMENTS.map(ach => {
    const isUnlocked = unlocked.includes(ach.id);
    return `
      <div class="ach-card ${isUnlocked ? 'unlocked' : 'locked'}">
        <div class="ach-icon">${isUnlocked ? ach.icon : '🔒'}</div>
        <div class="ach-info">
          <div class="ach-name">${ach.name}</div>
          <div class="ach-desc">${ach.desc}</div>
          <div class="ach-xp">${isUnlocked ? '✅ +' + ach.xp + ' XP' : ach.xp + ' XP'}</div>
        </div>
      </div>
    `;
  }).join('');
}

// ─── PHRASES ──────────────────────────────────────────
function renderPhrases(query) {
  const list = document.getElementById('phraseList');
  const q    = (query || '').toLowerCase().trim();
  const filtered = q
    ? PHRASES.filter(p => p.phrase.toLowerCase().includes(q) || p.vn.toLowerCase().includes(q) || p.context.toLowerCase().includes(q))
    : PHRASES;

  if (!filtered.length) {
    list.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-3)">Không tìm thấy cụm từ nào.</div>';
    return;
  }

  const groups = {};
  filtered.forEach(p => { if (!groups[p.context]) groups[p.context] = []; groups[p.context].push(p); });

  list.innerHTML = Object.entries(groups).map(([ctx, items]) => `
    <div class="phrase-group-section">
      <div class="phrase-group-title">💼 ${ctx}</div>
      ${items.map(p => `
        <div class="phrase-item">
          <div class="phrase-item-en">${p.phrase}</div>
          <div class="phrase-item-vn">${p.vn}</div>
          ${p.tip ? `<div class="phrase-item-tip">💡 ${p.tip}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `).join('');
}

function filterPhrases(val) { renderPhrases(val); }

// ─── PROFILE ──────────────────────────────────────────
function renderProfile() {
  const st = Store.getStats();
  const lv = Store.getLevel();
  document.getElementById('profileStreak').textContent   = st.streak;
  document.getElementById('profileWords').textContent    = st.wordsLearned;
  document.getElementById('profileQuizBest').textContent = st.quizBest > 0 ? st.quizBest + '%' : '—';
  document.getElementById('profileMins').textContent     = st.totalMins;
  document.getElementById('profileLevel').textContent    = 'Level ' + lv.level + ' · ' + (lv.title_vi || lv.title);
  document.getElementById('profileAvatar').textContent   = lv.level >= 8 ? '👑' : lv.level >= 5 ? '⭐' : '🎓';

  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  document.getElementById('themeToggle').classList.toggle('on', isLight);
}

function toggleTheme() {
  const isLight = document.documentElement.getAttribute('data-theme') === 'light';
  const next = isLight ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('eed-theme', next);
  document.getElementById('themeToggle').classList.toggle('on', !isLight);
}

function confirmReset() {
  if (confirm('Xóa toàn bộ tiến độ học tập? Hành động này không thể hoàn tác.')) {
    Store.reset();
    showToast('✅ Đã reset tiến độ');
    updateXPBar();
    renderProfile();
  }
}

// ─── TOAST ────────────────────────────────────────────
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => { toast.classList.remove('show'); setTimeout(() => toast.remove(), 300); }, 2500);
}

// ─── PWA Install ─────────────────────────────────────
let deferredPrompt = null;
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferredPrompt = e;
  document.getElementById('installBanner').style.display = 'flex';
});

document.getElementById('installBtn').addEventListener('click', () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(() => {
      deferredPrompt = null;
      document.getElementById('installBanner').style.display = 'none';
    });
  }
});

document.getElementById('dismissBanner').addEventListener('click', () => {
  document.getElementById('installBanner').style.display = 'none';
  localStorage.setItem('eed-install-dismissed', '1');
});

if (localStorage.getItem('eed-install-dismissed')) {
  document.getElementById('installBanner').style.display = 'none';
}

// ─── Service Worker ───────────────────────────────────
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// ─── Keyboard shortcuts ───────────────────────────────
document.addEventListener('keydown', e => {
  const activePage = document.querySelector('.page.active')?.id;
  if (activePage === 'page-vocab') {
    if (e.key === 'ArrowRight') nextWord();
    if (e.key === 'ArrowLeft')  prevWord();
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipCard(); }
    if (e.key === 's') toggleSaveWord();
  }
  if (activePage === 'page-lesson') {
    if (e.key === 'ArrowRight') nextStep();
    if (e.key === 'ArrowLeft')  prevStep();
  }
});

// ─── Session tracking (end session on page hide) ─────
document.addEventListener('visibilitychange', () => {
  if (document.hidden) Store.endSession();
  else Store.startSession();
});
window.addEventListener('beforeunload', () => Store.endSession());

// ─── INIT ─────────────────────────────────────────────
(function init() {
  const savedTheme = localStorage.getItem('eed-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  Store.checkStreak();
  Store.startSession();
  updateXPBar();
  renderHome();
})();
