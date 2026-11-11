/* ============================================================
   IMPERIAL FRONTIER — Release 8.0
   Deterministic field conditions, tactical orders, post-campaign
   operations and a companion epilogue. Offline; save-migration safe.
   ============================================================ */

const FRONTIER_FIELD_CONDITIONS = {
  clear: { id:"clear", name:"Чистый обзор", icon:"◎", desc:"Видимость штатная. Пыль и дым не мешают прицеливанию.", ranged:0, explore:0 },
  ashfall: { id:"ashfall", name:"Пеплопад", icon:"☁", desc:"Мелкая зола оседает на броне и линзах прицелов.", ranged:-1, explore:-1 },
  haze: { id:"haze", name:"Промышленный смог", icon:"▧", desc:"Силуэты теряются за паром и выхлопом. Дальняя стрельба затруднена.", ranged:-1, explore:0 },
  blackout: { id:"blackout", name:"Аварийное освещение", icon:"◐", desc:"Часть светильников отключена. Контуры видны только в пятнах аварийного света.", ranged:-1, explore:-1 },
  static: { id:"static", name:"Помехи ауспика", icon:"⌁", desc:"Электромагнитные помехи искажает показания сенсоров; физические наблюдения остаются возможны.", ranged:0, explore:-1 },
  still: { id:"still", name:"Герметичная тишина", icon:"◇", desc:"Воздух неподвижен, акустика обманчива. Это осложняет разведку, но не меняет баллистику.", ranged:0, explore:-1 }
};

const FRONTIER_LOCATION_CONDITIONS = {
  "Доки Навигатор":["clear","ashfall","haze","static"],
  "Промзона":["haze","ashfall","blackout","clear"],
  "Архив":["still","blackout","static","clear"],
  "Технический узел":["static","blackout","haze","clear"],
  "Катакомбы":["blackout","still","static","clear"],
  "Новый улей":["ashfall","haze","clear","blackout"]
};

const FRONTIER_WEAPON_AP = {
  "Лазган":0, "Лазпистолет":0, "Штурмовая винтовка":0, "Автомат":0,
  "Болтер":2, "Плазмаган":3, "Осколочная граната":1, "Крак-граната":4,
  "Цепной меч":1, "Силовой меч":3, "Боевой нож":0
};

const FRONTIER_HIT_ZONES = {
  torso:{id:"torso",label:"Корпус",dc:0,damage:0,desc:"Надёжный стандартный выстрел без специальных модификаторов."},
  head:{id:"head",label:"Голова",dc:3,damage:2,desc:"Малая цель: +3 к сложности атаки, +2 урона при попадании."},
  limbs:{id:"limbs",label:"Конечности",dc:1,damage:-1,desc:"Попытка нарушить боеспособность: +1 к сложности, −1 урон; попадание снижает точность следующей атаки цели."}
};

const FRONTIER_COMPANION_ORDERS = {
  balanced:{id:"balanced",label:"Действовать по обстановке",desc:"Спутник выбирает цель по текущей обстановке."},
  focus:{id:"focus",label:"Сосредоточить огонь",desc:"Спутник получает +1 к атаке по выбранной цели."},
  cover:{id:"cover",label:"Прикрыть оперативника",desc:"Спутник отвлекает противника; первая атака врага по оперативнику получает −1."},
  medic:{id:"medic",label:"Медицинская поддержка",desc:"Спутник стабилизирует состояние: до 2 HP раз за раунд, если оперативник ранен."}
};

const POST_CAMPAIGN_OPERATIONS = [
  {
    id:"ash-ledger",title:"Пепельный реестр",location:"Архив",icon:"▤",
    summary:"После завершения основной операции в архивном контуре обнаружена резервная ведомость эвакуационных грузов. Её происхождение не установлено; записи требуют независимой сверки.",
    approaches:[
      {id:"forensics",label:"Сверить подписи и контрольные суммы",stat:"int",dc:13,success:"Две копии совпали по содержанию, но одна была создана позднее указанной даты. Факт изменения временной последовательности зафиксирован; исполнитель не установлен.",fail:"Часть носителя повреждена. Несовпадение отмечено в досье, но вывод о намеренном вмешательстве делать нельзя.",district:"archives",stability:2,supply:1,rep:"Inquisition",repDelta:1},
      {id:"witness",label:"Опросить архивного служителя без обвинений",stat:"cha",dc:12,success:"Служитель подтвердил процедуру внеочередной выдачи носителя. Его слова внесены как свидетельство, а не как доказательство личности распорядителя.",fail:"Служитель отказался подписывать показания. Отказ внесён в протокол и не трактуется как признание.",district:"archives",stability:1,rep:"Administratum",repDelta:1}
    ]
  },
  {
    id:"last-watch",title:"Последний дозор",location:"Доки Навигатор",icon:"⚑",
    summary:"В доках осталась группа портовых рабочих, не попавшая в итоговый список эвакуации. Связь нестабильна, а патрульные маршруты частично перекрыты.",
    approaches:[
      {id:"command",label:"Организовать прикрытый коридор",stat:"cha",dc:13,success:"Коридор открыт силами местного гарнизона. Люди выведены; часть запасов передана дозору для поддержания маршрута.",fail:"Маршрут пришлось сократить. Часть людей выведена, остальные укрыты до следующего окна эвакуации.",district:"docks",security:3,population:2,supply:-1,rep:"Militarum",repDelta:1},
      {id:"recon",label:"Проверить путь самостоятельно",stat:"dex",dc:12,success:"Ты находишь безопасный проход между грузовыми платформами. Рабочие выводятся малыми группами без лишнего шума.",fail:"Путь оказался частично затоплен техническими стоками. Ты отмечаешь обходной маршрут, но эвакуация задерживается.",district:"docks",security:1,stability:1,rep:"PDF",repDelta:1}
    ]
  },
  {
    id:"sealed-signal",title:"Сигнал под печатью",location:"Технический узел",icon:"⌘",
    summary:"Изолированный ретранслятор продолжает выдавать короткий импульс даже после отключения внешнего питания. Источник сигнала и его природа неизвестны.",
    approaches:[
      {id:"isolate",label:"Снять буфер и изолировать узел",stat:"int",dc:14,success:"Локальный буфер скопирован, физический узел изолирован. Полученные данные подтверждают повтор сигнала, но не раскрывают отправителя.",fail:"Буфер частично стёрт при снятии питания. Сам повтор сигнала подтверждён, его источник остаётся неизвестным.",district:"techChapel",warpRisk:-2,stability:2,rep:"Mechanicus",repDelta:1},
      {id:"contain",label:"Выставить кордон и наблюдать",stat:"wil",dc:13,success:"Периметр удержан до завершения наблюдения. Частота импульсов записана; классификация сигнала отложена до экспертизы.",fail:"Помехи сорвали часть наблюдений. Кордон сохранён, но данных недостаточно для классификации.",district:"catacombs",security:2,warpRisk:-3,rep:"Inquisition",repDelta:1}
    ]
  }
];

function ensureImperialFrontierState(){
  if(!GAME.world||typeof GAME.world!=="object")GAME.world={};
  let s=GAME.world.imperialFrontier;
  if(!s||typeof s!=="object"||Array.isArray(s))s={version:1,operations:{},history:[],companionArc:{stage:"locked",choice:null,updatedDay:0},weatherLog:[]};
  s.version=1;
  if(!s.operations||typeof s.operations!=="object"||Array.isArray(s.operations))s.operations={};
  if(!Array.isArray(s.history))s.history=[];s.history=s.history.filter(x=>x&&typeof x.text==="string").slice(-40);
  if(!s.companionArc||typeof s.companionArc!=="object"||Array.isArray(s.companionArc))s.companionArc={stage:"locked",choice:null,updatedDay:0};
  if(!["locked","available","active","complete"].includes(s.companionArc.stage))s.companionArc.stage="locked";
  if(!Array.isArray(s.weatherLog))s.weatherLog=[];s.weatherLog=s.weatherLog.slice(-20);
  GAME.world.imperialFrontier=s;
  return s;
}

function getFrontierCondition(location=GAME.character?.location){
  const day=Math.max(1,Math.floor(Number(GAME.world?.day)||1));
  const key=String(location||"Доки Навигатор");
  const pool=FRONTIER_LOCATION_CONDITIONS[key]||["clear","ashfall","haze"];
  const index=((day-1)+key.split("").reduce((n,c)=>n+c.charCodeAt(0),0))%pool.length;
  return FRONTIER_FIELD_CONDITIONS[pool[index]]||FRONTIER_FIELD_CONDITIONS.clear;
}

function frontierConditionForCombat(){
  const condition=getFrontierCondition();
  const co=GAME.combat;
  if(co){co.fieldCondition=condition.id;co.targetZone=co.targetZone||"torso";co.companionOrder=co.companionOrder||"balanced";co.companionOrderUsedRound=Number(co.companionOrderUsedRound)||0;co.commandCover=Boolean(co.commandCover);}
  return condition;
}

function setCombatHitZone(id){
  const co=GAME.combat;if(!co||GAME.mode!=="combat")return{ok:false,message:"Выбор зоны доступен только во время боя."};
  if(!FRONTIER_HIT_ZONES[id])return{ok:false,message:"Неизвестная зона прицеливания."};
  co.targetZone=id;
  if(typeof renderAll==="function")renderAll();
  return{ok:true,message:`Выбрана зона: ${FRONTIER_HIT_ZONES[id].label}.`};
}

function setCombatCompanionOrder(id){
  const co=GAME.combat;if(!co||GAME.mode!=="combat")return{ok:false,message:"Приказ спутнику доступен только во время боя."};
  if(!FRONTIER_COMPANION_ORDERS[id])return{ok:false,message:"Такой тактический приказ не предусмотрен."};
  if(co.companionOrderUsedRound===co.round)return{ok:false,message:"Приказ на этот раунд уже отдан. Новый приказ можно передать после следующего хода противника."};
  if(!(typeof activeCompanions==="function"?activeCompanions():[]).some(c=>!c.utility))return{ok:false,message:"Нет боевого спутника, способного выполнить приказ."};
  co.companionOrder=id;co.companionOrderUsedRound=co.round;co._commandCoverConsumed=false;
  if(typeof addSystem==="function")addSystem("ТАКТИЧЕСКИЙ ПРИКАЗ",FRONTIER_COMPANION_ORDERS[id].label+". "+FRONTIER_COMPANION_ORDERS[id].desc);
  if(typeof saveGameSilent==="function")saveGameSilent();if(typeof renderAll==="function")renderAll();
  return{ok:true};
}

function getFrontierAttackModifier(slot){
  const c=getFrontierCondition();
  return slot==="ranged"?Number(c.ranged)||0:0;
}

function frontierCompanionDefenceBonus(){const co=GAME.combat;if(!co||co.companionOrder!=="cover"||co.companionOrderUsedRound!==co.round||co._commandCoverConsumed)return 0;co._commandCoverConsumed=true;return 1;}

function frontierApplyCompanionOrder(){
  const co=GAME.combat;if(!co)return;
  const order=co.companionOrder||"balanced";
  if(order==="medic"&&co.companionOrderUsedRound===co.round&&co.lastMedicRound!==co.round&&GAME.character?.hp>0&&GAME.character.hp<GAME.character.maxHp){
    const before=GAME.character.hp;GAME.character.hp=Math.min(GAME.character.maxHp,GAME.character.hp+2+(typeof getImperialSquadBonus === "function" ? getImperialSquadBonus() : 0));co.lastMedicRound=co.round;
    if(GAME.character.hp>before&&typeof addSystem==="function")addSystem("МЕДИЦИНСКАЯ ПОДДЕРЖКА",`Спутник обработал ранение. Восстановлено ${GAME.character.hp-before} HP.`);
  }
}

function renderImperialFrontierPanel(){
  const s=ensureImperialFrontierState();
  const unlocked=Boolean(GAME.world?.flags?.wh15Completed);
  const condition=getFrontierCondition();
  const districtName=typeof LIVING_SECTOR_DEFS!=="undefined"?Object.fromEntries(LIVING_SECTOR_DEFS.map(d=>[d.id,d.name])):{};
  const ops=POST_CAMPAIGN_OPERATIONS.map(op=>{
    const done=s.operations[op.id]?.status==="complete";
    const active=s.activeOperation===op.id;
    const here=GAME.character?.location===op.location;
    const approaches=active?`<div class="frontier-approaches">${op.approaches.map(a=>`<button class="secondary-btn" data-frontier-resolve="${op.id}|${a.id}"><b>${a.label}</b><small>${a.stat.toUpperCase()} · СЛОЖНОСТЬ ${a.dc}</small></button>`).join("")}</div>`:"";
    return `<article class="frontier-operation ${done?"is-complete":""}"><div class="frontier-operation-head"><span>${op.icon}</span><div><h3>${op.title}</h3><small>${op.location.toUpperCase()} · ${done?"ЗАПИСЬ ЗАВЕРШЕНА":here?"ОПЕРАТИВНИК НА МЕСТЕ":"ТРЕБУЕТСЯ ПЕРЕХОД"}</small></div><strong>${done?"✓":"◇"}</strong></div><p>${op.summary}</p>${done?`<div class="frontier-outcome"><b>ИТОГ ДЕЛА</b><p>${esc(s.operations[op.id].text||"Итог сохранён в архиве.")}</p></div>`:active?approaches:`<button class="secondary-btn" data-frontier-start="${op.id}" ${!unlocked||!here?"disabled":""}>ОТКРЫТЬ ДЕЛО</button>`}</article>`;
  }).join("");
  const arc=s.companionArc;
  const lyraKnown=Boolean(GAME.world?.flags?.lyraCompanion||GAME.world?.flags?.lyraStaysFinal||(GAME.companions||[]).some(c=>c.id==="Лира Доминик"));
  const arcUI=(()=>{
    if(!lyraKnown)return `<div class="frontier-locked-note">Личная линия Лиры появится после того, как она станет частью истории оперативника.</div>`;
    if(arc.stage==="locked"||arc.stage==="available")return `<article class="frontier-operation"><div class="frontier-operation-head"><span>✦</span><div><h3>Имена, которые не забыты</h3><small>ЛИЧНОЕ ДЕЛО ЛИРЫ ДОМЕНИК</small></div></div><p>Лира хочет завершить рапорт о своём прежнем отделении. Не все судьбы установлены, и она не готова превращать догадки в официальный вывод.</p><button class="secondary-btn" data-frontier-arc="begin" ${!unlocked?"disabled":""}>НАЧАТЬ ЛИЧНОЕ ДЕЛО</button></article>`;
    if(arc.stage==="active")return `<article class="frontier-operation"><div class="frontier-operation-head"><span>✦</span><div><h3>Имена, которые не забыты</h3><small>ЛИЧНОЕ ДЕЛО · ЭТАП ${arc.step||1}/2</small></div></div><p>${arc.step===1?"В архиве сохранились две версии списка потерь. Лира просит решить, с чего начать проверку.":"Подтверждённые сведения собраны. Теперь нужно решить, как оформить неполный рапорт, не скрывая неизвестные судьбы."}</p><div class="frontier-approaches">${(arc.step===1?[{id:"records",label:"Сверить списки и жетоны"},{id:"witnesses",label:"Опросить оставшихся свидетелей"}]:[{id:"open",label:"Передать открытый рапорт с пробелами"},{id:"sealed",label:"Сохранить копию под печатью Инквизиции"}]).map(x=>`<button class="secondary-btn" data-frontier-arc="${x.id}">${x.label}</button>`).join("")}</div></article>`;
    return `<article class="frontier-operation is-complete"><div class="frontier-operation-head"><span>✦</span><div><h3>Имена, которые не забыты</h3><small>ЛИЧНОЕ ДЕЛО ЗАВЕРШЕНО</small></div><strong>✓</strong></div><p>${esc(arc.text||"Рапорт завершён. Неизвестные судьбы остаются неизвестными.")}</p></article>`;
  })();
  const history=s.history.slice(-6).reverse().map(x=>`<div class="frontier-history-line"><small>ДЕНЬ ${x.day}</small><span>${esc(x.text)}</span></div>`).join("");
  return `<section class="panel frontier-panel"><div class="panel-head"><span>ПЕРИФЕРИЙНЫЙ ТЕАТР · ПОСЛЕ XV ГЛАВЫ</span><span>${unlocked?"ДОПОЛНИТЕЛЬНЫЕ ОПЕРАЦИИ":"АРХИВ ЗАКРЫТ"}</span></div><div class="panel-body"><div class="frontier-weather"><span class="frontier-weather-icon">${condition.icon}</span><div><b>ПОЛЕВЫЕ УСЛОВИЯ · ${esc(condition.name.toUpperCase())}</b><p>${esc(condition.desc)}</p><small>Местность: ${esc(GAME.character?.location||"неизвестна")} · День ${GAME.world?.day||1}</small></div></div><p class="exp-intro">Эти эпизоды — авторское продолжение фанатской кампании, а не официальный материал Games Workshop. Они используют последствия основной истории, не объявляют неизвестные факты подтверждёнными и не меняют завершённые главы.</p><div class="section-title">ЛИНИЯ СПУТНИКА</div>${arcUI}<div class="section-title">ДОПОЛНИТЕЛЬНЫЕ ДЕЛА</div>${unlocked?`<div class="frontier-operation-list">${ops}</div>`:`<div class="frontier-locked-note">Дополнительные дела откроются после завершения Главы XV и записи финала в архив кампании.</div>`}${history?`<div class="section-title">ЖУРНАЛ ПЕРИФЕРИЙНОГО ТЕАТРА</div><div class="frontier-history">${history}</div>`:""}<div class="footer-note">Состояние, выборы и результаты сохраняются локально. Никакое решение не создаёт автоматическую смерть, предательство или оправдание NPC без сюжетного основания.</div></div></section>`;
}

function frontierLog(text){const s=ensureImperialFrontierState();s.history.push({text:String(text).slice(0,420),day:GAME.world?.day||1});if(s.history.length>40)s.history.shift();}

function startPostCampaignOperation(id){
  const s=ensureImperialFrontierState(),op=POST_CAMPAIGN_OPERATIONS.find(x=>x.id===id);
  if(!GAME.world?.flags?.wh15Completed)return{ok:false,message:"Нужна завершённая запись Главы XV."};
  if(!op)return{ok:false,message:"Дело не найдено в реестре."};
  if(GAME.character?.location!==op.location)return{ok:false,message:`Для начала дела требуется прибыть: ${op.location}.`};
  if(s.operations[id]?.status==="complete")return{ok:false,message:"Это дело уже закрыто в архиве."};
  s.activeOperation=id;saveGameSilent?.();renderAll?.();return{ok:true};
}

function resolvePostCampaignOperation(id,approachId){
  const s=ensureImperialFrontierState(),op=POST_CAMPAIGN_OPERATIONS.find(x=>x.id===id),a=op?.approaches.find(x=>x.id===approachId);
  if(!GAME.world?.flags?.wh15Completed||s.activeOperation!==id||s.operations[id]?.status==="complete"||!a)return{ok:false,message:"Дело не готово к разрешению."};
  if(GAME.character?.location!==op.location)return{ok:false,message:"Оперативник покинул место проведения дела."};
  const r=checkStat(a.stat,a.dc,{label:`ПОСЛЕСЮЖЕТНОЕ ДЕЛО · ${op.title}`});
  const apply=()=>{
    if(!GAME.world?.imperialFrontier||GAME.world.imperialFrontier.activeOperation!==id)return;
    const success=r.result==="success"||r.result==="critical";const text=success?a.success:a.fail;
    const record={status:"complete",approach:approachId,success,text,day:GAME.world.day||1,result:r.result};s.operations[id]=record;s.activeOperation=null;
    if(typeof ensureLivingSectorState==="function"){
      const sector=ensureLivingSectorState(),district=sector.districts[a.district];
      if(district)for(const key of ["stability","security","warpRisk","supply","population"])if(Number.isFinite(a[key]))district[key]=Math.max(0,Math.min(100,district[key]+a[key]));
      if(success)sector.stock=Math.max(0,Math.min(100,sector.stock+1));
    }
    if(a.rep&&typeof changeRep==="function")changeRep(a.rep,success?a.repDelta:Math.max(0,Math.floor(a.repDelta/2)));
    if(typeof continuityRecordEvent==="function")continuityRecordEvent("post-campaign-operation",op.title,text,{operationId:id,approachId,success});
    if(typeof addSystem==="function")addSystem(success?"ДЕЛО ЗАВЕРШЕНО":"ДЕЛО ЗАКРЫТО С ОГОВОРКАМИ",text);
    frontierLog(`${op.title}: ${text}`);saveGameSilent?.();renderAll?.();
  };
  if(typeof playRoll==="function")playRoll(r).then(()=>{if(typeof addRoll==="function")addRoll(formatRoll(r),rollClass(r.result));apply();});else apply();
  return{ok:true,success:r.result==="success"||r.result==="critical",result:r.result};
}

function progressLyraPostCampaignArc(action){
  const s=ensureImperialFrontierState(),arc=s.companionArc;
  const known=Boolean(GAME.world?.flags?.lyraCompanion||GAME.world?.flags?.lyraStaysFinal||(GAME.companions||[]).some(c=>c.id==="Лира Доминик"));
  if(!GAME.world?.flags?.wh15Completed||!known)return{ok:false,message:"Личное дело пока недоступно."};
  if(action==="begin"&&(arc.stage==="locked"||arc.stage==="available")){arc.stage="active";arc.step=1;arc.choice=null;frontierLog("Личное дело Лиры принято к рассмотрению.");}
  else if(arc.stage==="active"&&arc.step===1&&["records","witnesses"].includes(action)){arc.choice=action;arc.step=2;frontierLog(action==="records"?"Списки и жетоны сопоставлены; часть имён подтверждена независимыми записями.":"Свидетельства собраны; воспоминания не позволяют установить судьбу каждого бойца.");}
  else if(arc.stage==="active"&&arc.step===2&&["open","sealed"].includes(action)){
    arc.stage="complete";arc.finalChoice=action;arc.updatedDay=GAME.world.day||1;
    arc.text=action==="open"?"Лира передала открытый рапорт. Подтверждённые имена внесены, пробелы оставлены без домыслов. Она решила продолжить службу, сохранив право вернуться к делу при появлении новых сведений.":"Лира передала копию рапорта под служебной печатью. Она сохранила возможность дополнить запись, когда появятся надёжные данные; секретность не объявлена доказательством чьей-либо вины.";
    if(typeof bumpNPC==="function")bumpNPC("Лира Доминик",action==="open"?2:1);
    if(typeof adjustCompanionBond==="function"){const c=(GAME.companions||[]).find(x=>x.id==="Лира Доминик");if(c)adjustCompanionBond(c.id,{trust:4,morale:3,loyalty:2,strain:-3},"Личное дело отделения завершено без подмены неизвестного догадками.");}
    if(typeof continuityRecordEvent==="function")continuityRecordEvent("companion-arc","Лира Доминик",arc.text,{choice:action});
    frontierLog(arc.text);
  }else return{ok:false,message:"Этот этап личного дела недоступен или уже завершён."};
  saveGameSilent?.();renderAll?.();return{ok:true,message:arc.text||"Этап личного дела зафиксирован."};
}

// Migration and combat event attachment are intentionally idempotent.
if(typeof Bus!=="undefined"&&Bus.on){Bus.on("combat_started",()=>frontierConditionForCombat());Bus.on("time_advanced",()=>{const s=ensureImperialFrontierState(),condition=getFrontierCondition();const key=`${GAME.world?.day||1}:${GAME.character?.location||"unknown"}`;if(!s.weatherLog.includes(key)){s.weatherLog.push(key);if(s.weatherLog.length>20)s.weatherLog.shift();}});}
