// Daily hunt: today's twist shows on the title, applies in the run, the run lasts 2 minutes, the day streak counts days in a row.
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[process.argv[2]||'iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
const url='file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test';
await p.goto(url);await p.waitForTimeout(1200);
// yesterday played, streak 4: title should offer to keep it
await p.evaluate(()=>{localStorage.setItem('rs-daily',JSON.stringify({last:T.dayN()-1,streak:4}))});await p.reload();await p.waitForTimeout(1200);
console.log('title line:',await p.textContent('#daily'));await p.screenshot({path:D+'daily-title.png'});
await p.tap('#startD');await p.waitForTimeout(800);
const today=await p.evaluate(()=>{const G=T.G;return{mode:T.mode,twist:G.tw.n,weapon:G.P.wk,dm:G.dm||1,arm:G.arm||1,mis:document.getElementById('mis').textContent,obj:document.getElementById('obj').textContent,crates:G.pick.map(x=>x.wk).filter(Boolean).join(',')}});
console.log('today:',today);
// every twist applies without error, and weapon twists fill every crate
console.log('all twists:',await p.evaluate(()=>T.TW.map(t=>{const G=T.G,o=G.tw;G.tw=t;try{if(t.f)t.f();T.dropW(G.P.x+300,G.P.y);const k=G.pick[G.pick.length-1].wk;G.tw=o;return t.n+(t.w?'='+k:'')}catch(x){G.tw=o;return t.n+' ERR '+x.message}}).join(' | ')));
// same map for the same day: two builds give the same first crate spots
await p.waitForTimeout(3000);await p.screenshot({path:D+'daily-run.png'});
console.log('running:',await p.evaluate(()=>({alive:T.G.en.filter(e=>e.st!=='dead').length,time:document.getElementById('time').textContent})));
// time's up
await p.evaluate(()=>{const G=T.G;G.P.inv=99;G.kills=7;G.time=T.KT-.05});await p.waitForTimeout(2600);
console.log('end:',await p.evaluate(()=>({t:document.getElementById('endT').textContent,s:document.getElementById('endS').textContent,big:document.getElementById('tmBig').textContent,streak:T.dget()})));
await p.screenshot({path:D+'daily-end.png'});
// playing again the same day keeps the streak at 5
await p.tap('#endB');await p.waitForTimeout(500);await p.evaluate(()=>{T.G.time=T.KT-.05});await p.waitForTimeout(2600);
console.log('same day again:',await p.evaluate(()=>T.dget().streak));
// a missed day resets to 1
await p.evaluate(()=>{localStorage.setItem('rs-daily',JSON.stringify({last:T.dayN()-3,streak:9}))});console.log('after a gap:',await p.evaluate(()=>T.dailyEnd()));
await p.tap('#endM');await p.waitForTimeout(400);await p.tap('#startK');await p.waitForTimeout(500);
console.log('kill count unaffected:',await p.evaluate(()=>({tw:T.G.tw,mis:document.getElementById('mis').textContent,obj:document.getElementById('obj').textContent})));
console.log('errors:',errs);await b.close()})();
