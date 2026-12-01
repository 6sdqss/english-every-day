// ===== APP STATE =====
let currentPage = 'home';
let currentSkill = null;
let currentStep = 0;
let currentWordIndex = 0;
let currentQuizIndex = 0;
let selectedAnswer = null;
let quizScore = 0;
let deferredPrompt = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  updateStreak();
  renderHome();

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.getElementById('install-banner').style.display = 'flex';
  });

  window.addEventListener('appinstalled', () => {
    document.getElementById('install-banner').style.display = 'none';
    showToast('✅ Đã cài đặt thành công!');
  });
});

// ===== THEME =====
function applyTheme() {
  const dark = getVal('darkMode', true);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
}
function toggleTheme() {
  const current = getVal('darkMode', true);
  saveData({ darkMode: !current });
  applyTheme();
}

// ===== NAVIGATION =====
function navigate(page, skill) {
  currentPage = page;
  currentSkill = skill || null;
  currentStep = 0;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page)?.classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.querySelector(`.nav-btn[data-page="${page}"]`)?.classList.add('active');
  window.scrollTo(0, 0);

  if (page === 'home') renderHome();
  else if (page === 'lesson' && skill) renderLesson(skill);
  else if (page === 'vocab') renderVocab();
  else if (page === 'quiz') renderQuiz();
  else if (page === 'phrases') renderPhrases();
  else if (page === 'profile') renderProfile();
}

// ===== HOME PAGE =====
function renderHome() {
  const streak = updateStreak();
  const wordsCount = getVal('wordsCount', 0);
  document.getElementById('streak-count').textContent = streak;
  document.getElementById('words-count').textContent = wordsCount;

  // Today's skill highlight
  const days = ['Chủ nhật','Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7'];
  const skillMap = ['review','vocab','grammar','speaking','speaking','vocab','reading'];
  const dow = new Date().getDay();
  const todaySkill = skillMap[dow];

  const skillNames = {vocab:'Từ vựng',grammar:'Ngữ pháp',speaking:'Nói & Phát âm',reading:'Đọc & Nghe',review:'Ôn tập tổng hợp'};
  const skillIcons = {vocab:'📖',grammar:'📝',speaking:'🎤',reading:'🎧',review:'🔄'};

  document.getElementById('today-skill').innerHTML = `
    <div class="today-label">${days[dow]} · Hôm nay học</div>
    <div class="today-skill-name">${skillIcons[todaySkill]} ${skillNames[todaySkill]}</div>
  `;

  // Build skill cards
  const grid = document.getElementById('skill-grid');
  const skills = [
    {id:'vocab',   icon:'📖', name:'Từ vựng',      desc:'10 từ Workplace English/ngày'},
    {id:'grammar', icon:'📝', name:'Ngữ pháp',      desc:'Present Perfect, conditionals…'},
    {id:'speaking',icon:'🎤', name:'Nói & Phát âm', desc:'Shadowing, roleplay, ghi âm'},
    {id:'reading', icon:'🎧', name:'Đọc & Nghe',    desc:'BBC 6min English + bài đọc'},
  ];
  grid.innerHTML = skills.map(s => `
    <button class="skill-card ${s.id===todaySkill?'featured':''}" onclick="navigate('lesson','${s.id}')">
      <span class="skill-icon">${s.icon}</span>
      <span class="skill-name">${s.name}</span>
      <span class="skill-desc">${s.desc}</span>
      ${s.id===todaySkill?'<span class="skill-badge">Hôm nay</span>':''}
    </button>
  `).join('');

  // Passive tips
  const tips = [
    '💡 Đổi app Maps sang tiếng Anh để học địa danh tự nhiên hơn.',
    '📱 Bật phụ đề tiếng Anh khi xem Netflix — não tự hấp thụ cấu trúc câu.',
    '🎵 Nghe podcast Business English mỗi sáng khi di chuyển.',
    '🗓️ Viết to-do list hằng ngày bằng tiếng Anh — 5 phút, hiệu quả lắm!',
    '📺 Thay một tập phim Việt bằng một tập phim Mỹ mỗi tuần.',
  ];
  document.getElementById('passive-tip').textContent = tips[new Date().getDay() % tips.length];
}

// ===== LESSON PAGE =====
function renderLesson(skill) {
  const lesson = LESSONS[skill];
  if (!lesson) return;

  document.getElementById('lesson-title').textContent = lesson.title;
  document.getElementById('lesson-meta').textContent = `${lesson.level} · ${lesson.time}`;

  renderStep(skill, currentStep);
  renderStepNav(skill);

  // Vocab lesson: inject word list into step 2
  if (skill === 'vocab') {
    setTimeout(() => {
      const el = document.querySelector('.word-list-lesson');
      if (el) {
        el.innerHTML = WORDS.slice(5).map(w => `
          <div class="word-card-mini">
            <div class="wcm-top">
              <span class="wcm-word">${w.word}</span>
              <span class="wcm-phonetic">${w.phonetic}</span>
              <span class="wcm-type">${w.type}</span>
            </div>
            <div class="wcm-meaning">${w.meaning}</div>
            <div class="wcm-example">${w.example}</div>
          </div>
        `).join('');
      }
    }, 50);
  }
}

function renderStep(skill, idx) {
  const steps = LESSONS[skill].steps;
  const step = steps[idx];
  const content = document.getElementById('step-content');
  content.innerHTML = `
    <div class="step-header">
      <div class="step-pill">Bước ${idx+1}/${steps.length} · ${step.dur}</div>
      <h3 class="step-title">${step.title}</h3>
      <p class="step-sub">${step.sub}</p>
    </div>
    <div class="step-body">${step.content}</div>
  `;

  // Trigger word list injection for vocab step 2
  if (skill === 'vocab' && idx === 1) {
    setTimeout(() => {
      const el = document.querySelector('.word-list-lesson');
      if (el) {
        el.innerHTML = WORDS.slice(5).map(w => `
          <div class="word-card-mini">
            <div class="wcm-top">
              <span class="wcm-word">${w.word}</span>
              <span class="wcm-phonetic">${w.phonetic}</span>
              <span class="wcm-type">${w.type}</span>
            </div>
            <div class="wcm-meaning">${w.meaning}</div>
            <div class="wcm-example">${w.example}</div>
          </div>
        `).join('');
      }
    }, 30);
  }
}

function renderStepNav(skill) {
  const steps = LESSONS[skill].steps;
  const nav = document.getElementById('step-nav');
  nav.innerHTML = `
    <button class="btn-secondary" onclick="prevStep('${skill}')" ${currentStep===0?'disabled':''}>← Trước</button>
    <div class="step-dots">
      ${steps.map((_,i) => `<span class="dot ${i===currentStep?'active':i<currentStep?'done':''}" onclick="goStep('${skill}',${i})"></span>`).join('')}
    </div>
    <button class="btn-primary" onclick="nextStep('${skill}')">${currentStep===steps.length-1?'✅ Xong':'Tiếp →'}</button>
  `;
}

function nextStep(skill) {
  const steps = LESSONS[skill].steps;
  if (currentStep < steps.length - 1) {
    currentStep++;
    renderStep(skill, currentStep);
    renderStepNav(skill);
    window.scrollTo(0, 0);
  } else {
    // Done — save progress
    const wc = getVal('wordsCount', 0);
    saveData({ wordsCount: wc + 5 });
    showToast('🎉 Hoàn thành bài học! +5 từ đã học');
    setTimeout(() => navigate('home'), 1200);
  }
}
function prevStep(skill) {
  if (currentStep > 0) {
    currentStep--;
    renderStep(skill, currentStep);
    renderStepNav(skill);
    window.scrollTo(0, 0);
  }
}
function goStep(skill, idx) {
  currentStep = idx;
  renderStep(skill, idx);
  renderStepNav(skill);
  window.scrollTo(0, 0);
}

// ===== VOCAB PAGE =====
function renderVocab() {
  currentWordIndex = getVal('lastWordIdx', 0);
  renderWordCard();
}

function renderWordCard() {
  const w = WORDS[currentWordIndex];
  const saved = getVal('savedWords', []);
  const isSaved = saved.includes(w.word);
  document.getElementById('vocab-counter').textContent = `${currentWordIndex+1} / ${WORDS.length}`;
  document.getElementById('vocab-card').innerHTML = `
    <div class="vc-word">${w.word}</div>
    <div class="vc-phonetic">${w.phonetic}</div>
    <div class="vc-type">${w.type}</div>
    <div class="vc-meaning">${w.meaning}</div>
    <div class="vc-example">${w.example}</div>
    <div class="vc-tags">${w.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
    <button class="btn-save ${isSaved?'saved':''}" onclick="toggleSave('${w.word}')">
      ${isSaved?'★ Đã lưu':'☆ Lưu từ này'}
    </button>
  `;
}

function prevWord() {
  if (currentWordIndex > 0) {
    currentWordIndex--;
    saveData({ lastWordIdx: currentWordIndex });
    renderWordCard();
  }
}
function nextWord() {
  if (currentWordIndex < WORDS.length - 1) {
    currentWordIndex++;
    saveData({ lastWordIdx: currentWordIndex });
    renderWordCard();
  } else {
    showToast('🎉 Hết từ hôm nay! Học lại từ đầu hoặc làm quiz nhé.');
  }
}

function toggleSave(word) {
  let saved = getVal('savedWords', []);
  if (saved.includes(word)) {
    saved = saved.filter(w => w !== word);
    showToast('Đã bỏ lưu từ: ' + word);
  } else {
    saved.push(word);
    showToast('★ Đã lưu: ' + word);
  }
  saveData({ savedWords: saved });
  renderWordCard();
}

// ===== QUIZ PAGE =====
function renderQuiz() {
  currentQuizIndex = 0;
  quizScore = 0;
  selectedAnswer = null;
  renderQuestion();
}

function renderQuestion() {
  const q = QUIZZES[currentQuizIndex];
  document.getElementById('quiz-counter').textContent = `Câu ${currentQuizIndex+1} / ${QUIZZES.length}`;
  document.getElementById('quiz-score-display').textContent = `Điểm: ${quizScore}`;
  document.getElementById('quiz-question').innerHTML = q.q;
  document.getElementById('quiz-options').innerHTML = q.opts.map((opt, i) => `
    <button class="quiz-opt" id="opt-${i}" onclick="selectAnswer(${i})">${opt}</button>
  `).join('');
  document.getElementById('quiz-explain').innerHTML = '';
  document.getElementById('quiz-next').style.display = 'none';
  selectedAnswer = null;
}

function selectAnswer(idx) {
  if (selectedAnswer !== null) return;
  selectedAnswer = idx;
  const q = QUIZZES[currentQuizIndex];
  document.querySelectorAll('.quiz-opt').forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    else if (i === idx && i !== q.correct) btn.classList.add('wrong');
  });
  if (idx === q.correct) quizScore++;
  document.getElementById('quiz-explain').innerHTML = q.explain;
  document.getElementById('quiz-score-display').textContent = `Điểm: ${quizScore}`;
  document.getElementById('quiz-next').style.display = 'block';
}

function quizNext() {
  if (currentQuizIndex < QUIZZES.length - 1) {
    currentQuizIndex++;
    renderQuestion();
  } else {
    document.getElementById('quiz-question').innerHTML = `🏆 Hoàn thành! Bạn đạt <strong>${quizScore}/${QUIZZES.length}</strong> điểm.`;
    document.getElementById('quiz-options').innerHTML = `
      <div class="quiz-result ${quizScore===QUIZZES.length?'perfect':quizScore>=QUIZZES.length/2?'good':'retry'}">
        ${quizScore===QUIZZES.length?'🎉 Xuất sắc! Làm chủ toàn bộ!':quizScore>=QUIZZES.length/2?'👍 Khá tốt! Ôn thêm nhé.':'💪 Cần luyện thêm — thử lại!'}
      </div>
      <button class="btn-primary" onclick="renderQuiz()">🔄 Làm lại</button>
    `;
    document.getElementById('quiz-explain').innerHTML = '';
    document.getElementById('quiz-next').style.display = 'none';
  }
}

// ===== PHRASES PAGE =====
function renderPhrases() {
  const filters = ['all','email','daily','formal','meeting'];
  let active = 'all';

  function draw() {
    const list = active === 'all' ? PHRASES : PHRASES.filter(p => p.ctx === active);
    document.getElementById('phrase-list').innerHTML = list.map(p => `
      <div class="phrase-card" onclick="this.classList.toggle('flipped')">
        <div class="phrase-front">
          <span class="phrase-ctx-label ${p.ctx}">${p.ctxLabel}</span>
          <div class="phrase-en">${p.en}</div>
          <div class="phrase-hint">Nhấn để xem tiếng Việt ↓</div>
        </div>
        <div class="phrase-back">
          <div class="phrase-vi">${p.vi}</div>
          <div class="phrase-en-small">${p.en}</div>
        </div>
      </div>
    `).join('');
  }

  document.getElementById('phrase-filters').innerHTML = [
    {id:'all',label:'Tất cả'},
    {id:'email',label:'Email'},
    {id:'daily',label:'Nói'},
    {id:'formal',label:'Formal'},
    {id:'meeting',label:'Meeting'},
  ].map(f => `<button class="filter-btn ${f.id===active?'active':''}" onclick="setPhraseFilter('${f.id}')">${f.label}</button>`).join('');

  window.setPhraseFilter = (f) => {
    active = f;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.textContent===({all:'Tất cả',email:'Email',daily:'Nói',formal:'Formal',meeting:'Meeting'}[f])));
    draw();
  };
  draw();
}

// ===== PROFILE PAGE =====
function renderProfile() {
  const streak = getVal('streak', 0);
  const wordsCount = getVal('wordsCount', 0);
  const saved = getVal('savedWords', []);
  document.getElementById('profile-streak').textContent = streak;
  document.getElementById('profile-words').textContent = wordsCount;
  document.getElementById('profile-saved').textContent = saved.length;

  document.getElementById('saved-words-list').innerHTML = saved.length
    ? saved.map(w => {
        const wd = WORDS.find(x => x.word===w);
        return wd ? `<div class="saved-word-item"><strong>${wd.word}</strong> <span>${wd.meaning}</span></div>` : '';
      }).join('')
    : '<p class="muted">Chưa lưu từ nào. Học từ vựng và nhấn ☆ để lưu.</p>';
}

// ===== PWA INSTALL =====
function installApp() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(r => {
      if (r.outcome === 'accepted') showToast('✅ Đang cài đặt…');
      deferredPrompt = null;
    });
  } else {
    showToast('📲 iOS: nhấn nút Chia sẻ → "Thêm vào màn hình chính"', 4000);
  }
}

// ===== SHARE =====
function shareApp() {
  const url = location.href;
  if (navigator.share) {
    navigator.share({ title:'English Every Day', text:'App học tiếng Anh mỗi ngày', url });
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(() => showToast('✅ Đã copy link!'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = url; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); document.body.removeChild(ta);
    showToast('✅ Đã copy link!');
  }
}

// ===== TOAST =====
function showToast(msg, dur=2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), dur);
}
