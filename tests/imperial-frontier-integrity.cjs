'use strict';
const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const GAME={mode:'explore',character:{classId:'inquisitor',location:'Архив',hp:7,maxHp:10,reputation:{}},world:{day:1,hour:7,flags:{wh15Completed:false,lyraCompanion:true},continuity:{districts:{archives:{stability:50,security:50,warpRisk:30,supply:50,population:50},docks:{stability:50,security:50,warpRisk:20,supply:50,population:50},techChapel:{stability:50,security:50,warpRisk:20,supply:50,population:50},catacombs:{stability:40,security:40,warpRisk:40,supply:40,population:20},newHive:{stability:50,security:50,warpRisk:20,supply:50,population:60},sectorIX:{stability:50,security:50,warpRisk:20,supply:50,population:50}}}},companions:[{id:'Лира Доминик',name:'Лира Доминик',utility:false}],npcs:{'Лира Доминик':{attitude:0,met:true}}};
const context={GAME,console,Date,Math,Number,String,Object,Array,Boolean,Set,Promise,esc:x=>String(x),
 ensureContinuityState:()=>GAME.world.continuity,
 checkStat:(stat,dc)=>({stat,dc,result:'success',d20:15,total:20,mod:2,prof:0,bonus:0}),
 playRoll:()=>Promise.resolve(),formatRoll:()=> '15 + 2 = 17',rollClass:()=> 'entry-success',
 activeCompanions:()=>GAME.companions,saveGameSilent:()=>{},renderAll:()=>{},addSystem:()=>{},addRoll:()=>{},
 continuityRecordEvent:()=>{},changeRep:()=>{},bumpNPC:()=>{},adjustCompanionBond:()=>{}
};
vm.createContext(context);
for(const rel of ['js/content/locations.js','js/systems/living-sector.js','js/systems/imperial-frontier.js'])vm.runInContext(fs.readFileSync(path.join(root,rel),'utf8'),context,{filename:rel});
const run=code=>vm.runInContext(code,context);
async function main(){
 assert.ok(run('getFrontierCondition("Архив").name'));
 assert.ok(run('FRONTIER_HIT_ZONES.head.dc')>0);
 assert.equal(run('setCombatHitZone("head").ok'),false,'zone selection outside combat is rejected');
 GAME.mode='combat';GAME.combat={round:1,enemies:[]};
 assert.equal(run('setCombatHitZone("head").ok'),true);
 assert.equal(run('GAME.combat.targetZone'), 'head');
 assert.equal(run('setCombatHitZone("<script>").ok'),false);
 assert.equal(run('setCombatCompanionOrder("focus").ok'),true);
 assert.equal(run('setCombatCompanionOrder("cover").ok'),false,'only one tactical order per round');
 assert.equal(run('frontierCompanionDefenceBonus()'),0,'non-cover order has no cover bonus');
 assert.equal(run('GAME.combat.companionOrderUsedRound'),1,'order is bound to the current round');
 assert.equal(run('FRONTIER_WEAPON_AP[\"Болтер\"]'),2,'bolt weapons expose a bounded AP value');
 assert.equal(run('FRONTIER_WEAPON_AP[\"Плазмаган\"]'),3,'plasma weapon AP is available');
 assert.equal(run('FRONTIER_WEAPON_AP[\"Боевой нож\"]'),0,'unarmoured melee weapon uses AP 0');
 assert.equal(run('POST_CAMPAIGN_OPERATIONS.every(op => Boolean(LOCATIONS[op.location]) && op.approaches.every(a => LIVING_SECTOR_DEFS.some(d => d.id === a.district)))'),true,'every new operation uses an existing location and sector district');
 GAME.combat.companionOrder='cover';GAME.combat.companionOrderUsedRound=1;GAME.combat._commandCoverConsumed=false;
 assert.equal(run('frontierCompanionDefenceBonus()'),1);
 assert.equal(run('frontierCompanionDefenceBonus()'),0,'cover order bonus is consumed once per enemy phase');
 GAME.combat.round=2;
 assert.equal(run('setCombatCompanionOrder(\"medic\").ok'),true,'a new order can be issued after the round advances');
 run('frontierApplyCompanionOrder()');
 assert.equal(GAME.character.hp,9,'medic order restores up to 2 HP');
 run('frontierApplyCompanionOrder()');
 assert.equal(GAME.character.hp,9,'medic order cannot heal more than once per round');
 GAME.mode='explore';GAME.combat=null;
 assert.equal(run('startPostCampaignOperation("ash-ledger").ok'),false,'post-campaign content is locked before chapter XV is complete');
 GAME.world.flags.wh15Completed=true;
 assert.equal(run('startPostCampaignOperation("ash-ledger").ok'),true);
 assert.equal(run('resolvePostCampaignOperation("ash-ledger","forensics").ok'),true);
 await Promise.resolve();await Promise.resolve();
 assert.equal(run('GAME.world.imperialFrontier.operations["ash-ledger"].status'), 'complete');
 assert.equal(run('startPostCampaignOperation("ash-ledger").ok'),false,'completed operation cannot be repeated');
 assert.equal(run('progressLyraPostCampaignArc("begin").ok'),true);
 assert.equal(run('GAME.world.imperialFrontier.companionArc.step'),1);
 assert.equal(run('progressLyraPostCampaignArc("records").ok'),true);
 assert.equal(run('GAME.world.imperialFrontier.companionArc.step'),2);
 assert.equal(run('progressLyraPostCampaignArc("open").ok'),true);
 assert.equal(run('GAME.world.imperialFrontier.companionArc.stage'), 'complete');
 assert.ok(run('GAME.world.imperialFrontier.companionArc.text.includes("открытый рапорт")'));
 assert.equal(run('progressLyraPostCampaignArc("sealed").ok'),false,'completed companion arc is immutable');
 assert.ok(run('renderImperialFrontierPanel().includes("ПЕРИФЕРИЙНЫЙ ТЕАТР")'));
 console.log('Release 8.0 Imperial Frontier: condition cycle, hit zones, AP schema, tactical orders, one-use cover, operation gating/idempotency, companion epilogue and UI — PASS');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
