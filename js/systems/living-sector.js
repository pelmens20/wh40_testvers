/* LIVING SECTOR — deterministic local simulation of Sector IX. No AI/network. */
const LIVING_SECTOR_DEFS = [
  {id:"docks",name:"Доки Навигатор",continuity:"docks",focus:"Логистика и эвакуация",base:58},
  {id:"sectorIX",name:"Нижние ярусы сектора IX",continuity:"sectorIX",focus:"Безопасность и население",base:35},
  {id:"techChapel",name:"Техно-капелла",continuity:"techChapel",focus:"Ремонт и машинные узлы",base:62},
  {id:"archives",name:"Архивный контур",continuity:"archives",focus:"Документы и связь",base:70},
  {id:"catacombs",name:"Катакомбы",continuity:"catacombs",focus:"Сдерживание аномалий",base:24},
  {id:"newHive",name:"Новый улей",continuity:"newHive",focus:"Переселение и снабжение",base:50}
];
const LIVING_SECTOR_ACTIONS = {
  secure:{label:"Укрепить патрули",cost:2,field:"security",delta:5,other:"stability",otherDelta:1,rep:"Militarum",repDelta:1,desc:"Патрульные маршруты усилены; часть припасов направлена гарнизону."},
  repair:{label:"Восстановить инфраструктуру",cost:3,field:"stability",delta:6,other:"security",otherDelta:1,rep:"Mechanicus",repDelta:1,desc:"Ремонтные бригады получили материалы и доступ к узлам."},
  relief:{label:"Организовать помощь жителям",cost:3,field:"stability",delta:7,other:"security",otherDelta:-1,rep:"PDF",repDelta:1,desc:"Ресурсы направлены на укрытие, воду и эвакуационные маршруты."},
  contain:{label:"Сдержать опасную зону",cost:2,field:"warpRisk",delta:-6,other:"security",otherDelta:2,rep:"Inquisition",repDelta:1,desc:"Периметр изолирован. Природа угрозы не считается установленной."}
};
function ensureLivingSectorState(){
  if(!GAME.world||typeof GAME.world!=="object")GAME.world={};
  let s=GAME.world.livingSector;
  if(!s||typeof s!=="object"||Array.isArray(s))s={version:2,stock:18,lastTickDay:1,lastTickHour:0,history:[],districts:{},pendingIncident:null,incidentCooldowns:{},incidentHistory:[]};
  s.version=2;s.stock=Math.max(0,Math.min(100,Math.floor(Number(s.stock??18)||0)));
  s.lastTickDay=Math.max(1,Math.floor(Number(s.lastTickDay)||1));s.lastTickHour=Math.max(0,Math.min(23,Math.floor(Number(s.lastTickHour)||0)));
  s.history=Array.isArray(s.history)?s.history.filter(x=>x&&typeof x.text==="string").slice(-40):[];
  s.pendingIncident=s.pendingIncident&&typeof s.pendingIncident==="object"&&!Array.isArray(s.pendingIncident)?s.pendingIncident:null;
  s.incidentCooldowns=s.incidentCooldowns&&typeof s.incidentCooldowns==="object"&&!Array.isArray(s.incidentCooldowns)?s.incidentCooldowns:{};
  s.incidentHistory=Array.isArray(s.incidentHistory)?s.incidentHistory.filter(x=>x&&typeof x.id==="string").slice(-30):[];
  if(!s.districts||typeof s.districts!=="object"||Array.isArray(s.districts))s.districts={};
  const c=typeof ensureContinuityState==="function"?ensureContinuityState():null;
  for(const d of LIVING_SECTOR_DEFS){const old=s.districts[d.id]||{},base=c?.districts?.[d.continuity]||{};s.districts[d.id]={stability:clampSector(old.stability??base.stability??d.base),security:clampSector(old.security??base.security??d.base),warpRisk:clampSector(old.warpRisk??base.warpRisk??35),population:clampSector(old.population??(d.id==="catacombs"?15:65)),supply:clampSector(old.supply??55),influence:old.influence&&typeof old.influence==="object"?old.influence:{}};}
  GAME.world.livingSector=s;return s;
}
function clampSector(v){return Math.max(0,Math.min(100,Math.round(Number(v)||0)));}
function livingSectorLog(text,type="system"){const s=ensureLivingSectorState();s.history.push({text:String(text).slice(0,300),type,day:GAME.world.day||1,time:typeof timeString==="function"?timeString():"--:--"});if(s.history.length>40)s.history.shift();}
const LIVING_SECTOR_INCIDENTS = [
  {id:"supply-shortage",district:"newHive",title:"Срыв продовольственного конвоя",text:"В Новый улей не прибыл очередной транспорт с пайками и водой. Причина задержки не установлена; население требует немедленных мер.",condition:d=>d.supply<=25,choices:[
    {id:"ration",label:"Ввести временное нормирование",cost:0,stock:1,stability:-2,supply:8,population:-1,rep:"PDF",repDelta:1,result:"Выдача пайков упорядочена. Напряжение сохраняется, но резервы распределены точнее."},
    {id:"convoy",label:"Направить резервный транспорт",cost:3,stock:0,stability:3,supply:12,population:1,rep:"Militarum",repDelta:1,result:"Резервный конвой доставил припасы под охраной. Общий запас сектора уменьшился."}
  ]},
  {id:"security-collapse",district:"sectorIX",title:"Провал патрульной сети",text:"Несколько маршрутов Нижних ярусов остались без регулярного дозора. Донесения противоречивы; подтверждённой единой причины нет.",condition:d=>d.security<=20,choices:[
    {id:"patrol",label:"Усилить патрули гарнизоном",cost:2,stock:0,security:12,stability:2,rep:"Militarum",repDelta:1,result:"Патрульные маршруты восстановлены. Гарнизон потребовал закрепить снабжение постов."},
    {id:"evacuate",label:"Эвакуировать уязвимые кварталы",cost:1,stock:0,security:3,stability:5,population:-4,rep:"PDF",repDelta:2,result:"Жители выведены из наиболее опасных кварталов. Район потерял часть населения, но стал устойчивее."}
  ]},
  {id:"warp-breach",district:"catacombs",title:"Нарушение периметра катакомб",text:"Дозор сообщил о нарушении герметичного периметра. Природа угрозы пока не установлена; классификация до проверки запрещена.",condition:d=>d.warpRisk>=78,choices:[
    {id:"cordon",label:"Установить внешний кордон",cost:2,stock:0,warpRisk:-12,security:5,rep:"Inquisition",repDelta:1,result:"Внешний кордон установлен. Доступ ограничен до получения проверенных сведений."},
    {id:"repair",label:"Укрепить шлюзы и вентиляцию",cost:3,stock:0,warpRisk:-8,stability:3,rep:"Mechanicus",repDelta:1,result:"Технические бригады восстановили часть защитных узлов. Риск снижен, но не устранён."}
  ]},
  {id:"infrastructure-failure",district:"techChapel",title:"Отказ машинных узлов",text:"Техно-капелла сообщает о нестабильной работе распределительных узлов. Без ремонта перебои затронут соседние районы.",condition:d=>d.stability<=22||d.supply<=18,choices:[
    {id:"repair",label:"Выделить ремонтный резерв",cost:3,stock:0,stability:10,supply:5,security:2,rep:"Mechanicus",repDelta:2,result:"Ремонтная смена восстановила часть инфраструктуры. Машинные узлы остаются под наблюдением."},
    {id:"isolate",label:"Изолировать повреждённый контур",cost:1,stock:0,stability:2,security:4,warpRisk:-2,rep:"Inquisition",repDelta:1,result:"Повреждённый контур изолирован. Перебои локализованы ценой снижения доступной мощности."}
  ]}
];
function scheduleLivingSectorIncident(){
  const s=ensureLivingSectorState();if(s.pendingIncident)return null;
  const day=Math.max(1,Number(GAME.world.day)||1);
  for(const def of LIVING_SECTOR_INCIDENTS){
    const last=Number(s.incidentCooldowns[def.district])||0;if(day-last<3)continue;
    const district=s.districts[def.district];if(!district||!def.condition(district))continue;
    s.pendingIncident={id:def.id,district:def.district,createdDay:day};
    s.incidentCooldowns[def.district]=day;
    livingSectorLog(`Кризисное донесение: ${def.title}. Требуется распоряжение.`,"incident");
    if(typeof addSystem==="function")addSystem("СРОЧНОЕ ДОНЕСЕНИЕ СЕКТОРА",`${def.title}. В стратегическом командовании ожидает решение.`);
    return def;
  }
  return null;
}
function resolveLivingSectorIncident(choiceId){
  const s=ensureLivingSectorState(),pending=s.pendingIncident;
  if(!pending)return{ok:false,message:"Нет ожидающих кризисных донесений."};
  if(["combat","death","dead","corruption-end"].includes(GAME.mode))return{ok:false,message:"Стратегическое решение нельзя принять в текущем состоянии."};
  const incident=LIVING_SECTOR_INCIDENTS.find(x=>x.id===pending.id),choice=incident?.choices.find(x=>x.id===choiceId),district=s.districts[pending.district];
  if(!incident||!choice||!district){s.pendingIncident=null;return{ok:false,message:"Донесение повреждено и снято с рассмотрения."};}
  const cost=Math.max(0,Number(choice.cost)||0);if(s.stock<cost)return{ok:false,message:`Недостаточно резерва сектора: требуется ${cost}, доступно ${s.stock}.`};
  s.stock=clampSector(s.stock-cost+(Number(choice.stock)||0));
  for(const key of ["stability","security","warpRisk","supply","population"]){if(Number.isFinite(choice[key]))district[key]=clampSector(district[key]+choice[key]);}
  if(choice.rep&&typeof changeRep==="function")changeRep(choice.rep,Number(choice.repDelta)||0);
  const record={id:incident.id,district:incident.district,choice:choice.id,day:Math.max(1,Number(GAME.world.day)||1),text:choice.result};
  s.incidentHistory.push(record);if(s.incidentHistory.length>30)s.incidentHistory.shift();s.pendingIncident=null;
  livingSectorLog(`${incident.title}: ${choice.result}`,"incident-resolved");
  if(typeof continuityRecordEvent==="function")continuityRecordEvent("sector-crisis",incident.title,choice.result,{incidentId:incident.id,choiceId:choice.id,districtId:incident.district});
  if(typeof saveGameSilent==="function")saveGameSilent();if(typeof renderAll==="function")renderAll();
  return{ok:true,message:choice.result};
}

function livingSectorTick(){
  const s=ensureLivingSectorState(),day=Math.max(1,Number(GAME.world.day)||1),hour=Math.max(0,Number(GAME.world.hour)||0);
  const elapsed=(day-s.lastTickDay)*24+(hour-s.lastTickHour);if(elapsed<6)return false;
  const ticks=Math.min(8,Math.floor(elapsed/6));
  for(let t=0;t<ticks;t++){
    const d=s.districts;
    for(const item of LIVING_SECTOR_DEFS){const x=d[item.id];x.supply=clampSector(x.supply-(s.stock<=5?2:1));if(x.supply<25)x.stability=clampSector(x.stability-1);if(x.security<20)x.stability=clampSector(x.stability-1);if(x.warpRisk>70&&item.id!=="catacombs")x.security=clampSector(x.security-1);}
    s.stock=clampSector(s.stock-(typeof getCampaignMode==="function"&&getCampaignMode()==="penitent"?2:1));
    if((GAME.world.day||1)%3===0&&s.stock>=3){s.stock-=2;d.docks.supply=clampSector(d.docks.supply+2);d.newHive.supply=clampSector(d.newHive.supply+2);}
  }
  s.lastTickDay=day;s.lastTickHour=hour;
  if(ticks){livingSectorLog(`Прошло ${ticks*6} часов: логистика и состояние районов обновлены.` ,"tick");scheduleLivingSectorIncident();}
  return ticks>0;
}
function applyLivingSectorAction(districtId,actionId){
  const s=ensureLivingSectorState(),d=s.districts[districtId],a=LIVING_SECTOR_ACTIONS[actionId];
  if(!d||!a)return{ok:false,message:"Район или распоряжение не найдено."};
  if(GAME.mode==="combat"||GAME.mode==="death"||GAME.mode==="dead")return{ok:false,message:"Стратегические распоряжения недоступны во время боя или критического состояния."};
  if(s.stock<a.cost)return{ok:false,message:`Недостаточно общего резерва: требуется ${a.cost}, доступно ${s.stock}.`};
  s.stock-=a.cost;d[a.field]=clampSector(d[a.field]+a.delta);if(actionId==="relief")d.population=clampSector(d.population+2);if(a.other)d[a.other]=clampSector(d[a.other]+a.otherDelta);d.supply=clampSector(d.supply-1);
  const c=typeof ensureContinuityState==="function"?ensureContinuityState():null;const mirror=c?.districts?.[LIVING_SECTOR_DEFS.find(x=>x.id===districtId)?.continuity];if(mirror){mirror[a.field]=clampSector((Number(mirror[a.field])||0)+a.delta);if(a.other)mirror[a.other]=clampSector((Number(mirror[a.other])||0)+a.otherDelta);}
  if(typeof changeRep==="function")changeRep(a.rep,a.repDelta);
  livingSectorLog(`${LIVING_SECTOR_DEFS.find(x=>x.id===districtId).name}: ${a.label}. ${a.desc}`,"order");
  if(typeof continuityRecordEvent==="function")continuityRecordEvent("sector-order",a.label,a.desc,{districtId,actionId});
  if(typeof saveGameSilent==="function")saveGameSilent();if(typeof renderAll==="function")renderAll();return{ok:true,message:a.desc};
}
function renderLivingSectorPanel(){
 const s=ensureLivingSectorState();livingSectorTick();
 const cards=LIVING_SECTOR_DEFS.map(def=>{const d=s.districts[def.id],risk=d.warpRisk>=70?"ВЫСОКИЙ":d.warpRisk>=40?"ПОВЫШЕННЫЙ":"УПРАВЛЯЕМЫЙ";return `<article class="exp-card"><div class="exp-card-head"><span class="exp-icon">⌖</span><div><h3>${esc(def.name)}</h3><small>${esc(def.focus)} · РИСК: ${risk}</small></div></div><div class="small-row"><span>СТАБИЛЬНОСТЬ</span><b>${d.stability}/100</b></div><div class="progress"><i style="width:${d.stability}%"></i></div><div class="small-row"><span>БЕЗОПАСНОСТЬ</span><b>${d.security}/100</b></div><div class="progress"><i style="width:${d.security}%"></i></div><div class="small-row"><span>НАСЕЛЕНИЕ / СНАБЖЕНИЕ / РИСК ВАРПА</span><b>${d.population} / ${d.supply} / ${d.warpRisk}</b></div><div class="exp-action-grid">${Object.entries(LIVING_SECTOR_ACTIONS).map(([id,a])=>`<button class="secondary-btn" data-sector-order="${def.id}|${id}" ${s.stock<a.cost?"disabled":""}><b>${a.label}</b><small>Резерв: ${a.cost}</small></button>`).join("")}</div></article>`;}).join("");
 const pending=s.pendingIncident,incident=pending?LIVING_SECTOR_INCIDENTS.find(x=>x.id===pending.id):null;
 const incidentUI=incident?`<article class="sector-event-card living-crisis-card"><small>⚠ · СРОЧНОЕ ДОНЕСЕНИЕ · ${esc(LIVING_SECTOR_DEFS.find(x=>x.id===incident.district)?.name||incident.district)}</small><h3>${esc(incident.title)}</h3><p>${esc(incident.text)}</p><div class="sector-event-actions">${incident.choices.map(c=>`<button class="secondary-btn" data-living-crisis="${incident.id}|${c.id}" ${s.stock<(Number(c.cost)||0)?"disabled":""}><b>${esc(c.label)}</b><small>${c.cost?`Резерв: ${c.cost}`:"Без расхода резерва"}</small></button>`).join("")}</div></article>`:`<div class="sector-event-empty">Критических донесений нет. Состояние районов будет пересматриваться по мере течения времени.</div>`;
 const log=s.history.slice(-5).reverse().map(x=>`<div class="sector-log-line"><small>Д${x.day} · ${esc(x.time)}</small><span>${esc(x.text)}</span></div>`).join("");
 return `<section class="panel exp-panel"><div class="panel-head"><span>ЖИВОЙ СЕКТОР · СОСТОЯНИЕ РАЙОНОВ</span><span>ОБЩИЙ РЕЗЕРВ ${s.stock}</span></div><div class="panel-body"><p class="exp-intro">Районы меняются со временем: снабжение расходуется, безопасность и стабильность реагируют на обстановку. Это локальная игровая модель, а не симуляция всего Империума.</p><div class="exp-grid">${cards}</div><div class="section-title">КРИЗИСНЫЕ ДОНЕСЕНИЯ</div>${incidentUI}<div class="section-title">ХРОНИКА РАСПОРЯЖЕНИЙ</div>${log||"<div class='exp-note'>Распоряжения ещё не отдавались.</div>"}</div></section>`;
}
if(typeof Bus!=="undefined"&&Bus.on){Bus.on("time_advanced",()=>livingSectorTick());Bus.on("quest_completed",e=>{const s=ensureLivingSectorState();s.stock=clampSector(s.stock+Math.min(3,Math.floor((Number(e?.credits)||0)/100)));});Bus.on("combat_ended",e=>{if(e?.result==="victory"){const s=ensureLivingSectorState();s.stock=clampSector(s.stock+1);}});}
