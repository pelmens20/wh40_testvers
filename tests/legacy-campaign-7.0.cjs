'use strict';
const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const GAME={world:{day:12,flags:{helpedWorker:true,deducedHestAuthorization:true,deducedTemporalAnomaly:true,presentedTemporalEvidence:true,closedGateByFaith:true,wh15Completed:true,campaignComplete:true},continuity:{districts:{archives:{stability:70,security:60,warpRisk:20},techChapel:{stability:60,security:50,warpRisk:20},sectorIX:{stability:45,security:40,warpRisk:20},newHive:{stability:50,security:45,warpRisk:20},catacombs:{stability:40,security:40,warpRisk:20}},factionStanding:{Inquisition:0,Mechanicus:0,Militarum:0,PDF:0,Chaos:0},chapterOutcomes:Array.from({length:15},(_,i)=>({scenarioId:`ch${i+1}`}))}},meta:{ngPlusCycle:0},campaign:{scenarioId:'verdictNameless'},character:{classId:'inquisitor',name:'Test',corruption:0},companions:[{id:'kane',name:'Kane'}],npcs:{'Сержант Кейн':{met:true},'Магос Хест':{met:true},'Лира Доминик':{met:true},'Связист Тален':{met:false}}};
const events=[];const context={GAME,console,Date,Math,Number,String,Object,Array,Boolean,Promise,
 ensureContinuityState:()=>GAME.world.continuity,
 adjustDistrict:(id,d)=>{for(const [k,v] of Object.entries(d))GAME.world.continuity.districts[id][k]=Math.max(0,Math.min(100,GAME.world.continuity.districts[id][k]+v));},
 adjustFactionStanding:(id,d)=>{GAME.world.continuity.factionStanding[id]+=d;},
 applyContinuityFlag:(id)=>{events.push(['flag',id]);},
 continuityRecordEvent:(...a)=>events.push(a),
 ensureCompanionBondState:()=>GAME.world.companionBonds||(GAME.world.companionBonds={records:{kane:{trust:40,morale:50,loyalty:50,strain:20}}}),
 adjustCompanionBond:(id,d)=>{const r=GAME.world.companionBonds.records[id];for(const [k,v] of Object.entries(d))r[k]=Math.max(0,Math.min(100,r[k]+v));},
 saveGameSilent:()=>{},recordCampaignEnding:(...a)=>events.push(['ending',...a])};
vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'js/systems/legacy-campaign.js'),'utf8'),context);
const run=code=>vm.runInContext(code,context);
assert.equal(run('getLegacyAvailableOperations().length'),4);
assert.equal(run('resolveLegacyOperation("witnessDossier","protect").ok'),true);
assert.equal(run('resolveLegacyOperation("witnessDossier","protect").ok'),false);
assert.equal(GAME.world.flags.legacyWitnessProtected,true);
assert.equal(GAME.world.continuity.districts.sectorIX.stability,47);
assert.equal(run('resolveLegacyOperation("hestAudit","audit").ok'),true);
assert.equal(run('resolveLegacyOperation("reliefConvoy","balanced").ok'),true);
assert.equal(run('resolveLegacyOperation("squadCouncil","listen").ok'),true);
assert.equal(GAME.world.companionBonds.records.kane.trust,43);
assert.ok(run('getLegacyCampaignSummary().achievements.some(x=>x[0]==="archivist")'));
assert.equal(run('recordLegacyEpilogue().ok'),true);
assert.equal(run('recordLegacyEpilogue().ok'),false);
GAME.meta.ngPlusCycle=1;
assert.equal(run('recordLegacyEpilogue().ok'),true,'NG+ epilogue uses cycle-specific key');
assert.ok(run('renderLegacyCampaignPanel().includes("РЕЕСТР СУДЕБ NPC")'));
assert.ok(run('renderLegacyCampaignPanel().includes("ПРЕДВАРИТЕЛЬНЫЙ ЭПИЛОГ")'));
assert.equal(run('resolveLegacyOperation("hestAudit","<img>").ok'),false);
console.log('Release 7.0 legacy campaign: operations, consequences, NPC ledger, achievements, epilogue gating/idempotency, NG+ archive and panel — PASS');
