#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),handlers={};
const sandbox={
 GAME:{world:{day:1,hour:7,minute:15,flags:{},investigation:{evidence:[]},seenEnemies:{}},character:{classId:'inquisitor',corruption:0,reputation:{Mechanicus:0}},companions:[],campaign:{scenarioId:'silentForge'},meta:{}},
 CLASSES:{inquisitor:{stats:{int:14,dex:10,str:10,con:10,wil:12,cha:12},name:"Инквизитор"},guardsman:{stats:{int:10,dex:14,str:10,con:12,wil:12,cha:10},name:"Гвардеец"},spaceMarine:{stats:{int:10,dex:10,str:14,con:14,wil:12,cha:8},name:"Космодесантник"}},
 createCharacter:({name,classId})=>({name,classId,stats:{...sandbox.CLASSES[classId].stats},fate:1,maxFate:3}),
 Bus:{on(n,f){(handlers[n]||=[]).push(f);},emit(n,p){for(const f of handlers[n]||[])f(p||{});}},
 RNG:{chance:()=>true,pick:a=>a[0]},checkStat:()=>({result:'success',roll:15,total:18}),
 campaignDirectorAdjust(k,n){const d=sandbox.GAME.world.director||(sandbox.GAME.world.director={threat:22,order:48,morale:54,supplies:68});d[k]=Math.max(0,Math.min(100,d[k]+n));},
 ensureCampaignDirectorState(){return sandbox.GAME.world.director||(sandbox.GAME.world.director={threat:22,order:48,morale:54,supplies:68});},
 addSystem(){},addRoll(){},formatRoll:()=>'',rollClass:()=>'',timeString:()=> '07:15',saveGameSilent(){},renderAll(){},
 continuityRecordEvent(){},campaignDirectorLog(){},console,Math,Number,String,Object,Array,Set,Date,Boolean
};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(root,'js/systems/sector-command.js'),'utf8'),sandbox,{filename:'sector-command.js'});const run=s=>vm.runInContext(s,sandbox);
run('initSectorCommand()');
assert.equal(run('GAME.world.sectorCommand.version'),1);
assert.equal(run('scheduleSectorFieldEvent()'),true,'deterministic event should be scheduled when roll succeeds');
assert.equal(run('GAME.world.sectorCommand.pendingEventId'),'vox');
assert.equal(run('resolveSectorFieldEvent("vox","trace").ok'),true);
assert.equal(run('GAME.world.sectorCommand.pendingEventId'),null,'resolved event must be cleared');
assert.equal(run('GAME.world.clues'),1,'successful field observation should add one clue');
assert.equal(run('GAME.world.sectorCommand.eventHistory.length'),1);
assert.equal(run('GAME.world.sectorCommand.achievements["first-clue"] !== undefined'),true,'first clue achievement should unlock');
assert.equal(run('resolveSectorFieldEvent("vox","trace").ok'),false,'closed event cannot be farmed');
assert.ok(run('renderSectorCommandPanel().includes("СТРАТЕГИЧЕСКОЕ КОМАНДОВАНИЕ")'));
assert.ok(run('renderSectorCommandPanel().includes("АРХИВ ДОСТИЖЕНИЙ")'));
const ng=run('buildNewGamePlusProfile({name:"Варро",classId:"inquisitor",presetId:"inquisitor-varro"},2)');
assert.equal(ng.stat,'int');assert.equal(ng.character.stats.int,15,'New Game+ adds one bounded class-appropriate legacy stat point');assert.equal(ng.character.fate,3,'New Game+ restores fate to the fresh-campaign baseline');
run('GAME.world.sectorCommand.elapsedMinutes=470; Bus.emit("time_advanced",{minutes:20});');
assert.ok(run('GAME.world.sectorCommand.elapsedMinutes')<480,'event clock must retain bounded remainder');
console.log('PASS sector command: deterministic field incidents, one-time resolution, achievement unlock, strategic front panel, save-safe clock.');
