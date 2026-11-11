/* IMPERIAL SERVICES — medicae, armory calibration and squad doctrine.
   Offline deterministic services; additive save migration for existing campaigns. */
const IMPERIAL_SERVICE_WEAPONS = {
  'Лазган':{cost:180,parts:1,desc:'Калибровка линз и стабилизация энергетического контура.'},
  'Болтер':{cost:260,parts:1,desc:'Юстировка затвора и проверка подачи болтов.'},
  'Плазмаган':{cost:340,parts:2,desc:'Настройка магнитного удержания и теплоотвода.'},
  'Штурмовая винтовка':{cost:210,parts:1,desc:'Настройка газоотвода и прицельной группы.'},
  'Лазпистолет':{cost:140,parts:1,desc:'Калибровка фокусирующей линзы.'}
};
function ensureImperialServicesState(){
  if(!GAME.world||typeof GAME.world!=='object')GAME.world={};
  let s=GAME.world.imperialServices;
  if(!s||typeof s!=='object'||Array.isArray(s))s={version:1,weaponTuning:{},medicalLog:[],training:{level:0,uses:0}};
  s.version=1;
  if(!s.weaponTuning||typeof s.weaponTuning!=='object'||Array.isArray(s.weaponTuning))s.weaponTuning={};
  for(const [name,value] of Object.entries(s.weaponTuning))s.weaponTuning[name]=Math.max(0,Math.min(2,Math.floor(Number(value)||0)));
  if(!Array.isArray(s.medicalLog))s.medicalLog=[];s.medicalLog=s.medicalLog.filter(x=>x&&typeof x.text==='string').slice(-12);
  if(!s.training||typeof s.training!=='object'||Array.isArray(s.training))s.training={level:0,uses:0};
  s.training.level=Math.max(0,Math.min(3,Math.floor(Number(s.training.level)||0)));
  s.training.uses=Math.max(0,Math.floor(Number(s.training.uses)||0));
  GAME.world.imperialServices=s;return s;
}
function getImperialWeaponBonus(name){return ensureImperialServicesState().weaponTuning[String(name||'')]||0;}
function getImperialSquadBonus(){return ensureImperialServicesState().training.level;}
function imperialServiceLog(text,type='service'){
  const s=ensureImperialServicesState();s.medicalLog.push({text:String(text).slice(0,240),type,day:Math.max(1,Number(GAME.world?.day)||1)});s.medicalLog=s.medicalLog.slice(-12);
}
function treatAtMedicae(kind){
  const c=GAME.character;if(!c)return{ok:false,message:'Досье оперативника недоступно.'};
  if(['combat','death','dead','corruption-end'].includes(GAME.mode))return{ok:false,message:'Медицинские процедуры доступны только вне боя и критического состояния.'};
  const cost={stabilize:45,trauma:120,restoration:85}[kind];if(!cost)return{ok:false,message:'Неизвестная процедура.'};
  if((Number(c.credits)||0)<cost)return{ok:false,message:`Недостаточно кредитов. Требуется ${cost}.`};
  if(kind==='stabilize'&&!hasItem('Медикамент'))return{ok:false,message:'Для стабилизации требуется один медикамент.'};
  if(kind==='trauma'&&(!Array.isArray(c.injuries)||!c.injuries.length))return{ok:false,message:'Нет тяжёлых ранений, требующих хирургического вмешательства.'};
  const useful=kind==='stabilize'?(c.hp<c.maxHp||hasCondition('Кровотечение')):kind==='trauma'?true:(c.fatigue>0||c.stress>0);
  if(!useful)return{ok:false,message:'Процедура не требуется: состояние уже в норме.'};
  c.credits-=cost;
  let message='';
  if(kind==='stabilize'){
    removeItem('Медикамент',1);const before=c.hp;healPlayer(Math.min(14,Math.max(0,c.maxHp-c.hp)));removeCondition('Кровотечение');
    message=`Стабилизация завершена. Здоровье: ${before} → ${c.hp}; кровотечение остановлено.`;
  }else if(kind==='trauma'){
    const injury=c.injuries.shift();if(!c.injuries.length)removeCondition('Ранение');message=`Проведено хирургическое вмешательство: устранено последствие «${injury.name}».`;
  }else{
    const f=c.fatigue||0,st=c.stress||0;c.fatigue=Math.max(0,f-30);c.stress=Math.max(0,st-25);message=`Восстановительная терапия завершена. Усталость ${f} → ${c.fatigue}; напряжение ${st} → ${c.stress}.`;
  }
  imperialServiceLog(message,'medical');if(typeof addSystem==='function')addSystem('МЕДИЦИНСКИЙ БЛОК',message);
  if(typeof saveGameSilent==='function')saveGameSilent();return{ok:true,message};
}
function calibrateImperialWeapon(name){
  const c=GAME.character,s=ensureImperialServicesState(),def=IMPERIAL_SERVICE_WEAPONS[name];
  if(!c||!def)return{ok:false,message:'Оружие отсутствует в реестре мастерской.'};
  if(['combat','death','dead','corruption-end'].includes(GAME.mode))return{ok:false,message:'Калибровка невозможна во время боя или критического состояния.'};
  const level=s.weaponTuning[name]||0;if(level>=2)return{ok:false,message:'Оружие уже достигло предела доступной полевой калибровки.'};
  if((Number(c.credits)||0)<def.cost)return{ok:false,message:`Недостаточно кредитов. Требуется ${def.cost}.`};
  if(!hasItem('Ремкомплект',def.parts))return{ok:false,message:`Требуется ремкомплект ×${def.parts}.`};
  c.credits-=def.cost;removeItem('Ремкомплект',def.parts);s.weaponTuning[name]=level+1;
  const message=`${name}: уровень калибровки ${level+1}/2. ${def.desc} Постоянный бонус к урону: +${level+1}.`;
  imperialServiceLog(message,'armory');if(typeof addSystem==='function')addSystem('АРСЕНАЛЬНАЯ МАСТЕРСКАЯ',message);
  if(typeof saveGameSilent==='function')saveGameSilent();return{ok:true,message};
}
function trainSquadDoctrine(){
  const c=GAME.character,s=ensureImperialServicesState();
  if(!c)return{ok:false,message:'Досье оперативника недоступно.'};
  if(['combat','death','dead','corruption-end'].includes(GAME.mode))return{ok:false,message:'Учебный инструктаж проводится вне боя.'};
  if(s.training.level>=3)return{ok:false,message:'Отряд освоил все доступные уровни полевой доктрины.'};
  const cost=150+(s.training.level*125);if((Number(c.credits)||0)<cost)return{ok:false,message:`Недостаточно кредитов. Требуется ${cost}.`};
  if(!Array.isArray(GAME.companions)||!GAME.companions.some(x=>x&&x.active!==false))return{ok:false,message:'Нет доступных спутников для инструктажа.'};
  c.credits-=cost;s.training.level++;s.training.uses=0;
  const message=`Уровень доктрины отряда повышен до ${s.training.level}/3. Приказы спутникам получают дополнительную эффективность.`;
  imperialServiceLog(message,'training');if(typeof addSystem==='function')addSystem('ПОЛЕВОЙ ИНСТРУКТАЖ',message);
  if(typeof saveGameSilent==='function')saveGameSilent();return{ok:true,message};
}
function renderImperialServicesPanel(){
  const c=GAME.character;if(!c)return '<section class="panel"><div class="panel-body">Нет активного оперативника.</div></section>';
  const s=ensureImperialServicesState();
  const procedures=[['stabilize','Стабилизация','45 кредитов · медикамент ×1','Восстановление до 14 HP и остановка кровотечения.',c.hp<c.maxHp||hasCondition('Кровотечение'),45],['trauma','Хирургия','120 кредитов','Устранение одного тяжёлого полевого ранения.',!!c.injuries?.length,120],['restoration','Восстановительная терапия','85 кредитов','Снижение усталости на 30 и напряжения на 25.',(c.fatigue||0)>0||(c.stress||0)>0,85]];
  const medical=procedures.map(([id,title,price,desc,needed,cost])=>`<article class="service-card"><div><small>МЕДИЦИНСКИЙ ПРОТОКОЛ</small><h3>${title}</h3><p>${desc}</p><span>${price}</span></div><button class="secondary-btn" data-medicae="${id}" ${!needed||c.credits<cost||(['combat','death','dead','corruption-end'].includes(GAME.mode))?'disabled':''}>ПРОВЕСТИ</button></article>`).join('');
  const weapons=Object.entries(IMPERIAL_SERVICE_WEAPONS).map(([name,d])=>{const level=s.weaponTuning[name]||0;return `<article class="service-card"><div><small>КАЛИБРОВКА ОРУЖИЯ · ${level}/2</small><h3>${esc(name)}</h3><p>${esc(d.desc)} Каждый уровень даёт +1 к урону.</p><span>${d.cost} кредитов · ремкомплект ×${d.parts}</span></div><button class="secondary-btn" data-calibrate-weapon="${esc(name)}" ${level>=2||c.credits<d.cost||!hasItem('Ремкомплект',d.parts)||['combat','death','dead','corruption-end'].includes(GAME.mode)?'disabled':''}>УЛУЧШИТЬ</button></article>`;}).join('');
  const trainingCost=150+s.training.level*125;
  const log=s.medicalLog.slice().reverse().map(x=>`<div class="service-log"><small>ДЕНЬ ${x.day} · ${esc(x.type.toUpperCase())}</small><span>${esc(x.text)}</span></div>`).join('');
  return `<section class="panel imperial-services"><div class="panel-head"><span>МЕДИЦИНСКИЙ БЛОК И АРСЕНАЛЬНАЯ МАСТЕРСКАЯ</span><span>${c.credits} КРЕД.</span></div><div class="panel-body"><div class="services-hero"><div class="services-seal">✠</div><div><h2>СЛУЖБА ВОССТАНОВЛЕНИЯ И СНАБЖЕНИЯ</h2><p>Полевые процедуры, ремонт и калибровка вооружения. Все расходы фиксируются в архиве кампании.</p></div></div><div class="service-status"><span>ЗДОРОВЬЕ <b>${c.hp}/${c.maxHp}</b></span><span>УСТАЛОСТЬ <b>${c.fatigue||0}/100</b></span><span>НАПРЯЖЕНИЕ <b>${c.stress||0}/100</b></span><span>РАНЕНИЯ <b>${c.injuries?.length||0}</b></span></div><h2 class="service-section-title">МЕДИЦИНСКИЙ ОТСЕК</h2><div class="service-grid">${medical}</div><h2 class="service-section-title">ОРУЖЕЙНАЯ МАСТЕРСКАЯ</h2><p class="service-note">Улучшения постоянны и сохраняются в кампании. Бонус применяется только к соответствующему оружию.</p><div class="service-grid">${weapons}</div><h2 class="service-section-title">ПОЛЕВОЙ ИНСТРУКТАЖ ОТРЯДА</h2><article class="service-card"><div><small>ДОКТРИНА ОТРЯДА · ${s.training.level}/3</small><h3>Согласование действий</h3><p>Постепенно усиливает тактические приказы спутникам. Требует хотя бы одного доступного спутника.</p><span>Следующий инструктаж: ${trainingCost} кредитов</span></div><button class="secondary-btn" data-train-squad ${s.training.level>=3||c.credits<trainingCost||!GAME.companions?.some(x=>x&&x.active!==false)||['combat','death','dead','corruption-end'].includes(GAME.mode)?'disabled':''}>ПРОВЕСТИ</button></article><h2 class="service-section-title">ЖУРНАЛ СЛУЖБЫ</h2><div class="service-log-list">${log||'<div class="empty">Записей пока нет.</div>'}</div><div class="footer-note">Калибровка не меняет базовые характеристики оружия в глобальном справочнике. Старые сохранения получают новую запись автоматически.</div></div></section>`;
}
