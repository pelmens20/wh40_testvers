#!/usr/bin/env node
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const rootFiles = fs.readdirSync(root, {withFileTypes:true}).filter(x => x.isFile()).map(x => x.name).sort();
const expected = ['.gitattributes','.gitignore','README.md','index.html','launch_server.py','start_game.bat'].sort();
assert.deepEqual(rootFiles, expected, `Project root must stay tidy. Found: ${rootFiles.join(', ')}`);
assert.ok(fs.existsSync(path.join(root,'tools','IMPORT_ASSETS.bat')), 'manual resource importer must live under tools/');
assert.ok(!fs.existsSync(path.join(root,'QA')), 'legacy QA captures must not remain beside the README');
assert.ok(fs.existsSync(path.join(root,'docs','reports','archive','legacy-browser-e2e')), 'historical browser artifacts must be archived and clearly separated');
assert.ok(fs.existsSync(path.join(root,'docs','reports','RELEASE_10_0_CHANGELOG.md')), 'current release changelog must live under docs/reports');
assert.match(fs.readFileSync(path.join(root,'tests','run-qa.cjs'),'utf8'), /TEST_RESULTS_RELEASE_16_0\.md/, 'QA runner must write the current release report under docs/reports');
const assetReport = fs.readFileSync(path.join(root,'docs','reports','ASSET_IMPORT_REPORT.txt'), 'utf8');
assert.match(assetReport, /PACKAGE ASSET SNAPSHOT/, 'asset report must describe the packaged files, not a user PC scan');
if (fs.existsSync(path.join(root,'assets'))) {
  assert.match(assetReport, /Файлов из инвентаря в релизе: 16/, 'full asset report must reflect the 16 packaged inventory files');
  assert.match(assetReport, /Отсутствующих необязательных графических ресурсов: 110/, 'full asset report must disclose missing optional artwork');
} else {
  assert.match(assetReport, /CODE-ONLY PACKAGE ASSET SNAPSHOT/, 'code-only archive must disclose that media is intentionally excluded');
  assert.match(assetReport, /Bundled media files: 0/, 'code-only archive must not claim to contain media');
}
console.log('PASS release package structure: project root is tidy; auxiliary tools and reports are organized; asset snapshot is clearly scoped to packaged files.');
