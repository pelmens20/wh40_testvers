'use strict';
const assert=require('node:assert/strict');const fs=require('node:fs');const vm=require('node:vm');const path=require('node:path');
const root=path.resolve(__dirname,'..');
const context={console, GAME:{mode:'explore',character:{credits:1000,hp:10,maxHp:20,inventory:[{name:'Медикамент',qty:2},{name:'Ремкомплект',qty:4}],conditions:['Кровотечение'],injuries:[{name:'Осколочное ранение'}],fatigue:40,stress:35,weapon:'Лазган'},companions:[{active:true}],world:{day:2,flags:{}}},
 hasItem(name,qty=1){return (context.GAME.character.inventory.find(x=>x.name===name)?.qty||0)>=qty;},
 removeItem(name,qty=1){const x=context.GAME.character.inventory.find(x=>x.name===name);if(!x||x.qty<qty)return false;x.qty-=qty;if(!x.qty)context.GAME.character.inventory.splice(context.GAME.character.inventory.indexOf(x),1);return true;},
 hasCondition(n){return context.GAME.character.conditions.includes(n);},removeCondition(n){context.GAME.character.conditions=context.GAME.character.conditions.filter(x=>x!==n);},healPlayer(n){const c=context.GAME.character,b=c.hp;c.hp=Math.min(c.maxHp,c.hp+n);return c.hp-b;},addSystem(){},saveGameSilent(){},renderAll(){},
};vm.createContext(context);for(const file of ['js/systems/imperial-services.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),context,{filename:file});
let r=context.treatAtMedicae('stabilize');assert.equal(r.ok,true);assert.equal(context.GAME.character.hp,20);assert.equal(context.GAME.character.credits,955);assert.equal(context.GAME.character.conditions.includes('Кровотечение'),false);
r=context.treatAtMedicae('trauma');assert.equal(r.ok,true);assert.equal(context.GAME.character.injuries.length,0);
r=context.treatAtMedicae('restoration');assert.equal(r.ok,true);assert.equal(context.GAME.character.fatigue,10);assert.equal(context.GAME.character.stress,10);
r=context.calibrateImperialWeapon('Лазган');assert.equal(r.ok,true);assert.equal(context.getImperialWeaponBonus('Лазган'),1);assert.equal(context.GAME.character.inventory.find(x=>x.name==='Ремкомплект').qty,3);
r=context.calibrateImperialWeapon('Лазган');assert.equal(r.ok,true);assert.equal(context.getImperialWeaponBonus('Лазган'),2);
r=context.calibrateImperialWeapon('Лазган');assert.equal(r.ok,false,'weapon tuning is capped at level 2');
r=context.trainSquadDoctrine();assert.equal(r.ok,true);assert.equal(context.getImperialSquadBonus(),1);
context.GAME.mode='combat';assert.equal(context.treatAtMedicae('stabilize').ok,false);assert.equal(context.calibrateImperialWeapon('Болтер').ok,false);assert.equal(context.trainSquadDoctrine().ok,false);
context.GAME.mode='explore';context.GAME.character.credits=0;assert.equal(context.calibrateImperialWeapon('Болтер').ok,false);assert.equal(context.treatAtMedicae('restoration').ok,false);
context.GAME.world.imperialServices.weaponTuning='broken';context.ensureImperialServicesState();assert.equal(typeof context.GAME.world.imperialServices.weaponTuning,'object');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');const panels=fs.readFileSync(path.join(root,'js/ui/panels.js'),'utf8');const render=fs.readFileSync(path.join(root,'js/ui/render.js'),'utf8');const app=fs.readFileSync(path.join(root,'js/app.js'),'utf8');
assert.match(html,/js\/systems\/imperial-services\.js/);assert.match(html,/imperial-services-release-9\.css/);assert.match(panels,/navBtn\("services"/);assert.match(render,/case "services"/);assert.match(app,/data-medicae/);assert.match(app,/data-calibrate-weapon/);assert.match(app,/data-train-squad/);
console.log('PASS: medical services, weapon calibration, squad training, combat locks, economy, migration and UI wiring');
