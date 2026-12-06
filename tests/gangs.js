const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
// 1. gang alert: walk Roger next to one idle poacher, see how many wake up
const al=await p.evaluate(()=>{const G=T.G,P=G.P;P.inv=1e9;const e=G.en.find(o=>o.st==='idle');P.x=e.x-200;P.y=e.y;return G.en.filter(o=>o.st==='idle').length});
await p.waitForTimeout(500);
console.log('idle before/after alert',al,await p.evaluate(()=>T.G.en.filter(o=>o.st==='idle').length));
// 2. turn-taking: 12 melee poachers on Roger; sample the most winding at once and warning marks
await p.evaluate(()=>{const G=T.G,P=G.P;let i=0;for(const e of G.en){if(e.T.ranged||e.boss)continue;if(i++>=12)break;e.st='chase';e.x=P.x+(Math.random()-.5)*160;e.y=P.y+(Math.random()-.5)*80;e.cd=.1}});
let mx=0,marks=0;for(let i=0;i<40;i++){await p.waitForTimeout(100);const r=await p.evaluate(()=>[T.G.en.filter(e=>e.st==='wind').length,document.querySelectorAll('.wm').length]);mx=Math.max(mx,r[0]);marks=Math.max(marks,r[1])}
await p.screenshot({path:D+'crowd.png'});
console.log('most winding at once',mx,'most warning marks',marks);
// 3. free finish after a 10 chain
const ff=await p.evaluate(()=>{const G=T.G;G.hits=0;G.free=0;T.chain(19);const a=G.free;T.chain(1);return [a,G.free]});
await p.waitForTimeout(200);
const fin=await p.evaluate(()=>{const G=T.G;const on=document.querySelector('#fin').classList.contains('on');const k0=G.fin;T.finish();return {btn:on,used:G.fin-k0,free:G.free,cine:G.cine>0}});
console.log('free finish granted at 20',ff,fin);
await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(800);
console.log('stuck marks after',await p.evaluate(()=>document.querySelectorAll('.wm').length-T.G.en.filter(e=>e.st==='wind').length));
// 4. level can be won: daze-and-timeout everyone, wreck objectives
const w=await p.evaluate(()=>{const G=T.G;for(const e of G.en)if(e.st!=='dead'){T.damage(e,99999,1);e.tt=.05}return G.en.length});
await p.waitForTimeout(6000);
console.log('total poachers',w,await p.evaluate(()=>({alive:T.G.en.filter(e=>e.st!=='dead').length,run:T.G.run,end:document.querySelector('#end').classList.contains('on'),endT:document.querySelector('#endT').textContent,obj:document.querySelector('#obj').textContent})));
console.log('errors:',errs);await b.close()})();
