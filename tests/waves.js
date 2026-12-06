// Waves (survival) mode: waves start, grow, clear, give health; upgrade pick every 3rd wave; boss on wave 5; death ends the run.
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[process.argv[2]||'iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);
console.log('waves button:',await p.isVisible('#startW'));
await p.tap('#startW');await p.waitForTimeout(500);
console.log('start:',await p.evaluate(()=>{const G=T.G;return{mode:T.mode,lives:G.lives,wave:G.wave,enemies:G.en.length,obj:document.getElementById('obj').textContent,mis:document.getElementById('mis').textContent}}));
await p.waitForTimeout(4500);
console.log('wave 1 running:',await p.evaluate(()=>{const G=T.G;return{wave:G.wave,queued:G.wq,alive:G.en.filter(e=>e.st!=='dead').length,obj:document.getElementById('obj').textContent}}));
await p.screenshot({path:D+'waves-1.png'});
// kill everything in waves 1-3 and check clear, heal and the upgrade card
const clearWave=()=>p.evaluate(()=>{const G=T.G;G.P.inv=99;G.wq=0;for(const e of G.en)if(e.st!=='dead'){e.st='dead';e.node.remove()}});
await p.evaluate(()=>{T.G.P.hp=40});await clearWave();await p.waitForTimeout(400);
console.log('wave 1 cleared:',await p.evaluate(()=>{const G=T.G;return{cleared:G.wd,hp:G.P.hp,crates:G.pick.length,waitingNext:G.wt>0}}));
await p.waitForTimeout(3500);console.log('wave 2 size:',await p.evaluate(()=>T.G.wave+' / '+(T.G.wq+T.G.en.filter(e=>e.st!=='dead').length)));
await clearWave();await p.waitForTimeout(3600);await clearWave();await p.waitForTimeout(1800);
console.log('upgrade card:',await p.evaluate(()=>({on:document.getElementById('perk').classList.contains('on'),paused:T.G.pk,choices:[...document.querySelectorAll('#perkL button')].map(b=>b.textContent)})));
await p.screenshot({path:D+'waves-perk.png'});
const t0=await p.evaluate(()=>T.G.t);await p.waitForTimeout(600);console.log('game paused while choosing:',await p.evaluate(t0=>T.G.t===t0,t0));
// pick Heavy hands via its effect and check damage goes up
await p.evaluate(()=>{const h=T.PERKS.find(x=>x.k==='heavy');T.takePerk(h)});
console.log('after pick:',await p.evaluate(()=>{const G=T.G,e=T.enemy('trapper',G.P.x+600,G.P.y,'idle'),h0=e.hp;T.damage(e,10,1);const r={card:document.getElementById('perk').classList.contains('on'),dm:G.dm,hit10:h0-e.hp};e.st='dead';e.node.remove();return r}));
// every perk applies without error
console.log('all perks:',await p.evaluate(()=>{const G=T.G;G.pk=1;const out=[];for(const k of T.PERKS){try{k.f();out.push(k.k)}catch(x){out.push(k.k+' ERR '+x.message)}}G.pk=0;return out.join(',')+' lives '+G.lives+' arm '+G.arm}));
// jump to wave 5: boss
await p.evaluate(()=>{const G=T.G;G.wave=4;G.wq=0;for(const e of G.en)if(e.st!=='dead'){e.st='dead';e.node.remove()}G.wt=.1});await p.waitForTimeout(600);
console.log('wave 5:',await p.evaluate(()=>{const G=T.G,bs=G.en.filter(e=>e.boss&&e.st!=='dead');return{wave:G.wave,boss:bs.map(e=>e.name+' hp '+e.max),bar:getComputedStyle(document.getElementById('boss')).display}}));
await p.screenshot({path:D+'waves-boss.png'});
// death ends the run with a board
await p.evaluate(()=>{const G=T.G;G.lives=1;G.P.inv=0;G.P.hp=5;T.hurt(50,1,0)});await p.waitForTimeout(2600);
console.log('end:',await p.evaluate(()=>({on:document.getElementById('end').classList.contains('on'),t:document.getElementById('endT').textContent,s:document.getElementById('endS').textContent,big:document.getElementById('tmBig').textContent,lb:document.getElementById('lbT').textContent})));
await p.screenshot({path:D+'waves-end.png'});
await p.tap('#endM');await p.waitForTimeout(400);await p.tap('#startK');await p.waitForTimeout(600);
console.log('kill count unaffected:',await p.evaluate(()=>({mode:T.mode,lives:T.G.lives,wave:T.G.wave,mis:document.getElementById('mis').textContent})));
console.log('errors:',errs);await b.close()})();
