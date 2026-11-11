#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({
  console, GAME:{character:{classId:'inquisitor'},world:{flags:{}}},
  setSoundContext(){}, playSound(){}, document:{}, window:{matchMedia:()=>({matches:true})}
});
vm.runInContext(fs.readFileSync(path.join(root,'js/ui/cutscenes.js'),'utf8'), context);
const run = code => vm.runInContext(code, context);
const chapters = ['silentForge','sealedSector','warpHeart','ordoJudgment','afterJudgment','newHive','ashProtocol','resonanceArchive','witnessLedger','silentRoute','priceOfEvidence','rightToMemory','lastTransport','beyondHive','verdictNameless'];
const classes = ['inquisitor','guardsman','spaceMarine'];
for (const chapter of chapters) {
  const perClass = [];
  for (const cls of classes) {
    const result = run(`buildCutscenePresentation(${JSON.stringify(chapter)},${JSON.stringify(cls)})`);
    assert.ok(result, `missing scene ${chapter}`);
    assert.ok(result.direction && result.direction.camera, `missing camera direction ${chapter}/${cls}`);
    assert.equal(result.shotPlan.length, 3, `missing three-shot plan ${chapter}/${cls}`);
    assert.ok(result.classLine, `missing authored class-specific line ${chapter}/${cls}`);
    assert.ok(result.lensText, `missing class perspective ${chapter}/${cls}`);
    perClass.push(result.classLine);
  }
  assert.equal(new Set(perClass).size, 3, `class variants are not distinct for ${chapter}`);
}
for (const cls of classes) {
  const intro = run(`buildCutscenePresentation(${JSON.stringify('class_'+cls)},${JSON.stringify(cls)})`);
  assert.ok(intro && intro.lines.length >= 4, `class intro missing for ${cls}`);
  assert.equal(intro.classLine, '', 'intro must not receive duplicate chapter line');
}
run(`GAME.world.flags={patrolSurvivorSaved:true, patrolSurvivorAbandoned:true, relicKeptAsEvidence:true}`);
const branched = run(`buildCutscenePresentation('verdictNameless','inquisitor')`);
assert.equal(branched.decisionLines.length, 2, 'decision branch lines must be bounded');
assert.ok(branched.decisionLines.some(x=>x.includes('выживший')));
assert.ok(branched.decisionLines.some(x=>x.includes('оставлен')));
const css = fs.readFileSync(path.join(root,'css/imperial-gothic-release-4.css'),'utf8');
for (const token of ['cutscene-perspective','cutscene-replay','cutscene-skip','cutscene-camera-slow-push','cutscene-shot-hud','prefers-reduced-motion']) assert.ok(css.includes(token), `missing cinematic CSS: ${token}`);
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
assert.match(html, /js\/ui\/cutscenes\.js/);
assert.equal(fs.readFileSync(path.join(root,'js/ui/cutscenes.js'),'utf8').includes('УСКОРИТЬ ТЕКСТ'),false,'speed-up control must be removed');
assert.equal(css.includes('cutscene-speed'),false,'speed-up styling must be removed');
console.log(`Cinematic Overhaul: ${chapters.length*3} chapter/class variants, ${classes.length} class intros, branching, replay/skip controls and accessibility hooks passed; no speed-up control.`);
