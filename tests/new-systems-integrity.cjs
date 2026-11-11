#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),handlers={},messages=[];
const sandbox={
 GAME:{world:{day:1,hour:0,minute:0,flags:{},continuity:{districts:{}},expansion:{operations:{}}},character:{credits:20,reputation:{Inquisition:0,Mechanicus:0,Militarum:0,PDF:0},ammo:{bolt:3}},companions:[{id:'lyra',name:'Лира Доминик',icon:'✦',role:'Стрелок',hp:8,maxHp:12,ac:13}],combat:null,mode:'explore'},
 EXPANSION_OPERATION_DEFS:[{id:'worker-relief',title:'Эвакуация рабочих',approaches:[]}],
 Bus:{on(n,f){(handlers[n]||=[]).push(f)},emit(n,p){for(const f of handlers[n]||[])f(p||{})}},
 ensureContinuityState(){const d=sandbox.GAME.world.continuity.districts;for(const [id,v] of Object.entries({docks:[58,42,18],sectorIX:[35,28,48],techChapel:[62,54,25],archives:[70,60,22],catacombs:[24,18,68],newHive:[50,46,38]})){const [stability,security,warpRisk]=v;d[id]||={stability,security,warpRisk};}return sandbox.GAME.world.continuity},
 getCompanion(id){return sandbox.GAME.companions.find(c=>c.id===id)},
 continuityRecordEvent(){},saveGameSilent(){},renderAll(){},addSystem:(a,b)=>messages.push([a,b]),campaignDirectorLog(){},changeRep(f,d){sandbox.GAME.character.reputation[f]=(sandbox.GAME.character.reputation[f]||0)+d},
 getCurrentWeapon(){return {ammoType:'bolt'}},afterPlayerCombatAction(){},rollCheck:o=>({dc:o.dc}),startExpansionOperation(){return {ok:true}},resolveExpansionOperation(){return {ok:true,success:true,message:"Операция выполнена"}},
 esc:x=>String(x),timeString:()=> '12:00',console,Math,Number,String,Object,Array,Set,Boolean,Date
};
vm.createContext(sandbox);const load=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),sandbox,{filename:f});
load('js/systems/campaign-modes.js');load('js/systems/living-sector.js');load('js/systems/companion-bonds.js');load('js/systems/faction-council.js');load('js/systems/operation-briefing.js');load('js/systems/tactical-command.js');
const run=s=>vm.runInContext(s,sandbox);
run('GAME.meta={ruleset:"veteran"};');assert.equal(run('rollCheck({dc:12}).dc'),13,'veteran mode adds one difficulty to all checks');run('GAME.meta.ruleset="standard";');assert.equal(run('rollCheck({dc:12}).dc'),12,'standard mode preserves baseline check difficulty');
assert.equal(run('ensureLivingSectorState().version'),2,'living sector migrates to the Release 5.0 state schema');
assert.equal(run('applyLivingSectorAction("docks","secure").ok'),true,'sector orders can be issued');
assert.equal(run('GAME.world.livingSector.stock'),16,'sector order spends the declared reserve');
assert.ok(run('GAME.world.livingSector.districts.docks.security')>42,'sector order changes district security');
run('GAME.meta.ruleset="penitent";GAME.world.day=2;GAME.world.hour=6;livingSectorTick()');
assert.equal(run('GAME.world.livingSector.stock'),6,'penitent mode consumes one additional strategic supply per tick');
assert.ok(run('GAME.world.livingSector.districts.docks.supply')<55,'six-hour ticks consume district supplies');
assert.equal(run('ensureCompanionBondState().records.lyra.trust'),0,'legacy companions receive safe default bond state');
assert.equal(run('companionBondTalk("lyra","listen").ok'),true,'companion can be heard');
assert.equal(run('GAME.world.companionBonds.records.lyra.trust'),3,'listening improves trust');
assert.equal(run('companionBondTalk("lyra","brief").ok'),false,'daily companion talk cannot be farmed');
assert.equal(run('ensureFactionCouncilState().standing["inquisition-puritan"]'),0,'faction blocs migrate safely');
assert.equal(run('factionBlocAction("inquisition-puritan","consult").ok'),true,'faction consultation can be recorded');
assert.equal(run('GAME.character.credits'),19,'consultation deducts its stated cost');
assert.equal(run('factionBlocAction("inquisition-puritan","consult").ok'),false,'bloc influence cannot be farmed multiple times per day');
assert.equal(run('setOperationPlan("worker-relief","loadout","medical").ok'),true,'operation loadout plan can be saved');
assert.equal(run('GAME.world.operationBriefings.plans["worker-relief"].loadout'),'medical');
assert.equal(run('getOperationPlanBonus("worker-relief",{stat:"con"})'),1,'medical loadout provides a bounded relevant preparation bonus');
assert.equal(run('startExpansionOperation("worker-relief").ok'),true,'operation can enter deployment after briefing');
assert.equal(run('GAME.world.operationBriefings.plans["worker-relief"].phase'),'deployment','mission phase advances to deployment');
assert.equal(run('setOperationPlan("worker-relief","intel",true).ok'),false,'briefing cannot be edited after deployment');
assert.equal(run('resolveExpansionOperation("worker-relief","verify").ok'),true,'mission resolution creates its after-action record');
assert.equal(run('GAME.world.operationBriefings.plans["worker-relief"].phase'),'debrief','mission phase advances to after-action report');
assert.equal(run('GAME.world.operationBriefings.reports[0].phase'),'debrief','after-action report is stored');
assert.equal(run('operationAfterAction("worker-relief",false,"verify","duplicate").toString()'),'false','one mission cannot duplicate its report');
run('GAME.mode="combat";GAME.combat={enemies:[{hp:5,name:"Культист"}],targetIndex:0,weaponSlot:"ranged"};');
assert.equal(run('combatSuppress().ok'),true,'suppression action is available with ammo');
assert.equal(run('GAME.character.ammo.bolt'),2,'suppression spends one round');
assert.equal(run('tacticalEnemyAttackModifier({suppressedRounds:1,suppressionPenalty:2})'),-2,'suppression reduces one enemy attack');
assert.equal(run('tacticalEnemyAttackModifier({suppressedRounds:0})'),0,'suppression does not persist indefinitely');
assert.ok(run('renderLivingSectorPanel().includes("ЖИВОЙ СЕКТОР")'));
assert.ok(run('renderCompanionBondsPanel().includes("СВЯЗИ В ОТРЯДЕ")'));
assert.ok(run('renderFactionCouncilPanel().includes("ВНУТРЕННИЕ ЛИНИИ ВЕДОМСТВ")'));
assert.ok(run('renderOperationBriefingPanel().includes("БРИФИНГ")'));
console.log('PASS new systems: dynamic sector, logistics, companion bonds, faction blocs, operation planning/reporting, suppression and UI rendering.');
