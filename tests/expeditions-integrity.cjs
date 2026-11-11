#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..'),messages=[];
const sandbox={GAME:{world:{day:1,hour:8,minute:0},character:{location:'Доки Навигатор',credits:50,classId:'guardsman'},mode:'explore'},EXPANSION_OPERATION_DEFS:[],checkStat:()=>({result:'success',total:17}),formatRoll:()=>'',rollClass:()=>'',addRoll(){},addXP(n){sandbox.xp=(sandbox.xp||0)+n},advanceTime(n){sandbox.minutes=(sandbox.minutes||0)+n},campaignDirectorAdjust(){},continuityRecordEvent(){},addSystem:(a,b)=>messages.push([a,b]),saveGameSilent(){},renderAll(){},esc:x=>String(x),getDoctrineCheckBonus:()=>0,console,Math,Number,String,Object,Array,Set,Boolean};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(root,'js/systems/expeditions.js'),'utf8'),sandbox);const run=s=>vm.runInContext(s,sandbox);
assert.equal(run('launchExpedition("dock-patrol").ok'),true,'expedition should launch in the matching district');
assert.equal(run('GAME.character.credits'),45,'the stated expedition cost is deducted');
assert.equal(run('xp'),25,'success awards the bounded XP reward');
assert.equal(run('minutes'),30,'expedition advances the game clock');
assert.equal(run('launchExpedition("dock-patrol").ok'),false,'same expedition cannot be farmed in one day');
assert.equal(run('launchExpedition("hive-relief").ok'),false,'expedition cannot launch from the wrong district');
assert.ok(run('renderExpeditionsPanel().includes("ПОЛЕВЫЕ ЭКСПЕДИЦИИ")'));
console.log('PASS expeditions: location gate, cost, rewards, time advance, daily lockout and rendering.');
