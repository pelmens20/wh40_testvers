/* ============================================================
   LEGACY CAMPAIGN 7.0 — сюжетные операции, память NPC, эпилоги,
   достижения и архив хроники. Локальная детерминированная система.
   Не заменяет авторские сцены и не объявляет гипотезы фактами.
   ============================================================ */
const LEGACY_CAMPAIGN_VERSION = 1;
const LEGACY_OPERATIONS = {
  witnessDossier: {
    title: "ДОСЬЕ ЗАЩИЩЁННОГО СВИДЕТЕЛЯ", district: "archives",
    requires: g => !!(g.helpedWorker || g.patrolSurvivorSaved || g.wh7WitnessInterviewed || g.wh9WitnessInterviewed || g.wh10WitnessInterviewed),
    summary: "Свидетель может помочь расследованию, но его безопасность и независимость показаний требуют отдельного решения.",
    choices: [
      {id:"protect",label:"Оставить свидетеля под защитой",text:"Свидетель получает охрану и возможность дать дополнительные показания без давления.",flags:["legacyWitnessProtected"],districts:{sectorIX:{stability:2,security:2}},factions:{PDF:2,Militarum:1}},
      {id:"ordo",label:"Передать свидетеля под надзор Ордо",text:"Свидетель передан уполномоченным представителям Инквизиции. Это облегчает проверку, но ограничивает его свободу.",flags:["legacyWitnessOrdo"],districts:{archives:{security:2}},factions:{Inquisition:2,PDF:-1}},
      {id:"independent",label:"Провести независимый опрос",text:"Показания сопоставлены с документами и временными метками; спорные детали оставлены открытыми.",flags:["legacyWitnessCrosscheck"],districts:{archives:{security:1}},factions:{Inquisition:1,PDF:1}}
    ]
  },
  hestAudit: {
    title: "ПРОВЕРКА АДМИНИСТРАТИВНОЙ ЦЕПОЧКИ", district: "techChapel",
    requires: g => !!(g.deducedHestAuthorization || g.wh6FoundOrder || g.wh7EvidenceCrosschecked || g.wh8InquisitorialReview),
    summary: "Печать Магоса Хеста фигурирует в документах. Связь с распоряжением не доказывает автоматически мотив или личную ответственность.",
    choices: [
      {id:"audit",label:"Назначить независимую сверку",text:"Копии журналов переданы двум ведомствам для независимого сравнения.",flags:["legacyHestIndependentAudit"],districts:{archives:{security:2},techChapel:{stability:1}},factions:{Inquisition:1,Mechanicus:1}},
      {id:"seal",label:"Опечатать спорный узел",text:"Доступ к узлу ограничен до завершения технической экспертизы.",flags:["legacyHestNodeSealed"],districts:{techChapel:{security:3,stability:-1}},factions:{Inquisition:1,Mechanicus:-1}},
      {id:"hearing",label:"Вызвать Магоса на формальное слушание",text:"Хест обязан представить техническое объяснение. Сам вызов не считается доказательством вины.",flags:["legacyHestHearing"],districts:{techChapel:{security:1}},factions:{Inquisition:2,Mechanicus:-2}}
    ]
  },
  reliefConvoy: {
    title: "КОНВОЙ ВОССТАНОВЛЕНИЯ", district: "newHive",
    requires: (g, s) => !!(g.wh13EndingPeople || g.wh13EndingBalanced || g.wh13EndingArchive || s.districts.newHive.stability < 55 || s.districts.sectorIX.stability < 45),
    summary: "Районы нуждаются в восстановлении. Командованию предстоит определить, кому достанутся ограниченные ресурсы.",
    choices: [
      {id:"civilians",label:"Приоритет — населению",text:"Медикаменты и продовольствие распределены по жилым блокам.",flags:["legacyReliefCivilians"],districts:{newHive:{stability:6,security:1},sectorIX:{stability:2}},factions:{PDF:2,Militarum:1}},
      {id:"garrison",label:"Приоритет — гарнизону",text:"Ресурсы направлены на укрепление постов и снабжение патрулей.",flags:["legacyReliefGarrison"],districts:{newHive:{security:6,stability:1},sectorIX:{security:2}},factions:{Militarum:2,PDF:-1}},
      {id:"balanced",label:"Распределить поэтапно",text:"Конвой разделён между гражданскими пунктами и гарнизоном; эффект будет умеренным, но устойчивым.",flags:["legacyReliefBalanced"],districts:{newHive:{stability:3,security:3},sectorIX:{stability:2,security:2}},factions:{PDF:1,Militarum:1,Mechanicus:1}}
    ]
  },
  squadCouncil: {
    title: "СОВЕТ ОТРЯДА", district: null,
    requires: () => Array.isArray(GAME.companions) && GAME.companions.length > 0,
    summary: "После пережитых операций отряду требуется время на восстановление доверия, дисциплины и боевого духа.",
    choices: [
      {id:"listen",label:"Выслушать каждого",text:"Оперативник выслушал спутников. Их опасения внесены в хронику без требования немедленного согласия.",flags:["legacySquadHeard"],bonds:{trust:3,morale:2,strain:-3}},
      {id:"brief",label:"Провести закрытый брифинг",text:"Планы и ожидания согласованы; отряд получил ясные ориентиры на следующую операцию.",flags:["legacySquadBriefed"],bonds:{trust:1,morale:4,strain:-2}},
      {id:"discipline",label:"Подтвердить строгую дисциплину",text:"Приоритет отдан исполнению приказов. Дисциплина укреплена, но напряжение в отряде выросло.",flags:["legacySquadDisciplined"],bonds:{loyalty:2,morale:-2,strain:4,trust:-1}}
    ]
  }
};
const LEGACY_ACHIEVEMENTS = [
  {id:"archivist",title:"ХРАНИТЕЛЬ ДОКАЗАТЕЛЬСТВ",description:"Собрать и передать на сверку документальную цепочку.",test:g=>!!(g.deducedHestAuthorization&&g.deducedTemporalAnomaly&&g.presentedTemporalEvidence)},
  {id:"witness",title:"НЕ ОСТАВЛЕННЫЙ",description:"Обеспечить защиту хотя бы одного свидетеля.",test:g=>!!(g.helpedWorker||g.patrolSurvivorSaved||g.legacyWitnessProtected)},
  {id:"sealed",title:"ПЕЧАТЬ ДЕРЖИТСЯ",description:"Закрыть Врата одним из подтверждённых способов.",test:g=>!!(g.closedGateByFaith||g.closedGateByKnowledge||g.closedGateByForce)},
  {id:"cleanHands",title:"РАЗДЕЛЕНИЕ ФАКТОВ",description:"Завершить кампанию осторожным фактическим вердиктом.",test:g=>!!g.wh15EndingReport},
  {id:"livingPeople",title:"ЖИВЫЕ СВИДЕТЕЛИ",description:"Завершить кампанию с приоритетом защиты людей.",test:g=>!!g.wh15EndingPeople},
  {id:"fullArchive",title:"ПОЛНАЯ ХРОНИКА",description:"Завершить кампанию, сохранив записи всех пятнадцати глав.",test:(g,s)=>s.chapterOutcomes.length>=15}
];
function ensureLegacyCampaignState(){
  if(!GAME.world||typeof GAME.world!=="object")GAME.world={};
  let s=GAME.world.legacyCampaign;if(!s||typeof s!=="object"||Array.isArray(s))s={version:LEGACY_CAMPAIGN_VERSION,operations:{},npcLedger:{},achievements:{},epilogues:[],archive:[]};
  s.version=LEGACY_CAMPAIGN_VERSION;s.operations=s.operations&&typeof s.operations==="object"?s.operations:{};s.npcLedger=s.npcLedger&&typeof s.npcLedger==="object"?s.npcLedger:{};s.achievements=s.achievements&&typeof s.achievements==="object"?s.achievements:{};s.epilogues=Array.isArray(s.epilogues)?s.epilogues.slice(-12):[];s.archive=Array.isArray(s.archive)?s.archive.slice(-60):[];GAME.world.legacyCampaign=s;return s;
}
function legacySafe(v){return String(v??"").replace(/[\u0000-\u001f]/g,"").slice(0,240);}
function legacyHtml(v){return legacySafe(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");}
function legacyRefreshNPCLedger(){
  const s=ensureLegacyCampaignState(),f=GAME.world?.flags||{};
  const known={"Сержант Кейн":{met:!!GAME.npcs?.["Сержант Кейн"]?.met,role:"Командир PDF",state:f.kaneDead?"погиб":f.kaneCompromised?"под подозрением":"на службе",basis:f.kaneDead?"Сюжетный флаг гибели":f.kaneCompromised?"Сюжетный флаг компрометации":"Последнее подтверждённое состояние"},"Магос Хест":{met:!!GAME.npcs?.["Магос Хест"]?.met,role:"Техножрец Адептус Механикус",state:f.hestDetained?"задержан":f.hestExonerated?"оправдан":f.legacyHestHearing?"вызван на слушание":"местонахождение не изменено хроникой",basis:f.hestDetained?"Подтверждённый флаг задержания":f.hestExonerated?"Подтверждённый флаг оправдания":"Только зарегистрированные решения"},"Лира Доминик":{met:!!GAME.npcs?.["Лира Доминик"]?.met,role:"Рядовой Астра Милитарум",state:f.lyraLeaves?"покинула отряд":f.lyraStaysFinal||f.lyraCompanion?"осталась с отрядом":"судьба не определена текущими записями",basis:f.lyraLeaves?"Флаг ухода":f.lyraStaysFinal||f.lyraCompanion?"Флаг участия":"Нет подтверждённого финального решения"},"Связист Тален":{met:!!GAME.npcs?.["Связист Тален"]?.met,role:"Техник дальней связи",state:f.talenDead?"погиб":f.talenProtected?"под защитой":"свидетельство не обновлено",basis:f.talenDead?"Флаг гибели":f.talenProtected?"Флаг защиты":"Нет подтверждённого решения"}};
  for(const [name,row] of Object.entries(known)){const old=s.npcLedger[name]||{};s.npcLedger[name]={...old,...row,lastUpdatedDay:Number(GAME.world?.day)||1};}
  return s.npcLedger;
}
function getLegacyAvailableOperations(){const s=ensureLegacyCampaignState(),f=GAME.world?.flags||{},cs=typeof ensureContinuityState==="function"?ensureContinuityState():{districts:{}};return Object.entries(LEGACY_OPERATIONS).filter(([id,d])=>!s.operations[id]&&d.requires(f,cs)).map(([id,d])=>({id,...d}));}
function resolveLegacyOperation(id,choiceId){
  const def=LEGACY_OPERATIONS[id],s=ensureLegacyCampaignState(),cs=typeof ensureContinuityState==="function"?ensureContinuityState():null;
  if(!def||s.operations[id])return{ok:false,message:"Операция недоступна или уже завершена."};
  if(!def.requires(GAME.world?.flags||{},cs||{districts:{}}))return{ok:false,message:"Условия операции больше не выполнены."};
  const choice=def.choices.find(x=>x.id===choiceId);if(!choice)return{ok:false,message:"Неизвестный вариант решения."};
  const flags=GAME.world.flags||(GAME.world.flags={});for(const flag of choice.flags||[]){flags[flag]=true;if(typeof applyContinuityFlag==="function")applyContinuityFlag(flag,true);}
  for(const [district,delta] of Object.entries(choice.districts||{}))if(typeof adjustDistrict==="function")adjustDistrict(district,delta,def.title);
  for(const [faction,delta] of Object.entries(choice.factions||{}))if(typeof adjustFactionStanding==="function")adjustFactionStanding(faction,delta,def.title);
  if(choice.bonds&&typeof ensureCompanionBondState==="function"){const b=ensureCompanionBondState();for(const c of GAME.companions||[])if(typeof adjustCompanionBond==="function")adjustCompanionBond(c.id,choice.bonds,choice.text);}
  s.operations[id]={choiceId,choiceLabel:choice.label,text:choice.text,day:Number(GAME.world.day)||1,chapter:GAME.campaign?.scenarioId||null};
  s.archive.push({type:"side-operation",id,title:def.title,choice:choice.label,text:choice.text,day:Number(GAME.world.day)||1,chapter:GAME.campaign?.scenarioId||null});
  if(typeof continuityRecordEvent==="function")continuityRecordEvent("legacy-operation",def.title,choice.text,{operationId:id,choiceId});
  legacyRefreshAchievements();if(typeof saveGameSilent==="function")saveGameSilent();return{ok:true,message:choice.text};
}
function legacyRefreshAchievements(){
  const s=ensureLegacyCampaignState(),f=GAME.world?.flags||{},cs=typeof ensureContinuityState==="function"?ensureContinuityState():{chapterOutcomes:[]},unlocked=[];
  for(const a of LEGACY_ACHIEVEMENTS){if(!s.achievements[a.id]&&a.test(f,cs)){s.achievements[a.id]={title:a.title,description:a.description,day:Number(GAME.world.day)||1};unlocked.push(a);if(typeof continuityRecordEvent==="function")continuityRecordEvent("achievement",a.title,a.description,{achievementId:a.id});}}
  return unlocked;
}
function evaluateLegacyEpilogue(){
  const f=GAME.world?.flags||{},cs=typeof ensureContinuityState==="function"?ensureContinuityState():{districts:{},factionStanding:{}},d=cs.districts||{},b=typeof ensureCompanionBondState==="function"?ensureCompanionBondState():{records:{}},records=Object.values(b.records||{});
  const avg=(key)=>records.length?records.reduce((n,r)=>n+(Number(r[key])||0),0)/records.length:50;
  if(f.acceptedWarpHeart||Number(GAME.character?.corruption||0)>=9)return{id:"warp",title:"ПРЕОБРАЖЕНИЕ В ТЕНИ ВАРПА",summary:"Личная скверна и незакрытая угроза определяют наследие кампании. Империум не может считать дело завершённым."};
  if((d.catacombs?.warpRisk||0)>=80||(d.sectorIX?.stability||100)<=10)return{id:"collapse",title:"СЕКТОР НА ГРАНИ КОЛЛАПСА",summary:"Оперативная угроза пережила кампанию; восстановление потребует новых сил и длительной изоляции."};
  if(f.wh15EndingPeople||f.legacyReliefCivilians||f.legacyWitnessProtected)return{id:"people",title:"НАСЛЕДИЕ ЗАЩИЩЁННЫХ ЖИЗНЕЙ",summary:"Не все тайны раскрыты, но защита людей и свидетелей стала главным итогом кампании."};
  if(f.wh15EndingQuarantine||f.legacyHestNodeSealed)return{id:"quarantine",title:"ТИШИНА ПОД ПЕЧАТЬЮ",summary:"Доступ к опасным объектам ограничен. Риск сдержан, но окончательный ответ оставлен будущим следователям."};
  if(f.wh15EndingReport||f.wh15FactVerdict||f.legacyHestIndependentAudit)return{id:"evidence",title:"ДОСЬЕ ПОДТВЕРЖДЕНО",summary:"Подтверждённые сведения отделены от гипотез, а материалы оставлены для независимой проверки."};
  if(avg("trust")>=65&&avg("morale")>=60&&(d.newHive?.stability||0)>=45)return{id:"restoration",title:"ВОССТАНОВЛЕНИЕ ИМПЕРСКОГО ПОРЯДКА",summary:"Сектор сохраняет возможность восстановления, а отряд выходит из кампании сплочённым."};
  return{id:"unresolved",title:"НЕЗАВЕРШЁННАЯ ХРОНИКА",summary:"Часть угроз локализована, но доказательств и ресурсов недостаточно для окончательного вердикта."};
}
function recordLegacyEpilogue(){
  const s=ensureLegacyCampaignState(),f=GAME.world?.flags||{};if(!f.campaignComplete&&!f.wh15Completed)return{ok:false,message:"Эпилог можно зафиксировать только после завершения Главы XV."};
  const cycle=Math.max(0,Number(GAME.meta?.ngPlusCycle)||0),profile=evaluateLegacyEpilogue(),id=`${cycle}:${profile.id}`;
  if(s.epilogues.some(x=>x.id===id))return{ok:false,message:"Эпилог этого цикла уже внесён в архив."};
  const entry={...profile,id,cycle,day:Number(GAME.world.day)||1,characterClass:GAME.character?.classId||"unknown",characterName:legacySafe(GAME.character?.name||"Оперативник"),chapterCount:(ensureContinuityState().chapterOutcomes||[]).length,unresolvedThreads:(GAME.world.storyDirector?.threads||[]).filter(x=>x.status!=="resolved").map(x=>x.title)};
  s.epilogues.push(entry);s.archive.push({type:"epilogue",...entry});if(typeof recordCampaignEnding==="function")recordCampaignEnding(`legacy-${id}`,profile.title,profile.summary);legacyRefreshAchievements();if(typeof saveGameSilent==="function")saveGameSilent();return{ok:true,message:`Эпилог записан: ${profile.title}.`};
}
function getLegacyCampaignSummary(){const s=ensureLegacyCampaignState(),ledger=legacyRefreshNPCLedger();return{available:getLegacyAvailableOperations(),completed:Object.entries(s.operations),npcLedger:ledger,achievements:Object.entries(s.achievements),epilogues:s.epilogues.slice().reverse(),archive:s.archive.slice(-12).reverse(),ending:evaluateLegacyEpilogue()};}
function renderLegacyCampaignPanel(){
 const s=getLegacyCampaignSummary(),ops=s.available.map(o=>`<article class="list-item"><b>${legacyHtml(o.title)}</b><p>${legacyHtml(o.summary)}</p><div class="continuity-actions">${o.choices.map(c=>`<button class="secondary-btn" data-legacy-operation="${o.id}|${c.id}">${legacyHtml(c.label)}</button>`).join("")}</div></article>`).join("");
 const npcs=Object.entries(s.npcLedger).map(([name,n])=>`<article class="list-item"><div class="small-row"><b>${legacyHtml(name)}</b><span>${n.met?"Встречен":"Не встречен"}</span></div><p>${legacyHtml(n.role)} · ${legacyHtml(n.state)}</p><small>${legacyHtml(n.basis)}</small></article>`).join("");
 const done=s.completed.map(([id,o])=>`<div class="list-item"><b>${legacyHtml(LEGACY_OPERATIONS[id]?.title||id)}</b><p>${legacyHtml(o.choiceLabel)} · день ${o.day}</p><p>${legacyHtml(o.text)}</p></div>`).join("");
 const ach=s.achievements.map(([id,a])=>`<div class="list-item"><b>✠ ${legacyHtml(a.title)}</b><p>${legacyHtml(a.description)}</p><small>ДЕНЬ ${a.day}</small></div>`).join("");
 const ep=s.epilogues.map(e=>`<div class="list-item"><b>${legacyHtml(e.title)}</b><p>${legacyHtml(e.summary)}</p><small>ЦИКЛ ${e.cycle+1} · ${legacyHtml(e.characterClass)}</small></div>`).join("");
 const canRecord=!!(GAME.world?.flags?.campaignComplete||GAME.world?.flags?.wh15Completed),recorded=s.epilogues.some(e=>e.cycle===Math.max(0,Number(GAME.meta?.ngPlusCycle)||0));
 return `<section class="panel legacy-campaign-panel"><div class="panel-head"><span>НАСЛЕДИЕ РЕШЕНИЙ · ИЗДАНИЕ 7.0</span><span>${s.archive.length} ЗАПИСЕЙ</span></div><div class="panel-body"><p class="investigation-note">Дополнительные операции открываются только при выполнении сюжетных условий. Их решения меняют состояние района, поддержку ведомств и отношения отряда. Персонажи не объявляются погибшими или виновными без соответствующих сюжетных флагов.</p><h3 class="investigation-section-title">ДОПОЛНИТЕЛЬНЫЕ СЮЖЕТНЫЕ ОПЕРАЦИИ</h3><div class="list">${ops||'<div class="empty">Сейчас нет доступных дополнительных операций. Новые задания откроются после соответствующих сюжетных событий.</div>'}</div><h3 class="investigation-section-title">РЕЕСТР СУДЕБ NPC</h3><div class="list">${npcs}</div><h3 class="investigation-section-title">ЗАВЕРШЁННЫЕ ДОПОЛНИТЕЛЬНЫЕ ЛИНИИ</h3><div class="list">${done||'<div class="empty">Дополнительные линии ещё не завершены.</div>'}</div><h3 class="investigation-section-title">ДОСТИЖЕНИЯ</h3><div class="list">${ach||'<div class="empty">Достижения будут открываться за подтверждённые поступки.</div>'}</div><h3 class="investigation-section-title">ПРЕДВАРИТЕЛЬНЫЙ ЭПИЛОГ</h3><div class="list-item"><b>${legacyHtml(s.ending.title)}</b><p>${legacyHtml(s.ending.summary)}</p>${canRecord&&!recorded?'<button class="primary-btn" data-legacy-epilogue>ЗАПИСАТЬ ЭПИЛОГ КАМПАНИИ</button>':!canRecord?'<small>Финальный эпилог станет доступен после завершения Главы XV.</small>':'<small>Эпилог текущего цикла уже сохранён.</small>'}</div>${ep?`<h3 class="investigation-section-title">АРХИВ ЭПИЛОГОВ</h3><div class="list">${ep}</div>`:""}<h3 class="investigation-section-title">ПОСЛЕДНИЕ ЗАПИСИ АРХИВА</h3><div class="list">${s.archive.map(a=>`<div class="list-item"><b>${legacyHtml(a.title||a.type)}</b><p>${legacyHtml(a.choice||a.summary||a.text||"")}</p><small>ДЕНЬ ${a.day||1}</small></div>`).join("")||'<div class="empty">Архив пока пуст.</div>'}</div></div></section>`;
}
