/* IMPERIAL WAR COUNCIL — Release 16.0
 * Offline strategic layer linking sector fronts, operational directives,
 * squad readiness, field doctrine and campaign legacy. All state is save-backed.
 */
const WAR_COUNCIL_FRONTS = [
 {id:"underhive",name:"НИЖНИЕ ЯРУСЫ",district:"sectorIX",desc:"Эвакуационные коридоры, жилые уровни и безопасность гражданских."},
 {id:"forge",name:"ТЕХНО-ПОЯС",district:"techChapel",desc:"Ремонтные мощности, боеприпасы и производственные узлы."},
 {id:"archives",name:"АРХИВНЫЙ КОНТУР",district:"archives",desc:"Доказательства, маршруты данных и сохранность архивов."},
 {id:"perimeter",name:"АНОМАЛЬНЫЙ ПЕРИМЕТР",district:"catacombs",desc:"Сдерживание неизвестной угрозы; природа явления не предполагается заранее."}
];
const WAR_COUNCIL_ORDERS = [
 {id:"secure",name:"УКРЕПИТЬ РУБЕЖ",cost:35,front:"underhive",effects:{security:7,stability:3},desc:"Усилить посты и безопасные маршруты."},
 {id:"evacuate",name:"ЭВАКУИРОВАТЬ ЖИТЕЛЕЙ",cost:45,front:"underhive",effects:{stability:5,morale:3},desc:"Организовать сопровождение гражданских."},
 {id:"repair",name:"ВОССТАНОВИТЬ УЗЕЛ",cost:40,front:"forge",effects:{stability:6,supplies:4},desc:"Вернуть часть технических мощностей."},
 {id:"audit",name:"ЗАПЕЧАТАТЬ АРХИВ",cost:30,front:"archives",effects:{security:4,order:4},desc:"Сверить копии и ограничить доступ."},
 {id:"contain",name:"УСИЛИТЬ КАРАНТИН",cost:50,front:"perimeter",effects:{warpRisk:-8,security:3},desc:"Укрепить периметр без преждевременных выводов о природе угрозы."},
 {id:"recon",name:"РАЗВЕДАТЬ РУБЕЖ",cost:25,front:"perimeter",effects:{warpRisk:-3,order:2},desc:"Собрать наблюдения и передать их аналитикам."}
];
function ensureWarCouncilState(){
 if(!GAME.world||typeof GAME.world!=="object")GAME.world={};
 let s=GAME.world.warCouncil;
 if(!s||typeof s!=="object"||Array.isArray(s))s={version:1,orders:[],frontNotes:{},squad:{},doctrine:{mobility:0,discipline:0,medicae:0},campaignLegacy:[],operationCount:0};
 s.version=1;s.orders=Array.isArray(s.orders)?s.orders.slice(-60):[];s.frontNotes=s.frontNotes&&typeof s.frontNotes==="object"?s.frontNotes:{};s.squad=s.squad&&typeof s.squad==="object"?s.squad:{};s.doctrine=s.doctrine&&typeof s.doctrine==="object"?s.doctrine:{mobility:0,discipline:0,medicae:0};s.campaignLegacy=Array.isArray(s.campaignLegacy)?s.campaignLegacy.slice(-30):[];s.operationCount=Math.max(0,Number(s.operationCount)||0);GAME.world.warCouncil=s;return s;
}
function warCouncilClamp(n){return Math.max(0,Math.min(100,Math.round(Number(n)||0)));}
function warCouncilFrontValue(frontId,key){
 const def=WAR_COUNCIL_FRONTS.find(x=>x.id===frontId);if(!def)return 0;
 const sector=typeof ensureLivingSectorState==="function"?ensureLivingSectorState():null;
 const d=sector?.districts?.[def.district]||{};
 const aliases={security:"security",stability:"stability",warpRisk:"warpRisk"};
 if(key==="morale")return warCouncilClamp(typeof ensureCampaignDirectorState==="function"?ensureCampaignDirectorState().morale:50);
 if(key==="supplies")return warCouncilClamp(typeof ensureCampaignDirectorState==="function"?ensureCampaignDirectorState().supplies:50);
 if(key==="order")return warCouncilClamp(typeof ensureCampaignDirectorState==="function"?ensureCampaignDirectorState().order:50);
 return warCouncilClamp(d[aliases[key]||key]??50);
}
function warCouncilAdjustFront(frontId,effects){
 const def=WAR_COUNCIL_FRONTS.find(x=>x.id===frontId);if(!def)return;
 const sector=typeof ensureLivingSectorState==="function"?ensureLivingSectorState():null;
 const d=sector?.districts?.[def.district];
 for(const [key,delta] of Object.entries(effects||{})){
  if(["morale","supplies","order"].includes(key)&&typeof campaignDirectorAdjust==="function")campaignDirectorAdjust(key,delta,`приказ Верховного командования: ${frontId}`,`war-council:${frontId}:${key}:${ensureWarCouncilState().orders.length}`);
  else if(d&&["security","stability","warpRisk"].includes(key))d[key]=warCouncilClamp(Number(d[key]??50)+Number(delta||0));
 }
}
function issueWarCouncilOrder(orderId){
 const s=ensureWarCouncilState(),order=WAR_COUNCIL_ORDERS.find(x=>x.id===orderId);if(!order)return{ok:false,message:"Приказ не найден в реестре."};
 if(s.orders.some(x=>x.orderId===orderId&&x.day===(GAME.world.day||1)))return{ok:false,message:"Этот приказ уже исполнялся сегодня."};
 const c=GAME.character;if(!c||Number(c.credits||0)<order.cost)return{ok:false,message:`Недостаточно средств снабжения. Требуется ${order.cost} кредитов.`};
 c.credits-=order.cost;warCouncilAdjustFront(order.front,order.effects);
 const rec={orderId,front:order.front,day:GAME.world.day||1,cost:order.cost,name:order.name};s.orders.push(rec);if(s.orders.length>60)s.orders.shift();s.operationCount++;
 if(typeof chronicleRecord==="function")chronicleRecord("command",`Приказ исполнен: ${order.name}`,order.desc,{orderId,front:order.front});
 if(typeof continuityRecordEvent==="function")continuityRecordEvent("strategic-order",order.name,order.desc,{orderId,front:order.front});
 if(typeof saveGameSilent==="function")saveGameSilent();return{ok:true,message:`Приказ «${order.name}» исполнен. Изменения внесены в состояние сектора.`};
}
function ensureWarCouncilSquad(){
 const s=ensureWarCouncilState();for(const c of GAME.companions||[]){if(!s.squad[c.id])s.squad[c.id]={readiness:75,stress:0,missions:0,lastRestDay:GAME.world.day||1};}
 return s.squad;
}
function trainWarCouncilDoctrine(kind){
 const s=ensureWarCouncilState(),cost=60,allowed={mobility:"МАНЁВРЕННОСТЬ",discipline:"ДИСЦИПЛИНА",medicae:"ПОЛЕВАЯ МЕДИЦИНА"};
 if(!allowed[kind])return{ok:false,message:"Неизвестная доктрина."};if(Number(s.doctrine[kind]||0)>=3)return{ok:false,message:"Доктрина достигла максимального уровня."};
 if(!GAME.character||Number(GAME.character.credits||0)<cost)return{ok:false,message:`Для инструктажа требуется ${cost} кредитов.`};
 GAME.character.credits-=cost;s.doctrine[kind]=Number(s.doctrine[kind]||0)+1;
 if(typeof chronicleRecord==="function")chronicleRecord("doctrine",`Доктрина повышена: ${allowed[kind]}`,`Уровень ${s.doctrine[kind]}/3.`);
 if(typeof saveGameSilent==="function")saveGameSilent();return{ok:true,message:`Доктрина «${allowed[kind]}» повышена до ${s.doctrine[kind]} уровня.`};
}
function restWarCouncilSquad(){
 const s=ensureWarCouncilState(),squad=ensureWarCouncilSquad();let count=0;
 for(const c of GAME.companions||[]){const x=squad[c.id];x.stress=Math.max(0,Number(x.stress||0)-25);x.readiness=Math.min(100,Number(x.readiness||75)+15);x.lastRestDay=GAME.world.day||1;count++;}
 if(!count)return{ok:false,message:"В свите нет спутников, которым требуется восстановление."};
 if(typeof chronicleRecord==="function")chronicleRecord("squad-rest","Отряд прошёл восстановление",`Восстановление прошли: ${count}.`);
 if(typeof saveGameSilent==="function")saveGameSilent();return{ok:true,message:`Восстановление завершено. Отдохнули: ${count}.`};
}
function renderWarCouncilPanel(){
 const s=ensureWarCouncilState(),squad=ensureWarCouncilSquad(),director=typeof ensureCampaignDirectorState==="function"?ensureCampaignDirectorState():{};
 const frontRows=WAR_COUNCIL_FRONTS.map(f=>{const d=typeof ensureLivingSectorState==="function"?ensureLivingSectorState().districts?.[f.district]||{}:{};const sec=warCouncilFrontValue(f.id,"security"),stab=warCouncilFrontValue(f.id,"stability"),risk=warCouncilFrontValue(f.id,"warpRisk");return `<article class="war-front"><header><b>${f.name}</b><span>${f.id.toUpperCase()}</span></header><p>${f.desc}</p><div class="war-meter"><label>Безопасность <b>${sec}</b></label><i><em style="width:${sec}%"></em></i></div><div class="war-meter"><label>Стабильность <b>${stab}</b></label><i><em style="width:${stab}%"></em></i></div><div class="war-meter"><label>Риск Варпа <b>${risk}</b></label><i><em class="risk" style="width:${risk}%"></em></i></div></article>`;}).join("");
 const orders=WAR_COUNCIL_ORDERS.map(o=>`<article class="war-order"><div><b>${o.name}</b><small>${o.desc}</small><small>Район: ${WAR_COUNCIL_FRONTS.find(f=>f.id===o.front)?.name} · ${o.cost} кредитов</small></div><button class="secondary-btn" data-war-order="${o.id}" ${Number(GAME.character?.credits||0)<o.cost?"disabled":""}>ОТДАТЬ ПРИКАЗ</button></article>`).join("");
 const companions=(GAME.companions||[]).map(c=>{const x=squad[c.id]||{readiness:75,stress:0};return `<article class="war-squad"><b>${esc(c.name)}</b><span>Готовность ${x.readiness}% · Стресс ${x.stress}% · Операций ${x.missions}</span><div class="war-meter"><i><em style="width:${x.readiness}%"></em></i></div></article>`;}).join("");
 const doctrine=[{id:"mobility",name:"МАНЁВРЕННОСТЬ"},{id:"discipline",name:"ДИСЦИПЛИНА"},{id:"medicae",name:"ПОЛЕВАЯ МЕДИЦИНА"}].map(x=>`<article class="war-doctrine"><b>${x.name}</b><span>Уровень ${s.doctrine[x.id]||0}/3</span><button class="secondary-btn" data-war-doctrine="${x.id}" ${(s.doctrine[x.id]||0)>=3||Number(GAME.character?.credits||0)<60?"disabled":""}>ПРОВЕСТИ ИНСТРУКТАЖ · 60</button></article>`).join("");
 const recent=s.orders.slice(-8).reverse().map(x=>`<li>День ${x.day} · ${esc(x.name)} · ${x.cost} кр.</li>`).join("");
 return `<section class="panel war-council"><div class="panel-head"><span>✠ ВЕРХОВНОЕ КОМАНДОВАНИЕ · ТЕАТР ВОЕННЫХ ДЕЙСТВИЙ</span><span>ПРОТОКОЛ 16.0</span></div><div class="panel-body"><div class="war-intro"><div><small>СЕКТОР IX · ОПЕРАТИВНАЯ СВОДКА</small><h2>Состояние театра</h2><p>Приказы расходуют кредиты и изменяют существующие показатели живого сектора. Решения фиксируются в летописи кампании.</p></div><div class="war-kpis"><b>${Math.round(director.supplies??50)}<small>СНАБЖЕНИЕ</small></b><b>${Math.round(director.morale??50)}<small>МОРАЛЬ</small></b><b>${s.operationCount}<small>ПРИКАЗОВ</small></b></div></div><h3>ФРОНТЫ СЕКТОРА</h3><div class="war-front-grid">${frontRows}</div><h3>ОПЕРАТИВНЫЕ ПРИКАЗЫ</h3><div class="war-order-list">${orders}</div><h3>ДОКТРИНА ОТРЯДА</h3><div class="war-doctrine-grid">${doctrine}</div><h3>ГОТОВНОСТЬ СВИТЫ</h3><div class="war-squad-list">${companions||"<p class='chronicle-empty'>Нет назначенных спутников. Данные появятся после присоединения первого члена свиты.</p>"}</div><div class="war-actions"><button class="secondary-btn" data-war-rest>ВОССТАНОВИТЬ ОТРЯД</button><span>Текущий запас: ${Number(GAME.character?.credits||0)} кредитов</span></div><h3>ЖУРНАЛ ПРИКАЗОВ</h3><ol class="war-history">${recent||"<li>Приказы ещё не отдавались.</li>"}</ol><p class="chronicle-footnote">Стратегические показатели — условная игровая модель данного авторского сюжета, а не утверждение о штатной организации канонического сектора.</p></div></section>`;
}
