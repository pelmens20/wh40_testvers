'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const context={console,GAME:{mode:'explore',character:{credits:500},companions:[{id:'lyra',name:'Lyra'}],world:{day:3,flags:{},livingSector:{districts:{sectorIX:{security:50,stability:50,warpRisk:20},techChapel:{security:50,stability:50,warpRisk:10},archives:{security:50,stability:50,warpRisk:5},catacombs:{security:50,stability:50,warpRisk:40}}}}},
 ensureLivingSectorState(){return context.GAME.world.livingSector;},ensureCampaignDirectorState(){return context.director||(context.director={supplies:50,morale:50,order:50,threat:20});},
 campaignDirectorAdjust(k,n){const d=context.ensureCampaignDirectorState();d[k]=Math.max(0,Math.min(100,d[k]+n));},chronicleRecord(){},continuityRecordEvent(){},saveGameSilent(){},addSystem(){},
};vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'js/systems/imperial-war-council.js'),'utf8'),context,{filename:'imperial-war-council.js'});
let r=context.issueWarCouncilOrder('secure');assert.equal(r.ok,true);assert.equal(context.GAME.character.credits,465);assert.equal(context.GAME.world.livingSector.districts.sectorIX.security,57);assert.equal(context.issueWarCouncilOrder('secure').ok,false,'same order cannot be repeated on the same day');
r=context.issueWarCouncilOrder('contain');assert.equal(r.ok,true);assert.equal(context.GAME.world.livingSector.districts.catacombs.warpRisk,32);
r=context.trainWarCouncilDoctrine('discipline');assert.equal(r.ok,true);assert.equal(context.GAME.world.warCouncil.doctrine.discipline,1);
r=context.restWarCouncilSquad();assert.equal(r.ok,true);assert.equal(context.GAME.world.warCouncil.squad.lyra.readiness,90);assert.equal(context.GAME.world.warCouncil.squad.lyra.stress,0);
context.GAME.character.credits=0;assert.equal(context.issueWarCouncilOrder('repair').ok,false);assert.equal(context.trainWarCouncilDoctrine('mobility').ok,false);
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),panels=fs.readFileSync(path.join(root,'js/ui/panels.js'),'utf8'),render=fs.readFileSync(path.join(root,'js/ui/render.js'),'utf8'),app=fs.readFileSync(path.join(root,'js/app.js'),'utf8');
assert.match(html,/js\/systems\/imperial-war-council\.js/);assert.match(panels,/navBtn\("warroom"/);assert.match(render,/case "warroom"/);assert.match(app,/data-war-order/);assert.match(app,/data-war-doctrine/);assert.match(app,/data-war-rest/);
console.log('PASS: strategic fronts, credit costs, order lockout, doctrine progression, squad recovery and UI wiring');
