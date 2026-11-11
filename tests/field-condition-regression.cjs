#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const sandbox = {
  GAME: {
    mode: 'explore', turn: 4,
    character: { hp: 12, maxHp: 30, fatigue: 0, stress: 0, fieldClockMinutes: 0, injuries: [], conditions: [] },
    world: { day: 2 }
  },
  addSystem() {}, saveGameSilent() {}, tickCompanionRecovery() {},
  Math, Number, String, Array, Object
};
sandbox.advanceTime = (minutes, options) => { sandbox.lastTimeAdvance = { minutes, options }; };
sandbox.addCondition = name => { if (!sandbox.GAME.character.conditions.includes(name)) sandbox.GAME.character.conditions.push(name); };
sandbox.removeCondition = name => { sandbox.GAME.character.conditions = sandbox.GAME.character.conditions.filter(x => x !== name); };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'js/systems/field-condition.js'), 'utf8'), sandbox, { filename: 'field-condition.js' });
const c = sandbox.GAME.character;
assert.equal(sandbox.ensureFieldConditionState().fatigue, 0);
c.fatigue = 103; c.stress = -4; c.fieldClockMinutes = -9;
sandbox.ensureFieldConditionState();
assert.deepEqual([c.fatigue, c.stress, c.fieldClockMinutes], [100, 0, 0], 'state values are clamped and normalized');
c.fatigue = 0;
sandbox.fieldAdvanceTime(239);
assert.equal(c.fatigue, 0, 'fatigue does not rise before a complete four-hour period');
sandbox.fieldAdvanceTime(241);
assert.equal(c.fatigue, 8, 'two complete four-hour periods add eight fatigue points');
assert.equal(c.fieldClockMinutes, 0, 'time remainder is retained correctly');
sandbox.fieldAddStress(85, 'stress regression', true);
assert.equal(sandbox.getFieldCheckModifier('wil').bonus, -1, 'high stress penalizes willpower');
c.injuries.push({ name: 'Тяжёлое полевое ранение', day: 2 });
assert.equal(sandbox.getFieldCheckModifier('str').bonus, -1, 'injury penalizes strength');
assert.equal(sandbox.getFieldCheckModifier('dex').bonus, -1, 'injury penalizes dexterity');
assert.equal(sandbox.getFieldCheckModifier('int').bonus, 0, 'unrelated checks are not penalized by injury');
assert.equal(sandbox.fieldRest().ok, true, 'rest works outside combat');
assert.equal(c.fatigue, 0);
assert.equal(c.stress, 45);
assert.equal(c.hp, 16, 'rest heals fifteen percent of max HP, rounded down');
assert.equal(c.injuries.length, 0);
assert.equal(c.conditions.includes('Ранение'), false);
assert.equal(sandbox.lastTimeAdvance.minutes, 360, 'rest advances six in-game hours');
sandbox.GAME.mode = 'combat';
assert.equal(sandbox.fieldRest().ok, false, 'rest is blocked during combat');
const app = fs.readFileSync(path.join(root, 'js/app.js'), 'utf8');
assert.match(app, /fatigue:\s*0,\s*stress:\s*0,\s*fieldClockMinutes:\s*0,\s*injuries:\s*\[\]/, 'new characters initialize field state');
assert.match(app, /SAVE_VERSION\s*=\s*14/, 'save version is incremented for migration');
assert.match(app, /fieldClockMinutes/, 'save migration normalizes new field state');
console.log('Field condition: normalization, time-based fatigue, check penalties, injury recovery, combat restriction and save migration — PASS.');
