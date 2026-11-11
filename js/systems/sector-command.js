/* Sector Command: local strategic fronts, field incidents and achievements. */
const SECTOR_FRONT_DEFS = [
  {id:"underhive",name:"НИЖНИЕ ЯРУСЫ",icon:"⌖",district:"sectorIX",note:"Безопасность маршрутов и устойчивость жилых кварталов."},
  {id:"forge",name:"ТЕХНО-ПОЯС",icon:"⚙",district:"techChapel",note:"Исправность узлов и доступность снабжения."},
  {id:"archives",name:"АРХИВНЫЙ КОНТУР",icon:"▤",district:"archives",note:"Полнота доказательств и контроль документов."},
  {id:"warp",name:"АНОМАЛЬНЫЙ ПЕРИМЕТР",icon:"✠",district:"catacombs",note:"Сдерживание неизвестной угрозы; показатель не устанавливает её природу."}
];
const SECTOR_FIELD_EVENTS = [
 {id:"vox",title:"ПОМЕХИ ВОКС-КАНАЛА",icon:"⌁",text:"Дежурный пост сообщает о повторяющемся сигнале. Источник неизвестен: неисправность, наложение старой передачи или вмешательство.",choices:[{id:"trace",label:"Проследить источник",stat:"int",dc:12},{id:"isolate",label:"Изолировать канал",effect:"isolate"}]},
 {id:"refugees",title:"ГРУППА ЭВАКУИРУЕМЫХ",icon:"⚑",text:"У контрольного пункта собрались жители нижнего яруса. Неполные маршрутные жетоны не делают их подозреваемыми.",choices:[{id:"escort",label:"Организовать сопровождение",stat:"cha",dc:12},{id:"shelter",label:"Открыть временное укрытие",effect:"shelter"}]},
 {id:"ledger",title:"РАСХОЖДЕНИЕ В ВЕДОМОСТИ",icon:"▤",text:"Число контейнеров в ведомости не совпадает с отметками приёмки. Причина неизвестна.",choices:[{id:"audit",label:"Сверить документы",stat:"int",dc:13},{id:"ration",label:"Ввести временный учёт",effect:"ration"}]},
 {id:"patrol",title:"СИГНАЛ О РАНЕНОМ ПАТРУЛЕ",icon:"✚",text:"Поступил короткий запрос медицинской помощи. Состояние и число пострадавших не подтверждены.",choices:[{id:"medicae",label:"Направить медицинскую помощь",stat:"wil",dc:12},{id:"support",label:"Запросить гарнизон",effect:"support"}]},
 {id:"machine",title:"СБОЙ СЕРВИСНОГО УЗЛА",icon:"⚙",text:"Технический узел повторяет один фрагмент журнала. Сбой нельзя автоматически трактовать как порчу или вмешательство.",choices:[{id:"diagnose",label:"Провести диагностику",stat:"int",dc:12},{id:"shutdown",label:"Отключить узел",effect:"shutdown"}]},
 {id:"mark",title:"НЕОПОЗНАННЫЙ ЗНАК",icon:"⌖",text:"Патруль сообщил о необычном знаке. Сходство с известными символами не доказывает принадлежность к фракции.",choices:[{id:"document",label:"Зафиксировать и передать экспертам",stat:"int",dc:11},{id:"cordon",label:"Оградить участок",effect:"cordon"}]}
];
const SECTOR_ACHIEVEMENTS = [
 {id:"first-clue",name:"ПЕРВАЯ ЗАПИСЬ",desc:"Внести первую улику в досье.",test:()=>Number(GAME.world?.clues||0)>=1},
 {id:"archivist",name:"АРХИВИСТ",desc:"Собрать не менее десяти записей-доказательств.",test:()=>((GAME.world?.investigation?.evidence||[]).length>=10)},
 {id:"field-veteran",name:"ПОЛЕВОЙ ВЕТЕРАН",desc:"Завершить три побочные операции.",test:()=>Object.values(GAME.world?.expansion?.operations||{}).filter(x=>x?.status==="complete").length>=3},
 {id:"not-alone",name:"НЕ В ОДИНОЧЕСТВЕ",desc:"Привлечь хотя бы одного спутника.",test:()=>(GAME.companions||[]).length>0||Boolean(GAME.world?.flags?.lyraCompanion)},
 {id:"bestiary",name:"ЗНАТОК УГРОЗ",desc:"Занести в бестиарий три типа противников.",test:()=>Object.keys(GAME.world?.seenEnemies||{}).length>=3},
 {id:"long-watch",name:"ДОЛГАЯ ВАХТА",desc:"Достичь пятого игрового дня.",test:()=>Number(GAME.world?.day||1)>=5},
 {id:"final-report",name:"ДЕЛО ЗАВЕРШЕНО",desc:"Завершить пятнадцатую главу.",test:()=>Boolean(GAME.world?.flags?.wh15Completed)},
 {id:"measured-verdict",name:"ВЫВЕРЕННЫЙ ВЕРДИКТ",desc:"Завершить кампанию с Порчей не выше единицы.",test:()=>Boolean(GAME.world?.flags?.wh15Completed)&&Number(GAME.character?.corruption||0)<=1}
];
function ensureSectorCommandState(){
 if(!GAME.world||typeof GAME.world!=="object")GAME.world={};
 const s=GAME.world.sectorCommand&&typeof GAME.world.sectorCommand==="object"&&!Array.isArray(GAME.world.sectorCommand)?GAME.world.sectorCommand:{};
 s.version=1;s.elapsedMinutes=Math.max(0,Math.min(479,Math.floor(Number(s.elapsedMinutes)||0)));s.lastEventDay=Math.max(0,Math.floor(Number(s.lastEventDay)||0));
 s.pendingEventId=typeof s.pendingEventId==="string"?s.pendingEventId:null;s.eventHistory=Array.isArray(s.eventHistory)?s.eventHistory.filter(x=>x&&typeof x.id==="string").slice(-30):[];
 s.achievements=s.achievements&&typeof s.achievements==="object"&&!Array.isArray(s.achievements)?s.achievements:{};GAME.world.sectorCommand=s;return s;
}

function buildNewGamePlusProfile(previous, cycle){
 if(!previous||!CLASSES?.[previous.classId]||typeof createCharacter!=="function")return null;
 const character=createCharacter({name:previous.name,classId:previous.classId,presetId:previous.presetId,backstory:previous.backstory||"",lore:previous.lore||"",hook:previous.hook||"",quote:previous.quote||"",role:previous.role||"",organization:previous.organization||"",mission:previous.mission||"",relations:previous.relations||"",weakness:previous.weakness||""});
 const stat=({inquisitor:"int",guardsman:"dex",spaceMarine:"str"})[previous.classId]||"con";
 character.stats[stat]=Math.min(20,Number(character.stats[stat]||10)+1);
 character.fate=character.maxFate;
 character.ngPlusLegacy={cycle:Math.max(1,Math.floor(Number(cycle)||1)),stat,bonus:1};
 return {character,stat,cycle:character.ngPlusLegacy.cycle};
}
function sectorCommandFrontStatus(def){
 const c=typeof ensureContinuityState==="function"?ensureContinuityState():null,d=typeof ensureCampaignDirectorState==="function"?ensureCampaignDirectorState():{};
 const x=c?.districts?.[def.district]||{},e=(GAME.world?.investigation?.evidence||[]).length;let n=50;
 if(def.id==="underhive")n=Number(x.stability??50)*.45+Number(x.security??50)*.35+Number(d.morale??50)*.2;
 if(def.id==="forge")n=Number(x.stability??50)*.4+Number(d.supplies??50)*.4+Number(GAME.character?.reputation?.Mechanicus??0)*.2+10;
 if(def.id==="archives")n=Math.min(100,25+e*5+Number(d.order??50)*.55);
 if(def.id==="warp")n=100-Math.min(100,Number(x.warpRisk??35)*.7+Number(d.threat??22)*.3);
 return Math.max(0,Math.min(100,Math.round(n)));
}
function updateSectorAchievements(){
 const s=ensureSectorCommandState(),fresh=[];for(const a of SECTOR_ACHIEVEMENTS){let ok=false;try{ok=Boolean(a.test());}catch(_){}if(ok&&!s.achievements[a.id]){s.achievements[a.id]={day:GAME.world.day||1,time:typeof timeString==="function"?timeString():"--:--"};fresh.push(a);}}
 for(const a of fresh){if(typeof addSystem==="function")addSystem("АРХИВ ДОСТИЖЕНИЙ",`Получено достижение: ${a.name}. ${a.desc}`);if(typeof campaignDirectorLog==="function")campaignDirectorLog(`Достижение получено: ${a.name}`,"achievement",{achievementId:a.id});}return fresh;
}
function scheduleSectorFieldEvent(){
 const s=ensureSectorCommandState();if(s.pendingEventId||s.lastEventDay===(GAME.world.day||1)||typeof RNG==="undefined"||!RNG.chance(.42))return false;
 const used=new Set(s.eventHistory.map(x=>x.id)),pool=SECTOR_FIELD_EVENTS.filter(x=>!used.has(x.id));const event=RNG.pick(pool.length?pool:SECTOR_FIELD_EVENTS);s.pendingEventId=event.id;s.lastEventDay=GAME.world.day||1;
 if(typeof addSystem==="function")addSystem("СИГНАЛ ПОЛЕВОГО СОБЫТИЯ",`${event.title}. Открой «Стратегическое командование», чтобы рассмотреть донесение.`);return true;
}
function resolveSectorFieldEvent(eventId,choiceId){
 const s=ensureSectorCommandState(),event=SECTOR_FIELD_EVENTS.find(x=>x.id===eventId),choice=event?.choices.find(x=>x.id===choiceId);
 if(!event||!choice||s.pendingEventId!==eventId)return{ok:false,message:"Донесение уже закрыто или выбранный протокол не найден."};
 let success=true;if(choice.stat){const r=typeof checkStat==="function"?checkStat(choice.stat,choice.dc,{label:`ПОЛЕВОЕ СОБЫБТИЕ: ${event.title}`}):null;success=Boolean(r&&["success","critical"].includes(r.result));if(r&&typeof addRoll==="function"&&typeof formatRoll==="function")addRoll(formatRoll(r),typeof rollClass==="function"?rollClass(r.result):"");}
 const adjust=(key,n,why)=>{if(typeof campaignDirectorAdjust==="function")campaignDirectorAdjust(key,n,why,`field:${eventId}:${choiceId}:${key}`);};
 const effects={isolate:()=>{adjust("threat",-2,"вокс-канал изолирован");adjust("supplies",-1,"работы по изоляции");},shelter:()=>{adjust("morale",2,"эвакуируемым предоставлено укрытие");adjust("supplies",-2,"временный пункт укрытия");},ration:()=>{adjust("supplies",2,"введён временный учёт");adjust("morale",-1,"ограничение выдачи материалов");},support:()=>{adjust("supplies",-1,"запрошена помощь гарнизона");adjust("morale",1,"гарнизон ответил на запрос");},shutdown:()=>{adjust("threat",-1,"сервисный узел отключён");adjust("supplies",-1,"сервис временно недоступен");},cordon:()=>{adjust("threat",-1,"участок ограждён");adjust("order",1,"наблюдение внесено в журнал");}};
 if(choice.effect)effects[choice.effect]?.();
 if(choice.stat){if(success){if(eventId==="vox"||eventId==="mark")GAME.world.clues=(GAME.world.clues||0)+1;if(eventId==="refugees"){adjust("morale",3,"эвакуация прошла организованно");adjust("order",1,"маршрут сопровождения учтён");}if(eventId==="ledger"){adjust("supplies",3,"ведомость сверена");adjust("order",2,"цепочка учёта укреплена");}if(eventId==="patrol")adjust("morale",2,"патрулю оказана помощь");if(eventId==="machine"){adjust("order",1,"диагностика оформлена");adjust("supplies",1,"сбой локализован");}}else adjust("threat",1,"полевое донесение разрешено с осложнениями");}
 const message=success?"Протокол выполнен. Результат внесён в оперативный журнал; неизвестные причины не считаются установленными.":"Проверка не удалась. Донесение закрыто с осложнениями; неподтверждённые версии не внесены в досье как факты.";
 s.eventHistory.push({id:eventId,choiceId,day:GAME.world.day||1,time:typeof timeString==="function"?timeString():"--:--",success});if(s.eventHistory.length>30)s.eventHistory.shift();s.pendingEventId=null;
 if(typeof continuityRecordEvent==="function")continuityRecordEvent("field-event",event.title,message,{eventId,choiceId,success});if(typeof addSystem==="function")addSystem(`ПОЛЕВОЕ СОБЫТИЕ · ${event.title}`,message);updateSectorAchievements();if(typeof saveGameSilent==="function")saveGameSilent();if(typeof renderAll==="function")renderAll();return{ok:true,success,message};
}
function renderSectorCommandPanel(){
 const s=ensureSectorCommandState();updateSectorAchievements();
 const fronts=SECTOR_FRONT_DEFS.map(f=>{const n=sectorCommandFrontStatus(f),label=n>=75?"УСТОЙЧИВО":n>=45?"ПЕРЕМЕННО":"ТРЕБУЕТ ВНИМАНИЯ";return`<article class="sector-front-card"><div class="sector-front-head"><span>${f.icon}</span><div><b>${f.name}</b><small>${label}</small></div><strong>${n}</strong></div><div class="sector-front-meter"><i style="width:${n}%"></i></div><p>${f.note}</p></article>`;}).join("");
 const event=SECTOR_FIELD_EVENTS.find(x=>x.id===s.pendingEventId),eventUI=event?`<article class="sector-event-card"><small>${event.icon} · НЕОБХОДИМО РЕШЕНИЕ</small><h3>${event.title}</h3><p>${event.text}</p><div class="sector-event-actions">${event.choices.map(c=>`<button class="secondary-btn" data-sector-event="${event.id}|${c.id}"><b>${c.label}</b><small>${c.stat?`${c.stat.toUpperCase()} · DC ${c.dc}`:"БЕЗ ПРОВЕРКИ"}</small></button>`).join("")}</div></article>`:`<div class="sector-event-empty">Нет неразобранных донесений. Новые сигналы могут поступать по мере течения времени.</div>`;
 const unlocked=SECTOR_ACHIEVEMENTS.filter(a=>s.achievements[a.id]);const awards=SECTOR_ACHIEVEMENTS.map(a=>{const yes=Boolean(s.achievements[a.id]);return`<article class="sector-achievement ${yes?"earned":"locked"}"><span>${yes?"✠":"◇"}</span><div><b>${a.name}</b><small>${a.desc}</small></div><em>${yes?"ЗАПИСАНО":"НЕ ПОЛУЧЕНО"}</em></article>`;}).join("");
 const history=s.eventHistory.slice(-4).reverse().map(x=>`<div class="sector-log-line"><small>Д${x.day} · ${x.time}</small><span>${SECTOR_FIELD_EVENTS.find(e=>e.id===x.id)?.title||x.id} — ${x.success?"успешно":"с осложнениями"}</span></div>`).join("");
 return`<section class="panel sector-command-panel"><div class="panel-head"><span>СТРАТЕГИЧЕСКОЕ КОМАНДОВАНИЕ</span><span>СЕКТОР IX</span></div><div class="panel-body"><p class="exp-intro">Сводка строится по известным последствиям и не даёт командованию всеведения. Показатели — игровые абстракции, а не официальные сведения лора.</p><div class="sector-front-grid">${fronts}</div><div class="section-title">ПОЛЕВЫЕ ДОНЕСЕНИЯ</div>${eventUI}<div class="section-title">АРХИВ ДОСТИЖЕНИЙ · ${unlocked.length}/${SECTOR_ACHIEVEMENTS.length}</div><div class="sector-achievement-grid">${awards}</div>${history?`<div class="section-title">ПОСЛЕДНИЕ ЗАПИСИ</div><div class="sector-event-log">${history}</div>`:""}<div class="footer-note">Случайные события не подменяют сюжетные улики и не назначают виновных. Все решения локальны и входят в сохранение.</div></div></section>${typeof renderLivingSectorPanel==="function"?renderLivingSectorPanel():""}`;
}
let _sectorCommandBound=false;function bindSectorCommandEvents(){if(_sectorCommandBound||typeof Bus==="undefined"||typeof Bus.on!=="function")return;_sectorCommandBound=true;Bus.on("time_advanced",e=>{const s=ensureSectorCommandState();s.elapsedMinutes+=Math.max(0,Math.floor(Number(e?.minutes)||0));if(s.elapsedMinutes>=480){s.elapsedMinutes%=480;scheduleSectorFieldEvent();}updateSectorAchievements();});for(const name of ["evidence_discovered","quest_completed","combat_ended","choice_made","scene_entered"])Bus.on(name,()=>updateSectorAchievements());}
bindSectorCommandEvents();function initSectorCommand(){const s=ensureSectorCommandState();updateSectorAchievements();return s;}
