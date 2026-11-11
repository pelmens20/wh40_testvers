/* ============================================================
   SYSTEMS / STATISTICS.JS — статистика прохождения
   ------------------------------------------------------------
   Собирает метрики кампании. Показывается в журнале / финале.
   ============================================================ */

function ensureStats(){
  if(!GAME.meta) GAME.meta = {};
  if(!GAME.meta.stats || typeof GAME.meta.stats !== "object"){
    GAME.meta.stats = {
      scenesVisited: 0,
      choicesMade: 0,
      combatsWon: 0,
      combatsLost: 0,
      damageDealt: 0,
      damageTaken: 0,
      evidenceFound: 0,
      deductionsMade: 0,
      companionsJoined: 0,
      corruptionGained: 0,
      questsCompleted: 0,
      operationsDone: 0,
      deaths: 0,
      chaptersFinished: 0,
      startedAt: null,
      finishedAt: null,
      classId: null,
      difficulty: null
    };
  }
  return GAME.meta.stats;
}

function trackStat(key, delta = 1){
  const s = ensureStats();
  if(!(key in s)) s[key] = 0;
  if(typeof s[key] === "number") s[key] += (Number(delta) || 0);
}

function initRunStats(){
  const s = ensureStats();
  s.startedAt = s.startedAt || new Date().toISOString();
  s.classId = GAME.character ? GAME.character.classId : null;
  s.difficulty = (typeof getDifficulty === "function") ? getDifficulty().id : "standard";
}

function finalizeRunStats(){
  const s = ensureStats();
  s.finishedAt = new Date().toISOString();
}

function renderStatisticsPanel(){
  const s = ensureStats();
  const diff = s.difficulty ? (DIFFICULTY_PRESETS[s.difficulty]?.name || s.difficulty) : "—";
  const cls = s.classId ? (CLASSES[s.classId]?.name || s.classId) : "—";
  const duration = (s.startedAt && s.finishedAt)
    ? Math.round((new Date(s.finishedAt) - new Date(s.startedAt)) / 60000) + " мин"
    : (s.startedAt ? "в процессе" : "—");

  return `
    <section class="panel stats-panel">
      <div class="panel-head"><span>СТАТИСТИКА ОПЕРАЦИИ</span><span>${esc(diff)}</span></div>
      <div class="panel-body">
        <div class="stats-grid">
          <div class="stat-card"><b>${s.scenesVisited||0}</b><span>Сцен</span></div>
          <div class="stat-card"><b>${s.choicesMade||0}</b><span>Решений</span></div>
          <div class="stat-card"><b>${s.combatsWon||0}</b><span>Побед</span></div>
          <div class="stat-card"><b>${s.evidenceFound||0}</b><span>Улик</span></div>
          <div class="stat-card"><b>${s.deductionsMade||0}</b><span>Выводов</span></div>
          <div class="stat-card"><b>${s.questsCompleted||0}</b><span>Квестов</span></div>
          <div class="stat-card"><b>${s.operationsDone||0}</b><span>Операций</span></div>
          <div class="stat-card"><b>${s.corruptionGained||0}</b><span>Порчи</span></div>
          <div class="stat-card"><b>${s.damageDealt||0}</b><span>Урона нанесено</span></div>
          <div class="stat-card"><b>${s.damageTaken||0}</b><span>Урона получено</span></div>
          <div class="stat-card"><b>${s.companionsJoined||0}</b><span>Спутников</span></div>
          <div class="stat-card"><b>${s.chaptersFinished||0}</b><span>Глав</span></div>
        </div>
        <div class="stats-meta">
          <div>Класс: <b>${esc(cls)}</b></div>
          <div>Сложность: <b>${esc(diff)}</b></div>
          <div>Длительность: <b>${esc(duration)}</b></div>
        </div>
        <div class="footer-note">Метрики собираются локально и не отправляются никуда.</div>
      </div>
    </section>`;
}
