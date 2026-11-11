'use strict';
const fs=require('node:fs');const path=require('node:path');const root=path.resolve(__dirname,'..');
const css=fs.readFileSync(path.join(root,'css/imperial-gothic-release-4.css'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const checks=[
 ['visual stylesheet is linked once and after all legacy layers',html.split('css/imperial-gothic-release-4.css').length-1===1 && html.indexOf('css/imperial-gothic-release-4.css')>html.indexOf('css/style-release-3-1.css')],
 ['imperial palette tokens exist',/--ig-void:/.test(css)&&/--ig-blood:/.test(css)&&/--ig-brass:/.test(css)&&/--ig-parchment:/.test(css)],
 ['core game layout, panels, navigation and combat receive visual rules',/\.app-shell/.test(css)&&/\.panel-head/.test(css)&&/\.nav-btn/.test(css)&&/\.combat-header/.test(css)],
 ['main menu and briefing receive gothic presentation',/\.imperial-start/.test(css)&&/\.imperial-briefing/.test(css)&&/\.imperial-service-nav/.test(css)],
 ['mobile layouts are defined',/@media\(max-width:920px\)/.test(css)&&/@media\(max-width:680px\)/.test(css)],
 ['reduced-motion accessibility is respected',/@media\(prefers-reduced-motion:reduce\)/.test(css)],
 ['CSS braces are balanced', (css.match(/{/g)||[]).length===(css.match(/}/g)||[]).length],
 ['no external fonts or network resources are introduced',!/@import\s+url|https?:\/\//i.test(css)]
];
let fail=0;for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${name}`);if(!ok)fail++;}
console.log(`Visual regression: ${checks.length-fail}/${checks.length} passed`);process.exitCode=fail?1:0;
