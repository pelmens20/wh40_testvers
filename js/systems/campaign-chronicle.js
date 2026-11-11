/* ============================================================
   CAMPAIGN CHRONICLE — Release 10.0
   Persistent field archive: bestiary, campaign events, weather
   record, faction shifts and companion milestones. Offline only.
   ============================================================ */
const CHRONICLE_WEATHER = [
  {id:"ash",name:"Пеплопад",icon:"☁",desc:"Пепел снижает видимость и оседает на оптике."},
  {id:"haze",name:"Промышленный смог",icon:"▧",desc:"Пар и выхлопы скрывают дальние проходы."},
  {id:"rain",name:"Кислотный дождь",icon:"☂",desc:"Осадки опасны для открытой электроники и незащищённых поверхностей."},
  {id:"blackout",name:"Аварийное затемнение",icon:"◐",desc:"Освещение работает отдельными секциями."},
  {id:"static",name:"Электромагнитные помехи",icon:"⌁",desc:"Ауспик выдаёт нестабильные показания."},
  {id:"clear",name:"Штатная атмосфера",icon:"◎",desc:"Условия наблюдения близки к нормальным."}
];
function ensureCampaignChronicle(){
  if(!GAME.world||typeof GAME.world!=="object")GAME.world={};
  let s=GAME.world.campaignChronicle;
  if(!s||typeof s!=="object"||Array.isArray(s))s={version:1,events:[],bestiary:{},factionLedger:[],weatherSeen:{},companionMilestones:[],combatSerial:0,lastCombatKey:"",createdAt:Date.now()};
  s.version=1;
  s.events=Array.isArray(s.events)?s.events.filter(x=>x&&typeof x.title==="string").slice(-100):[];
  s.bestiary=s.bestiary&&typeof s.bestiary==="object"&&!Array.isArray(s.bestiary)?s.bestiary:{};
  s.factionLedger=Array.isArray(s.factionLedger)?s.factionLedger.slice(-50):[];
  s.weatherSeen=s.weatherSeen&&typeof s.weatherSeen==="object"?s.weatherSeen:{};
  s.companionMilestones=Array.isArray(s.companionMilestones)?s.companionMilestones.slice(-30):[];
  s.combatSerial=Math.max(0,Math.floor(Number(s.combatSerial)||0));
  s.lastCombatKey=String(s.lastCombatKey||"");
  GAME.world.campaignChronicle=s;return s;
}
function chronicleRecord(type,title,detail="",extra={}){
  const s=ensureCampaignChronicle();
  s.events.push({type:String(type||"record"),title:String(title||"Запись") .slice(0,100),detail:String(detail||"").slice(0,360),day:Math.max(1,Number(GAME.world?.day)||1),hour:Math.max(0,Number(GAME.world?.hour)||0),location:String(GAME.character?.location||GAME.world?.current||"Неизвестно"),...extra});
  if(s.events.length>100)s.events.splice(0,s.events.length-100);
}
function chronicleEnemyLabel(type){
  const raw=String(type||"unknown");
  const def=typeof ENEMIES!=="undefined"?ENEMIES[raw]:null;
  return String(def?.name||def?.title||raw.replace(/[_-]/g," ")).slice(0,80);
}
function chronicleRegisterEncounter(payload={}){
  const s=ensureCampaignChronicle();
  const enemies=Array.isArray(payload.enemies)?payload.enemies:[];
  s.combatSerial++;
  enemies.forEach(type=>{const id=String(type||"unknown");const old=s.bestiary[id]||{id,name:chronicleEnemyLabel(id),encounters:0,defeated:0,lastSeenDay:0};old.encounters++;old.lastSeenDay=Math.max(1,Number(GAME.world?.day)||1);s.bestiary[id]=old;});
  chronicleRecord("combat","Столкновение №"+s.combatSerial,`Зафиксированы противники: ${enemies.map(chronicleEnemyLabel).join(", ")||"состав не указан"}.`,{enemyTypes:enemies.slice(0,12)});
}
function chronicleRegisterKill(payload={}){
  const s=ensureCampaignChronicle();const id=String(payload.enemy||"unknown");
  const entry=s.bestiary[id]||(s.bestiary[id]={id,name:chronicleEnemyLabel(id),encounters:0,defeated:0,lastSeenDay:Math.max(1,Number(GAME.world?.day)||1)});
  entry.defeated=Math.max(0,Number(entry.defeated)||0)+1;
  chronicleRecord("victory",`Подтверждено уничтожение: ${entry.name}`,`Запись о нейтрализации угрозы внесена в бестиарий. Полученный опыт: ${Math.max(0,Number(payload.xp)||0)}.`);
}
function chronicleRegisterFaction(payload={}){
  const s=ensureCampaignChronicle();s.factionLedger.push({faction:String(payload.faction||"Неизвестное ведомство"),delta:Number(payload.delta)||0,total:Number(payload.total)||0,day:Math.max(1,Number(GAME.world?.day)||1)});if(s.factionLedger.length>50)s.factionLedger.shift();
  chronicleRecord("diplomacy",`Изменилось отношение: ${payload.faction||"ведомство"}`,`Изменение ${Number(payload.delta)>=0?"+":""}${Number(payload.delta)||0}; текущее значение ${Number(payload.total)||0}.`);
}
function chronicleWeather(location=GAME.character?.location){
  const day=Math.max(1,Number(GAME.world?.day)||1),hour=Math.max(0,Number(GAME.world?.hour)||0);
  const seed=[...String(location||"sector")].reduce((n,c)=>n+c.charCodeAt(0),day*17+hour*3);
  const item=CHRONICLE_WEATHER[seed%CHRONICLE_WEATHER.length];
  const s=ensureCampaignChronicle(),weatherKey=`${day}|${location||"sector"}`;
  if(s.weatherSeen[weatherKey]!==item.id)s.weatherSeen[weatherKey]=item.id;
  return {...item,period:hour<6||hour>=20?"Ночная смена":hour<12?"Утренняя смена":hour<18?"Дневная смена":"Вечерняя смена"};
}
function chronicleRecordCompanionMilestones(){
  const s=ensureCampaignChronicle();
  if(typeof ensureCompanionBondState!=="function")return;
  const bonds=ensureCompanionBondState();
  for(const c of (GAME.companions||[])){
    const r=bonds.records?.[c.id];if(!r)continue;
    const tier=r.trust>=80?"Доверие":r.trust<=20?"Недоверие":null;
    if(!tier)continue;
    const key=`${c.id}:${tier}`;
    if(s.companionMilestones.includes(key))continue;
    s.companionMilestones.push(key);
    chronicleRecord("companion",`${tier}: ${c.name}`,`Отношения достигли значимого уровня (${r.trust}/100).`,{companionId:c.id});
  }
}
function renderCampaignChronicle(){
  const s=ensureCampaignChronicle(),weather=chronicleWeather(),enemies=Object.values(s.bestiary).sort((a,b)=>(b.encounters-a.encounters)||a.name.localeCompare(b.name));
  const events=s.events.slice(-18).reverse();
  const districts=typeof ensureLivingSectorState==="function"?ensureLivingSectorState().districts:{};
  const districtRows=Object.entries(districts).map(([id,d])=>`<div class="chronicle-district"><b>${esc((typeof LIVING_SECTOR_DEFS!=="undefined"?LIVING_SECTOR_DEFS.find(x=>x.id===id)?.name:null)||id)}</b><span>Стабильность ${d.stability} · Безопасность ${d.security} · Риск Варпа ${d.warpRisk}</span></div>`).join("");
  const enemyRows=enemies.map(e=>`<article class="chronicle-enemy"><div><b>${esc(e.name)}</b><small>${esc(e.id)}</small></div><span>Встречи: <b>${e.encounters}</b><br>Победы: <b>${e.defeated}</b></span></article>`).join("");
  const eventRows=events.map(e=>`<article class="chronicle-event chronicle-${esc(e.type)}"><small>ДЕНЬ ${e.day} · ${String(e.hour).padStart(2,"0")}:00 · ${esc(e.location)}</small><b>${esc(e.title)}</b><p>${esc(e.detail)}</p></article>`).join("");
  const factions=s.factionLedger.slice(-8).reverse().map(x=>`<div class="chronicle-faction"><b>${esc(x.faction)}</b><span>${x.delta>=0?"+":""}${x.delta} → ${x.total} · день ${x.day}</span></div>`).join("");
  return `<section class="panel campaign-chronicle"><div class="panel-head"><span>ЛЕТОПИСЬ СЕКТОРА · АРХИВ КАМПАНИИ</span><span>ЗАПИСЕЙ ${s.events.length}</span></div><div class="panel-body"><div class="chronicle-weather"><div class="chronicle-weather-icon">${weather.icon}</div><div><small>${esc(weather.period)} · ${esc(GAME.character?.location||"Сектор IX")}</small><h2>${esc(weather.name)}</h2><p>${esc(weather.desc)}</p></div></div><div class="chronicle-stats"><div><b>${s.combatSerial}</b><small>СТОЛКНОВЕНИЙ</small></div><div><b>${enemies.length}</b><small>ТИПОВ ПРОТИВНИКА</small></div><div><b>${s.factionLedger.length}</b><small>СДВИГОВ ОТНОШЕНИЙ</small></div><div><b>${s.events.length}</b><small>ЗАПИСЕЙ ХРОНИКИ</small></div></div><h2 class="chronicle-section-title">СОСТОЯНИЕ ТЕАТРА ВОЕННЫХ ДЕЙСТВИЙ</h2><div class="chronicle-district-grid">${districtRows||"<p>Данные районов пока недоступны.</p>"}</div><h2 class="chronicle-section-title">БЕСТИАРИЙ УГРОЗ</h2><p class="chronicle-note">Записи появляются только после фактической встречи. Количество уничтоженных противников не включает предположительные или не подтверждённые потери.</p><div class="chronicle-enemy-list">${enemyRows||"<p class='chronicle-empty'>Встречи с противником ещё не зарегистрированы.</p>"}</div><h2 class="chronicle-section-title">ИЗМЕНЕНИЯ ОТНОШЕНИЙ ВЕДОМСТВ</h2><div class="chronicle-ledger">${factions||"<p class='chronicle-empty'>Изменений пока нет.</p>"}</div><h2 class="chronicle-section-title">ПОСЛЕДНИЕ СОБЫТИЯ</h2><div class="chronicle-event-list">${eventRows||"<p class='chronicle-empty'>Хроника начнёт заполняться по мере прохождения кампании.</p>"}</div><p class="chronicle-footnote">Архив является внутриигровой записью событий кампании. Он не раскрывает скрытые сведения, которых оперативник не обнаружил, и не подменяет канонические источники Warhammer 40,000.</p></div></section>`;
}
if(typeof Bus!=="undefined"&&Bus.on){
  Bus.on("combat_started",chronicleRegisterEncounter);
  Bus.on("enemy_killed",chronicleRegisterKill);
  Bus.on("reputation_changed",chronicleRegisterFaction);
  Bus.on("choice_made",e=>chronicleRecord("decision","Решение принято",String(e?.choice?.text||e?.choice?.label||e?.choice||"Записан выбор в сюжетной сцене.")));
  Bus.on("evidence_discovered",e=>chronicleRecord("evidence",`Получена улика: ${e?.title||e?.id||"неизвестно"}`,"Материал внесён в досье расследования."));
  Bus.on("quest_completed",e=>chronicleRecord("order","Приказ исполнен",`Задание ${e?.questId||"без идентификатора"} завершено.`));
  Bus.on("location_changed",e=>chronicleRecord("movement","Смена местоположения",`${e?.from||"Неизвестно"} → ${e?.to||"Неизвестно"}.`));
  Bus.on("time_advanced",()=>chronicleRecordCompanionMilestones());
}
