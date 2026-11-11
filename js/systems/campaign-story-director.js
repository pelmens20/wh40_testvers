/* ============================================================
   CAMPAIGN STORY DIRECTOR — динамическая хроника и межглавные сцены
   Локальная авторская система: без ИИ, сетевых вызовов и случайных
   необратимых сюжетных подмен. Использует только сохранённые факты игры.
   ============================================================ */

const CAMPAIGN_STORY_DIRECTOR_VERSION = 1;
const CAMPAIGN_STORY_CLASS_LINES = {
  inquisitor: {
    title: "ДОКЛАД ОРДО",
    line: "Ты читаешь не только донесение, но и то, что его составитель предпочёл не записывать. Каждая печать — след полномочий; ни одна печать сама по себе не доказывает мотив."
  },
  guardsman: {
    title: "ПОЛЕВОЙ ЖУРНАЛ",
    line: "Ты оцениваешь последствия не по красивым формулировкам, а по числу людей, дошедших до следующего рубежа, и по тому, сколько патронов осталось у тех, кто будет держать его."
  },
  spaceMarine: {
    title: "ТАКТИЧЕСКАЯ ОЦЕНКА КАРАУЛА",
    line: "Ты рассматриваешь случившееся как продолжение охоты: противник меняет методы, слабые места остаются, а промедление позволяет угрозе выбрать место следующего удара."
  }
};

function ensureCampaignStoryDirectorState(){
  if(!GAME.world || typeof GAME.world !== "object") GAME.world = {};
  let s = GAME.world.storyDirector;
  if(!s || typeof s !== "object" || Array.isArray(s)) s = {};
  s.version = CAMPAIGN_STORY_DIRECTOR_VERSION;
  s.seenScenes = s.seenScenes && typeof s.seenScenes === "object" && !Array.isArray(s.seenScenes) ? s.seenScenes : {};
  s.scenes = Array.isArray(s.scenes) ? s.scenes.filter(x => x && typeof x.id === "string").slice(-40) : [];
  s.threads = Array.isArray(s.threads) ? s.threads.filter(x => x && typeof x.id === "string").slice(-30) : [];
  s.lastSceneId = typeof s.lastSceneId === "string" ? s.lastSceneId : null;
  s.sequence = Math.max(0, Math.floor(Number(s.sequence) || 0));
  GAME.world.storyDirector = s;
  return s;
}

function campaignStorySafeText(value, fallback = ""){
  return String(value == null ? fallback : value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, 700);
}

function buildCampaignChapterSnapshot(){
  const flags = GAME.world?.flags || {};
  const continuity = typeof ensureContinuityState === "function" ? ensureContinuityState() : (GAME.world?.continuity || {});
  const director = typeof ensureCampaignDirectorState === "function" ? ensureCampaignDirectorState() : (GAME.world?.director || {});
  const bonds = typeof ensureCompanionBondState === "function" ? ensureCompanionBondState() : (GAME.world?.companionBonds || {});
  const relationshipRows = Object.entries(continuity.relationships || {}).map(([name, rel]) => ({
    name, trust: Math.max(-20, Math.min(20, Number(rel?.trust) || 0)), fear: Math.max(0, Math.min(20, Number(rel?.fear) || 0)),
    lastInterrogation: campaignStorySafeText(rel?.lastInterrogation, "")
  })).sort((a,b) => b.trust - a.trust).slice(0, 8);
  const companionRows = (GAME.companions || []).map(c => {
    const r = bonds.records?.[c.id] || {};
    return {id:String(c.id), name:campaignStorySafeText(c.name || c.id), trust:Number(r.trust) || 0, morale:Number(r.morale) || 0, loyalty:Number(r.loyalty) || 0, strain:Number(r.strain) || 0};
  }).slice(0, 12);
  const recentDecisions = (continuity.decisions || []).filter(d => d?.scenarioId === GAME.campaign?.scenarioId).slice(-8).map(d => ({label:campaignStorySafeText(d.label), category:campaignStorySafeText(d.category), tags:Array.isArray(d.tags)?d.tags.slice(0,8):[]}));
  const districtSnapshot = Object.fromEntries(Object.entries(continuity.districts || {}).map(([id,d]) => [id, {stability:Number(d.stability)||0, security:Number(d.security)||0, warpRisk:Number(d.warpRisk)||0}]));
  const factionStanding = {...(continuity.factionStanding || {})};
  const evidence = Array.isArray(GAME.world?.investigation?.evidence) ? GAME.world.investigation.evidence.length : 0;
  const deductions = Object.keys(GAME.world?.investigation?.deductions || {}).length;
  const trueFlags = Object.keys(flags).filter(k => flags[k] === true).slice(-100);
  return {
    scenarioId:GAME.campaign?.scenarioId || null, finalSceneId:GAME.campaign?.sceneId || null,
    day:Number(GAME.world?.day)||1, characterClass:GAME.character?.classId || "unknown",
    characterName:campaignStorySafeText(GAME.character?.name || "Оперативник"),
    corruption:Math.max(0, Number(GAME.character?.corruption)||0), evidence, deductions,
    flags:trueFlags, recentDecisions, districtSnapshot, factionStanding,
    director:{threat:Number(director.threat)||0, order:Number(director.order)||0, morale:Number(director.morale)||0, supplies:Number(director.supplies)||0},
    companions:companionRows, relationships:relationshipRows,
    livingSector:GAME.world?.livingSector ? {stock:Number(GAME.world.livingSector.stock)||0, stability:Number(GAME.world.livingSector.stability)||0, incidents:Array.isArray(GAME.world.livingSector.incidentHistory)?GAME.world.livingSector.incidentHistory.length:0} : null,
    endingProfile:typeof getCampaignEndingProfile === "function" ? getCampaignEndingProfile() : null
  };
}

function campaignStoryHasFlag(snapshot, flag){ return Boolean(snapshot?.flags?.includes(flag)); }
function shouldCreateCampaignInterlude(previousScenarioId, previousSceneId, nextScenarioId){
  if(!previousScenarioId || !previousSceneId || previousScenarioId === nextScenarioId) return false;
  const previousScenario = typeof CAMPAIGN_SCENARIOS !== "undefined" ? CAMPAIGN_SCENARIOS[previousScenarioId] : null;
  const exitScene = previousScenario?.scenes?.[previousSceneId];
  if(!exitScene) return false;
  const targets = [exitScene.auto?.goto, ...(exitScene.choices || []).map(c=>c?.goto)];
  return targets.some(target => typeof target === "string" && /^__chapter(?:[2-9]|1[0-5])__$/.test(target));
}

function campaignStoryBuildThreads(snapshot){
  const threads = [];
  const flags = snapshot?.flags || [];
  const add = (id, title, detail, priority, tags = []) => threads.push({id,title,detail,priority,tags,sourceChapter:snapshot.scenarioId,createdDay:snapshot.day});
  if(flags.includes("acceptedWarpHeart") || snapshot.corruption >= 9) add("warp-contamination", "След Варпа", "Состояние оперативника и любые проявления порчи требуют наблюдения. Подозрение не считается доказательством одержимости.", 100, ["warp","character"]);
  else if(flags.includes("gateAbandoned") || flags.includes("gateUnclosed")) add("open-breach", "Незакрытая угроза", "Открытый риск Врат остаётся оперативной проблемой; следующие решения должны учитывать уязвимость нижних районов.", 98, ["warp","district"]);
  else if(flags.includes("gateContained")) add("contained-breach", "Нестабильное сдерживание", "Врата сдержаны, но не закрыты окончательно. Нужны наблюдение и повторная проверка периметра.", 76, ["warp","district"]);
  else if(flags.some(f => ["closedGateByFaith","closedGateByKnowledge","closedGateByForce"].includes(f))) add("sealed-gate-review", "Проверка запечатанного узла", "Результат операции зарегистрирован; устойчивость закрытия и цена вмешательства остаются предметом последующего контроля.", 68, ["warp","investigation"]);
  if(flags.includes("deducedHestAuthorization") || flags.includes("wh6FoundOrder")) add("hest-paper-trail", "Цепочка приказа 117-Г", "Административная связь документирована, но мотив и личное участие не считаются установленными без независимых доказательств.", 84, ["evidence","inquisition"]);
  if(flags.includes("deducedTemporalAnomaly") || flags.includes("knowsKralTimeAnomaly")) add("temporal-discrepancy", "Хронологическое противоречие", "Несовпадение дат требует проверки первичных записей; оно не подтверждает автоматически ни личность, ни природу аномалии.", 82, ["evidence","archive"]);
  if(flags.includes("helpedWorker") || flags.includes("patrolSurvivorSaved")) add("saved-witness", "Свидетель под защитой", "Спасённый человек может дать дополнительные сведения, если его показания будут сопоставлены с независимыми материалами.", 73, ["civilian","witness"]);
  if(flags.includes("patrolSurvivorAbandoned") || flags.includes("lyraLeaves")) add("broken-trust", "Нарушенное доверие", "Отказ от помощи или уход союзника оставили последствия. Возвращение доверия потребует действий, а не одной формальной речи.", 79, ["companion","morale"]);
  if(snapshot.director?.threat >= 75) add("sector-alert", "Высокая угроза сектора", "Враждебная активность достигла критического уровня; операции могут встретить усиленное сопротивление.", 88, ["threat","military"]);
  if(snapshot.director?.supplies <= 15) add("supply-pressure", "Дефицит снабжения", "Запасы ограничены. Командованию придётся выбирать между подготовкой, поддержкой районов и полевыми расходами.", 72, ["supplies","sector"]);
  const lowBond = (snapshot.companions || []).filter(c => c.trust <= 20 || c.morale <= 20 || c.strain >= 80).sort((a,b) => (a.trust+a.morale-b.strain)-(b.trust+b.morale-a.strain))[0];
  if(lowBond) add(`companion:${lowBond.id}`, `Личная линия: ${lowBond.name}`, `Состояние спутника требует внимания: доверие ${lowBond.trust}/100, мораль ${lowBond.morale}/100, напряжение ${lowBond.strain}/100.`, 70, ["companion"]);
  const topFaction = Object.entries(snapshot.factionStanding || {}).filter(([k]) => k !== "Chaos").sort((a,b)=>Number(b[1])-Number(a[1]))[0];
  if(topFaction && Number(topFaction[1]) >= 8) add(`faction:${topFaction[0]}`, `Поддержка: ${topFaction[0]}`, `Ведомство готово к более тесному взаимодействию, однако его помощь может сопровождаться собственными условиями.`, 54, ["faction"]);
  return threads.sort((a,b)=>b.priority-a.priority).slice(0,6);
}

function campaignStoryChooseThread(snapshot, threads){
  if(!threads.length) return {id:"quiet-watch", title:"Тихое наблюдение", detail:"В доступных записях нет подтверждённого кризиса, требующего немедленного вмешательства. Отряд продолжает сбор сведений и проверку текущих распоряжений.", priority:1, tags:["routine"]};
  // Небольшая смена акцента между главами без случайного изменения фактов.
  const index = Math.max(0, (Number(snapshot.evidence)||0) + (Number(snapshot.deductions)||0)) % Math.min(threads.length, 3);
  return threads[index];
}

function refreshCampaignStoryThreads(snapshot = null){
  const s=ensureCampaignStoryDirectorState();
  const flags=GAME.world?.flags || {};
  const director=typeof ensureCampaignDirectorState === "function" ? ensureCampaignDirectorState() : (GAME.world?.director || {});
  const bonds=typeof ensureCompanionBondState === "function" ? ensureCompanionBondState() : (GAME.world?.companionBonds || {});
  const resolved=[];
  for(const thread of s.threads){
    if(thread.status === "resolved") continue;
    let done=false, reason="";
    if(thread.id === "open-breach" && (flags.closedGateByFaith || flags.closedGateByKnowledge || flags.closedGateByForce)) { done=true; reason="Врата закрыты последующим вмешательством."; }
    else if(thread.id === "contained-breach" && (flags.closedGateByFaith || flags.closedGateByKnowledge || flags.closedGateByForce)) { done=true; reason="Временное сдерживание заменено последующим закрытием Врат."; }
    else if(thread.id === "sealed-gate-review" && (flags.wh6PerimeterInspected || flags.wh7PerimeterSecured || flags.wh7RelaySecured)) { done=true; reason="Периметр прошёл последующую проверку."; }
    else if(thread.id === "hest-paper-trail" && (flags.presentedTemporalEvidence || flags.wh7EvidenceCrosschecked || flags.wh8InquisitorialReview)) { done=true; reason="Материалы переданы на независимую сверку."; }
    else if(thread.id === "temporal-discrepancy" && (flags.wh7EvidenceCrosschecked || flags.wh8InquisitorialReview || flags.wh9EvidenceCrosschecked)) { done=true; reason="Получена дополнительная независимая сверка хронологии."; }
    else if(thread.id === "saved-witness" && (flags.wh7WitnessInterviewed || flags.wh9WitnessInterviewed || flags.wh10WitnessInterviewed)) { done=true; reason="Показания свидетеля внесены в дальнейшее расследование."; }
    else if(thread.id === "broken-trust" && (flags.lyraForgiven || flags.lyraStaysFinal)) { done=true; reason="Отношения получили отдельное сюжетное продолжение."; }
    else if(thread.id === "sector-alert" && Number(director.threat) < 45) { done=true; reason="Уровень угрозы снизился ниже оперативного порога."; }
    else if(thread.id === "supply-pressure" && Number(director.supplies) > 30) { done=true; reason="Стратегические запасы восстановлены."; }
    else if(thread.id.startsWith("companion:")){
      const id=thread.id.slice("companion:".length), bond=bonds.records?.[id];
      if(bond && Number(bond.trust)>35 && Number(bond.morale)>35 && Number(bond.strain)<65){done=true;reason="Состояние спутника стабилизировалось.";}
    }
    if(done){thread.status="resolved";thread.resolvedDay=Number(GAME.world?.day)||1;thread.resolution=reason;resolved.push(thread);}
  }
  for(const thread of resolved){
    if(typeof continuityRecordEvent === "function") continuityRecordEvent("story-thread-resolved", thread.title, thread.resolution, {threadId:thread.id});
  }
  return resolved.length;
}

function buildCampaignInterlude(nextScenarioId, previousScenarioId = null){
  const s = ensureCampaignStoryDirectorState();
  const continuity = typeof ensureContinuityState === "function" ? ensureContinuityState() : {};
  const outcomes = continuity.chapterOutcomes || [];
  const previous = previousScenarioId
    ? outcomes.slice().reverse().find(o => o && o.scenarioId === previousScenarioId)
    : outcomes[outcomes.length - 1];
  if(!previous) return null;
  refreshCampaignStoryThreads();
  const snapshot = previous.storySnapshot || {
    scenarioId:previous.scenarioId, finalSceneId:previous.finalSceneId, day:previous.day,
    characterClass:GAME.character?.classId || "unknown", characterName:GAME.character?.name || "Оперативник",
    corruption:Number(GAME.character?.corruption)||0, evidence:previous.evidenceCount||0, deductions:previous.deductionCount||0,
    flags:previous.importantFlags||[], districtSnapshot:previous.districtSnapshot||{}, factionStanding:{}, director:{}, companions:[], relationships:[]
  };
  const cycle = Math.max(0, Math.floor(Number(GAME.meta?.ngPlusCycle)||0));
  const key = `${cycle}:${previous.key || previous.scenarioId}:${nextScenarioId}`;
  if(s.seenScenes[key]) return null;
  const threads = campaignStoryBuildThreads(snapshot);
  const thread = campaignStoryChooseThread(snapshot, threads);
  const classLine = CAMPAIGN_STORY_CLASS_LINES[snapshot.characterClass] || CAMPAIGN_STORY_CLASS_LINES.inquisitor;
  const title = `МЕЖГЛАВНАЯ СЦЕНА · ${thread.title.toUpperCase()}`;
  const companion = (snapshot.companions || []).slice().sort((a,b)=>b.trust-a.trust)[0];
  const companionLine = companion
    ? `${companion.name}: доверие ${companion.trust}/100, мораль ${companion.morale}/100. Эти отношения сохраняются; они не заменяют авторские решения персонажа.`
    : "В составе отряда нет зарегистрированного спутника с отдельной шкалой связей.";
  const recentDecision = (snapshot.recentDecisions || []).slice(-1)[0];
  const decisionLine = recentDecision
    ? `Последнее зафиксированное решение: «${campaignStorySafeText(recentDecision.label)}». Его последствия учитываются как часть хроники, а не как автоматическое доказательство чьей-либо вины.`
    : `В предыдущей главе зарегистрировано улик: ${snapshot.evidence || 0}; выводов: ${snapshot.deductions || 0}.`;
  const scene = {
    id:`interlude:${key}`, key, title, nextScenarioId, day:Number(GAME.world?.day)||1,
    text:[
      `Архивный канал переключается на закрытый протокол. Операция «${campaignStorySafeText(previous.scenarioId)}» завершена; запись последней сцены: ${campaignStorySafeText(previous.finalSceneId || "не установлена")}.`,
      classLine.line,
      thread.detail,
      companionLine,
      decisionLine,
      `Приказ на следующую фазу: ${campaignStorySafeText(nextScenarioId)}. Предыдущие решения остаются в архиве и будут иметь значение там, где текущая обстановка допускает их последствия.`
    ].join("\n\n"),
    threadId:thread.id, threadTitle:thread.title, classTitle:classLine.title,
    cinematicLines:[
      `Операция ${campaignStorySafeText(previous.scenarioId)} завершена. Архив последней сцены: ${campaignStorySafeText(previous.finalSceneId || "не установлена")}.`,
      classLine.line,
      thread.detail,
      `Следующий приказ: ${campaignStorySafeText(nextScenarioId)}. Прошлое не исчезло — оно ждёт следующего решения.`
    ].map(x=>campaignStorySafeText(x)).slice(0,4),
    previousChapter:previous.scenarioId, signature:`${key}:${thread.id}:${snapshot.characterClass}`
  };
  s.seenScenes[key] = true;
  s.lastSceneId = scene.id;
  s.sequence++;
  s.scenes.push(scene);
  if(s.scenes.length>40)s.scenes.splice(0,s.scenes.length-40);
  for(const t of threads){
    const existing=s.threads.find(x=>x.id===t.id);
    if(!existing) s.threads.push({...t,status:"open"});
    else { existing.detail=t.detail; existing.lastSeenDay=scene.day; }
  }
  if(s.threads.length>30)s.threads.splice(0,s.threads.length-30);
  if(typeof continuityRecordEvent === "function") continuityRecordEvent("campaign-interlude", title, thread.detail, {interludeId:scene.id, threadId:thread.id, nextScenarioId});
  return scene;
}

function presentCampaignInterlude(scene){
  if(!scene) return false;
  const body = `${scene.classTitle}\n\n${scene.text}`;
  if(typeof addSystem === "function") addSystem(scene.title, body);
  if(typeof Bus !== "undefined" && Bus.emit) Bus.emit("campaign_interlude_shown", {sceneId:scene.id, threadId:scene.threadId, nextScenarioId:scene.nextScenarioId});
  if(typeof saveGameSilent === "function") saveGameSilent();
  return true;
}
function showCampaignInterlude(nextScenarioId, previousScenarioId = null){
  const scene = buildCampaignInterlude(nextScenarioId, previousScenarioId);
  return presentCampaignInterlude(scene);
}
function playCampaignInterlude(nextScenarioId, previousScenarioId = null){
  const scene = buildCampaignInterlude(nextScenarioId, previousScenarioId);
  if(!scene) return Promise.resolve(false);
  if(typeof playCampaignInterludeCutscene !== "function") return Promise.resolve(presentCampaignInterlude(scene));
  return Promise.resolve(playCampaignInterludeCutscene(scene)).catch(error=>{console.warn("[CampaignStory] cinematic interlude fallback:",error);return "fallback";}).then(()=>presentCampaignInterlude(scene));
}

function getCampaignStoryDirectorSummary(){
  const s=ensureCampaignStoryDirectorState();
  const open=s.threads.filter(t=>t.status!=="resolved");
  return {scenes:s.scenes.slice(-8).reverse(),threads:open.slice().sort((a,b)=>b.priority-a.priority),sequence:s.sequence};
}

function resolveCampaignStoryThread(threadId, note=""){
  const s=ensureCampaignStoryDirectorState();
  const thread=s.threads.find(t=>t.id===threadId);
  if(!thread || thread.status==="resolved") return false;
  thread.status="resolved"; thread.resolvedDay=Number(GAME.world?.day)||1; thread.resolution=campaignStorySafeText(note, "Отмечено как разрешённое");
  if(typeof continuityRecordEvent === "function") continuityRecordEvent("story-thread-resolved", thread.title, thread.resolution, {threadId});
  if(typeof saveGameSilent === "function") saveGameSilent();
  return true;
}

function renderCampaignStoryDirectorPanel(){
  const s=getCampaignStoryDirectorSummary();
  const threads=s.threads.slice(0,5).map(t=>`<div class="list-item"><b>${esc(t.title)}</b><p>${esc(t.detail)}</p><small>ПРИОРИТЕТ ${Number(t.priority)||0} · ${esc(t.status||"open").toUpperCase()}</small></div>`).join("");
  const scenes=s.scenes.slice(0,4).map(x=>`<div class="list-item"><b>${esc(x.title)}</b><p>${esc(x.threadTitle)} · ${esc(x.previousChapter||"архив")}</p></div>`).join("");
  return `<section class="panel campaign-story-director-panel"><div class="panel-head"><span>ДИНАМИЧЕСКАЯ ХРОНИКА КАМПАНИИ</span><span>${s.sequence} СЦЕН</span></div><div class="panel-body"><p class="investigation-note">Межглавные сцены собираются из подтверждённых решений, состояния районов, улик, отношений и классовой перспективы. Они не подменяют авторские главы и не превращают гипотезы в факты.</p><h3 class="investigation-section-title">ОТКРЫТЫЕ СЮЖЕТНЫЕ ЛИНИИ</h3><div class="list">${threads||'<div class="empty">Новых сюжетных линий пока нет.</div>'}</div><h3 class="investigation-section-title">ПОСЛЕДНИЕ УНИКАЛЬНЫЕ СЦЕНЫ</h3><div class="list">${scenes||'<div class="empty">Межглавные сцены появятся после завершения первой главы.</div>'}</div></div></section>`;
}
