/* ============================================================
   SYSTEMS / FIELD-CONDITION.JS — fatigue, stress and persistent trauma
   Local and save-compatible; intentionally mild penalties with recovery.
   ============================================================ */
function ensureFieldConditionState(character = GAME.character){
  if(!character || typeof character !== 'object') return null;
  character.fatigue = Number.isFinite(character.fatigue) ? Math.max(0, Math.min(100, Math.floor(character.fatigue))) : 0;
  character.stress = Number.isFinite(character.stress) ? Math.max(0, Math.min(100, Math.floor(character.stress))) : 0;
  character.fieldClockMinutes = Number.isFinite(character.fieldClockMinutes) ? Math.max(0, Math.floor(character.fieldClockMinutes)) : 0;
  character.injuries = Array.isArray(character.injuries)
    ? character.injuries.filter(x => x && typeof x === 'object' && typeof x.name === 'string').slice(0, 3)
    : [];
  character.injuries = character.injuries.slice(0, 2);
  return character;
}

function fieldAddStress(amount, reason = 'Служебное напряжение', quiet = false){
  const c = ensureFieldConditionState();
  if(!c) return 0;
  const before = c.stress;
  c.stress = Math.max(0, Math.min(100, c.stress + Math.round(Number(amount) || 0)));
  if(!quiet && c.stress !== before && (before < 70 && c.stress >= 70 || before < 90 && c.stress >= 90)){
    if(typeof addSystem === 'function') addSystem('ПСИХИЧЕСКАЯ НАГРУЗКА', `${reason}. Уровень напряжения достиг ${c.stress}/100. Передышка поможет восстановить самообладание.`);
  }
  return c.stress;
}

function fieldReduceStress(amount){
  const c = ensureFieldConditionState();
  if(!c) return 0;
  c.stress = Math.max(0, c.stress - Math.max(0, Math.floor(Number(amount) || 0)));
  return c.stress;
}

function fieldAdvanceTime(minutes, options = {}){
  const c = ensureFieldConditionState();
  if(!c || options.rest || !Number.isFinite(minutes) || minutes <= 0) return;
  c.fieldClockMinutes += Math.floor(minutes);
  const periods = Math.floor(c.fieldClockMinutes / 240);
  if(periods > 0){
    c.fieldClockMinutes -= periods * 240;
    c.fatigue = Math.min(100, c.fatigue + periods * 4);
  }
}

function fieldApplyTrauma(damage){
  const c = ensureFieldConditionState();
  if(!c || !Number.isFinite(damage) || damage <= 0) return false;
  fieldAddStress(Math.min(9, Math.max(2, Math.ceil(damage / 2))), 'Получено ранение', true);
  const severe = damage >= Math.max(7, Math.ceil(c.maxHp * 0.28)) && c.hp <= c.maxHp * 0.45;
  if(!severe || c.injuries.length >= 2) return false;
  const today = Number(GAME.world?.day) || 1;
  if(c.injuries.some(x => x.day === today)) return false;
  const injury = {
    id: `field-trauma-${today}-${Math.max(1, Number(GAME.turn) || 1)}`,
    name: 'Тяжёлое полевое ранение',
    day: today,
    note: 'До полноценного отдыха проверки СИЛ и ЛОВ получают −1.'
  };
  c.injuries.push(injury);
  if(typeof addCondition === 'function') addCondition('Ранение');
  if(typeof addSystem === 'function') addSystem('ТЯЖЁЛОЕ РАНЕНИЕ', injury.note);
  return true;
}

function getFieldCheckModifier(stat){
  const c = ensureFieldConditionState();
  if(!c) return {bonus:0, notes:[]};
  let bonus = 0;
  const notes = [];
  if(c.fatigue >= 85){ bonus -= 2; notes.push('Истощение: −2'); }
  else if(c.fatigue >= 60){ bonus -= 1; notes.push('Усталость: −1'); }
  if(stat === 'wil' && c.stress >= 80){ bonus -= 1; notes.push('Психическое напряжение: −1'); }
  if((stat === 'str' || stat === 'dex') && c.injuries.length){ bonus -= 1; notes.push('Полевое ранение: −1'); }
  return {bonus, notes};
}

function fieldRest(){
  const c = ensureFieldConditionState();
  if(!c || ['combat','death','dead','corruption-end'].includes(GAME.mode)){
    return {ok:false, message:'Передышка невозможна в текущем состоянии операции.'};
  }
  const needsRest = c.fatigue > 0 || c.stress > 0 || c.injuries.length > 0 || c.hp < c.maxHp;
  if(!needsRest) return {ok:false, message:'Оперативник уже отдохнул и не нуждается в восстановлении.'};
  const fatigueBefore = c.fatigue;
  const stressBefore = c.stress;
  c.fatigue = Math.max(0, c.fatigue - 50);
  c.stress = Math.max(0, c.stress - 40);
  c.hp = Math.min(c.maxHp, c.hp + Math.max(1, Math.floor(c.maxHp * 0.15)));
  const recoveredInjury = c.injuries.shift();
  if(recoveredInjury && c.injuries.length === 0 && typeof removeCondition === 'function') removeCondition('Ранение');
  if(typeof advanceTime === 'function') advanceTime(360, {rest:true});
  if(typeof tickCompanionRecovery === 'function') tickCompanionRecovery();
  if(typeof addSystem === 'function') addSystem('ПОЛЕВАЯ ПЕРЕДЫШКА', `Шесть часов отдыха. Усталость: ${fatigueBefore} → ${c.fatigue}; напряжение: ${stressBefore} → ${c.stress}.${recoveredInjury ? ' Одно тяжёлое ранение восстановлено.' : ''}`);
  if(typeof saveGameSilent === 'function') saveGameSilent();
  return {ok:true, message:'Оперативник восстановил силы.'};
}

function renderFieldConditionPanel(){
  const c = ensureFieldConditionState();
  if(!c) return '';
  const injury = c.injuries.length;
  const injuryLabel = injury === 1 ? 'РАНЕНИЕ' : injury >= 2 ? 'РАНЕНИЯ' : 'БЕЗ ТРАВМ';
  const canRest = !['combat','death','dead','corruption-end'].includes(GAME.mode);
  const fatigueLabel = c.fatigue >= 85 ? 'ИСТОЩЕНИЕ' : c.fatigue >= 60 ? 'УСТАЛОСТЬ' : c.fatigue >= 25 ? 'НАГРУЗКА' : 'В НОРМЕ';
  const stressLabel = c.stress >= 90 ? 'КРИТИЧЕСКОЕ' : c.stress >= 70 ? 'ВЫСОКОЕ' : c.stress >= 35 ? 'УМЕРЕННОЕ' : 'НИЗКОЕ';
  return `<section class="panel field-condition-panel"><div class="panel-head"><span>ПОЛЕВОЕ СОСТОЯНИЕ</span><span>${injury ? `${injury} ${injuryLabel}` : injuryLabel}</span></div><div class="panel-body"><div class="field-meter"><div class="small-row"><span>УСТАЛОСТЬ · ${fatigueLabel}</span><b>${c.fatigue}/100</b></div><div class="progress"><i style="width:${c.fatigue}%"></i></div></div><div class="field-meter"><div class="small-row"><span>НАПРЯЖЕНИЕ · ${stressLabel}</span><b>${c.stress}/100</b></div><div class="progress corruption-bar"><i style="width:${c.stress}%"></i></div></div>${injury ? `<div class="field-injury-note">${c.injuries.map(x=>esc(x.name)).join(' · ')} — проверки СИЛ и ЛОВ получают −1.</div>` : '<div class="footer-note">Тяжёлые попадания и длительные переходы повышают нагрузку. Отдых восстанавливает ресурсы.</div>'}<button class="secondary-btn field-rest-btn" data-action="rest" ${canRest && (c.fatigue > 0 || c.stress > 0 || injury || c.hp < c.maxHp) ? '' : 'disabled'}>⚑ ОРГАНИЗОВАТЬ ПЕРЕДЫШКУ · 6 ЧАСОВ</button></div></section>`;
}
