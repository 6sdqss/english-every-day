/* ===================================================
   English Every Day — app.js v3.0
   Business English for busy Vietnamese professionals
   =================================================== */

'use strict';

// ─── State ───────────────────────────────────────────
let currentSkill = 'email';
let currentStep  = 0;

let currentWordSet  = 'workplace-core';
let currentWordIdx  = 0;
let cardFlipped     = false;

let quizIdx         = 0;
let quizCorrect     = 0;
let quizAnswered    = false;
let shuffledQuizzes = [];

// ─── Navigation ──────────────────────────────────────
function navigate(page, param) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

  const target = document.getElementById('page-' + page);
  if (target) target.classList.add('active');

  const navBtn = document.querySelector(`.nav-btn[data-page="${page}"]`);
  if (navBtn) navBtn.classList.add('active');

  if (page === 'home')     renderHome();
  if (page === 'lesson')   { currentSkill = param || 'email'; currentStep = 0; renderLesson(); }
  if (page === 'vocab')    renderVocab();
  if (page === 'quiz')     initQuiz();
  if (page === 'phrases')  renderPhrases('');
  if (page === 'profile')  renderProfile();
}

// ─── HOME ─────────────────────────────────────────────
function renderHome() {
  // Greeting
  const h = new Date().getHours();
  const greeting = h < 12 ? 'Good morning! 👋' : h < 18 ? 'Good afternoon! ☀️' : 'Good evening! 🌙';
  const sub = h < 12 ? 'Bắt đầu ngày với 15 phút tiếng Anh nhé!' :
              h < 18 ? 'Hôm nay học được rồi chứ?' : 'Ôn bài buổi tối — 15 phút thôi!';
  document.getElementById('greetingText').textContent = greeting;
  document.getElementById('greetingSub').textContent  = sub;

  // Streak
  const st = Store.getStats();
  document.getElementById('streakNum').textContent    = st.streak;
  document.getElementById('homeTotalWords').textContent = st.wordsLearned;
  document.getElementById('homeSavedWords').textContent = (Store.getSavedWords() || []).length;
  document.getElementById('homeQuizScore').textContent  = st.quizBest > 0 ? st.quizBest + '%' : '—';

  // Skill progress bars
  ['email','meeting','presentation','smalltalk'].forEach(skill => {
    const steps = Object.keys(LESSONS[skill].steps).length;
    const done  = Store.getSkillProgress(skill);
    const pct   = Math.round((done / steps) * 100);
    const el    = document.getElementById('prog-' + skill);
    if (el) el.style.width = pct + '%';
  });

  // Daily tip (rotate by day of year)
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(),0,0)) / 86400000);
  const tip = DAILY_TIPS[dayOfYear % DAILY_TIPS.length];
  document.getElementById('tipBody').textContent = tip;

  // Phrase of the day
  const podIdx  = dayOfYear % PHRASES.length;
  const pod     = PHRASES[podIdx];
  document.getElementById('podEn').textContent  = pod.phrase;
  document.getElementById('podVn').textContent  = pod.vn;
  document.getElementById('podCtx').textContent = pod.context;
  document.getElementById('podTip').textContent = pod.tip ? '💡 ' + pod.tip : '';
}

// ─── LESSON ───────────────────────────────────────────
function renderLesson() {
  const lesson = LESSONS[currentSkill];
  const stepKeys = Object.keys(lesson.steps);
  const total    = stepKeys.length;
  const stepKey  = stepKeys[currentStep];
  const step     = lesson.steps[stepKey];

  // Header
  document.getElementById('lessonSkillName').textContent  = lesson.name;
  document.getElementById('lessonSkillName').style.color  = lesson.color;
  document.getElementById('lessonStepTitle').textContent  = step.title;

  // Progress bar
  const pct = ((currentStep + 1) / total) * 100;
  document.getElementById('lessonProgressFill').style.width = pct + '%';

  // Step dots
  const dotsEl = document.getElementById('stepDots');
  dotsEl.innerHTML = stepKeys.map((_, i) =>
    `<span class="step-dot ${i === currentStep ? 'active' : i < currentStep ? 'done' : ''}"></span>`
  ).join('');

  // Body content
  const bodyEl = document.getElementById('lessonBody');
  bodyEl.innerHTML = `
    <div class="lesson-duration">⏱ ${step.duration} · ${lesson.name}</div>
    ${step.content}
  `;

  // Buttons
  document.getElementById('prevStepBtn').style.display = currentStep === 0 ? 'none' : '';
  const nextBtn = document.getElementById('nextStepBtn');
  if (currentStep === total - 1) {
    nextBtn.innerHTML = '✅ Hoàn thành';
    nextBtn.onclick = finishLesson;
  } else {
    nextBtn.innerHTML = 'Tiếp theo <span>→</span>';
    nextBtn.onclick = nextStep;
  }

  // Save progress (track highest step reached)
  const prev = Store.getSkillProgress(currentSkill);
  if (currentStep + 1 > prev) {
    Store.setSkillProgress(currentSkill, currentStep + 1);
  }
}

function nextStep() {
  const total = Object.keys(LESSONS[currentSkill].steps).length;
  if (currentStep < total - 1) {
    currentStep++;
    renderLesson();
    document.getElementById('lessonBody').scrollTop = 0;
    window.scrollTo(0, 0);
  }
}

function prevStep() {
  if (currentStep > 0) {
    currentStep--;
    renderLesson();
    window.scrollTo(0, 0);
  }
}

function finishLesson() {
  // Record words learned (approximate)
  Store.addWordsLearned(5);
  // Update streak
  Store.checkStreak();
  // Navigate back
  navigate('home');
  setTimeout(() => showToast('🎉 Bài học hoàn thành! +5 từ mới'), 300);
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
  currentWordSet = key;
  currentWordIdx = 0;
  cardFlipped    = false;
  renderVocabTabs();
  loadWordSet(key);
}

function loadWordSet(key) {
  const words = WORDS.filter(w => w.set === key);
  if (!words.length) return;

  const word = words[currentWordIdx % words.length];
  updateWordCard(word);
  document.getElementById('wordCounter').textContent =
    `${(currentWordIdx % words.length) + 1} / ${words.length}`;

  updateSaveBtn(word.id);
}

function updateWordCard(word) {
  cardFlipped = false;
  const card = document.getElementById('wordCard');
  card.classList.remove('flipped');

  document.getElementById('cardWord').textContent    = word.word;
  document.getElementById('cardPhonetic').textContent = word.phonetic || '';
  document.getElementById('cardContext').textContent  = word.context || '';
  document.getElementById('cardVn').textContent       = word.vn;
  document.getElementById('cardEx').textContent       = '📌 ' + word.example;
  document.getElementById('cardLevel').textContent    = word.level || 'B1';
}

function flipCard() {
  cardFlipped = !cardFlipped;
  document.getElementById('wordCard').classList.toggle('flipped', cardFlipped);
  if (cardFlipped) {
    // Count word as learned when flipped
    Store.addWordsLearned(1);
  }
}

function nextWord() {
  const words = WORDS.filter(w => w.set === currentWordSet);
  currentWordIdx = (currentWordIdx + 1) % words.length;
  updateWordCard(words[currentWordIdx]);
  document.getElementById('wordCounter').textContent =
    `${currentWordIdx + 1} / ${words.length}`;
  updateSaveBtn(words[currentWordIdx].id);
}

function prevWord() {
  const words = WORDS.filter(w => w.set === currentWordSet);
  currentWordIdx = (currentWordIdx - 1 + words.length) % words.length;
  updateWordCard(words[currentWordIdx]);
  document.getElementById('wordCounter').textContent =
    `${currentWordIdx + 1} / ${words.length}`;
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
  const saved  = Store.getSavedWords();
  const isSaved = saved.includes(wordId);
  document.getElementById('saveWordIcon').textContent = isSaved ? '❤️' : '🤍';
  document.getElementById('saveWordText').textContent = isSaved ? 'Đã lưu' : 'Lưu từ này';
}

function renderSavedWords() {
  const saved   = Store.getSavedWords();
  const section = document.getElementById('savedSection');
  const pills   = document.getElementById('savedWordsPills');
  const count   = document.getElementById('savedCount');

  if (saved.length === 0) {
    section.style.display = 'none';
    return;
  }

  section.style.display = '';
  count.textContent = saved.length;

  pills.innerHTML = saved.map(id => {
    const w = WORDS.find(x => x.id === id);
    return w ? `<span class="saved-pill" title="${w.vn}">${w.word}</span>` : '';
  }).join('');
}

// ─── QUIZ ─────────────────────────────────────────────
function initQuiz() {
  quizIdx     = 0;
  quizCorrect = 0;
  // Shuffle quizzes
  shuffledQuizzes = [...QUIZZES].sort(() => Math.random() - 0.5);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const total = shuffledQuizzes.length;

  document.getElementById('quizCounter').textContent = `Câu ${quizIdx + 1}/${total}`;
  document.getElementById('quizScoreNum').textContent = quizCorrect;
  document.getElementById('quizProgressFill').style.width = ((quizIdx / total) * 100) + '%';

  if (quizIdx >= total) {
    renderQuizResult();
    return;
  }

  const q   = shuffledQuizzes[quizIdx];
  quizAnswered = false;

  const bodyEl = document.getElementById('quizBody');
  bodyEl.innerHTML = `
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
  const opts = document.querySelectorAll('.quiz-option');

  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === idx && i !== q.correct) btn.classList.add('wrong');
  });

  if (idx === q.correct) {
    quizCorrect++;
    document.getElementById('quizScoreNum').textContent = quizCorrect;
  }

  // Show explanation + next button
  const bodyEl = document.getElementById('quizBody');
  bodyEl.insertAdjacentHTML('beforeend', `
    <div class="quiz-explain ${idx === q.correct ? 'correct' : 'wrong'}">
      ${idx === q.correct ? '✅' : '❌'} ${q.explanation}
    </div>
    <button class="btn-primary quiz-next-btn" onclick="nextQuiz()">
      ${quizIdx + 1 < shuffledQuizzes.length ? 'Câu tiếp theo →' : 'Xem kết quả →'}
    </button>
  `);
}

function nextQuiz() {
  quizIdx++;
  renderQuizQuestion();
}

function renderQuizResult() {
  const total = shuffledQuizzes.length;
  const pct   = Math.round((quizCorrect / total) * 100);

  // Save best score
  Store.saveQuizScore(pct);
  Store.checkStreak();

  const grade = pct >= 80 ? '🌟 Xuất sắc!' : pct >= 60 ? '👍 Khá tốt!' : '💪 Cần luyện thêm!';

  document.getElementById('quizBody').innerHTML = `
    <div class="quiz-result">
      <div class="quiz-result-score">${pct}%</div>
      <div class="quiz-result-grade">${grade}</div>
      <div class="quiz-result-detail">${quizCorrect} / ${total} câu đúng</div>
      <button class="btn-primary" onclick="initQuiz()" style="margin-top:16px">
        🔄 Làm lại
      </button>
      <button class="btn-secondary" onclick="navigate('home')" style="margin-top:8px;display:block;width:100%;text-align:center">
        🏠 Về trang chủ
      </button>
    </div>
  `;

  document.getElementById('quizProgressFill').style.width = '100%';
}

// ─── PHRASES ──────────────────────────────────────────
function renderPhrases(query) {
  const list = document.getElementById('phraseList');
  const q    = (query || '').toLowerCase().trim();

  const filtered = q
    ? PHRASES.filter(p =>
        p.phrase.toLowerCase().includes(q) ||
        p.vn.toLowerCase().includes(q) ||
        p.context.toLowerCase().includes(q)
      )
    : PHRASES;

  if (filtered.length === 0) {
    list.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-3)">Không tìm thấy cụm từ nào.</div>';
    return;
  }

  // Group by context
  const groups = {};
  filtered.forEach(p => {
    if (!groups[p.context]) groups[p.context] = [];
    groups[p.context].push(p);
  });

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

function filterPhrases(val) {
  renderPhrases(val);
}

// ─── PROFILE ──────────────────────────────────────────
function renderProfile() {
  const st = Store.getStats();
  document.getElementById('profileStreak').textContent   = st.streak;
  document.getElementById('profileWords').textContent    = st.wordsLearned;
  document.getElementById('profileSaved').textContent    = (Store.getSavedWords() || []).length;
  document.getElementById('profileQuizBest').textContent = st.quizBest > 0 ? st.quizBest + '%' : '—';

  // Theme toggle state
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
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// ─── PWA Install ─────────────────────────────────────
let deferredPrompt = null;

window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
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

// Don't show install banner if user dismissed before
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

// ─── INIT ─────────────────────────────────────────────
(function init() {
  // Restore theme
  const savedTheme = localStorage.getItem('eed-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  // Update streak on load
  Store.checkStreak();

  // Render home page
  renderHome();
})();
