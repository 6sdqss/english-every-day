// ===== STORAGE =====
const STORE_KEY = 'eed_v2';

function loadData() {
  try { const r = localStorage.getItem(STORE_KEY); return r ? JSON.parse(r) : {}; }
  catch(e) { return {}; }
}
function saveData(patch) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify({...loadData(),...patch})); }
  catch(e) {}
}
function getVal(key, def) {
  const d = loadData(); return d[key] !== undefined ? d[key] : def;
}

function updateStreak() {
  const data = loadData();
  const today = new Date().toDateString();
  const yesterday = new Date(Date.now()-86400000).toDateString();
  let streak = data.streak || 0;
  if (data.lastVisit === today) { /* no change */ }
  else if (data.lastVisit === yesterday) { streak++; saveData({streak, lastVisit:today}); }
  else { streak = 1; saveData({streak, lastVisit:today}); }
  return streak;
}

function resetProgress() {
  if (confirm('Reset toàn bộ tiến độ? (Ứng dụng vẫn giữ nguyên)')) {
    localStorage.removeItem(STORE_KEY);
    location.reload();
  }
}
