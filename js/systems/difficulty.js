/* ============================================================
   SYSTEMS / DIFFICULTY.JS — режимы сложности
   ------------------------------------------------------------
   easy     — ниже DC, меньше порчи, больше HP-лечения
   standard — базовый баланс
   iron     — выше DC, сильнее порча, ограниченнее сохранения
   ============================================================ */

const DIFFICULTY_PRESETS = {
  easy: {
    id: "easy",
    name: "ЛЁГКИЙ",
    description: "Сниженные проверки, медленнее растёт порча, мягче боевой урон врагов.",
    checkMod: -2,
    enemyDamageMult: 0.85,
    corruptionMult: 0.7,
    healBonus: 2,
    saveLimit: null,          // без лимита
    ironMan: false
  },
  standard: {
    id: "standard",
    name: "СТАНДАРТ",
    description: "Баланс, заложенный в кампанию.",
    checkMod: 0,
    enemyDamageMult: 1.0,
    corruptionMult: 1.0,
    healBonus: 0,
    saveLimit: null,
    ironMan: false
  },
  iron: {
    id: "iron",
    name: "ЖЕЛЕЗНЫЙ",
    description: "Повышенные DC, сильнее порча, враги опаснее. Один основной слот сохранения.",
    checkMod: +2,
    enemyDamageMult: 1.2,
    corruptionMult: 1.35,
    healBonus: -1,
    saveLimit: 1,
    ironMan: true
  }
};

function getDifficulty(){
  const id = (GAME_SETTINGS && GAME_SETTINGS.difficulty) || "standard";
  return DIFFICULTY_PRESETS[id] || DIFFICULTY_PRESETS.standard;
}

function applyDifficultyToCheck(dc){
  const d = getDifficulty();
  return Math.max(5, (Number(dc) || 10) + d.checkMod);
}

function applyDifficultyToEnemyDamage(amount){
  const d = getDifficulty();
  const raw = Number(amount) || 0;
  return Math.max(1, Math.round(raw * d.enemyDamageMult));
}

function applyDifficultyToCorruption(amount){
  const d = getDifficulty();
  const raw = Number(amount) || 0;
  if(raw <= 0) return raw;
  return Math.max(1, Math.round(raw * d.corruptionMult));
}

function applyDifficultyHealBonus(baseHeal){
  const d = getDifficulty();
  return Math.max(1, (Number(baseHeal) || 0) + d.healBonus);
}

function isIronMan(){
  return Boolean(getDifficulty().ironMan);
}

function difficultyLabel(){
  return getDifficulty().name;
}
