// finisher chain: after a finisher, Roger leaps into a finisher on the next dizzy poacher in reach, with no extra press
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const fails=[];
// [label, offsets of dizzy poachers from Roger]
// three close: all finished in one chain (a finisher can also take out a dizzy bystander), none left to wake up
// one too far: no chain, the far one's dizzy time runs out
// 'grizzly first': the chain starts with the two-grizzly finisher, whose bears walk across the next poachers
// 'selfie first': the chain starts with the gorilla selfie finisher, whose camera view covers the screen for a few seconds
for(const [label,offs,want,fn] of [['three close',[[70,0],[-120,30],[180,-30]],3],['one too far',[[70,0],[700,0]],1],['grizzly first',[[70,0],[-120,30],[180,-30]],3,'GRIZZLY CATCH'],['selfie first',[[70,0],[-120,30],[180,-30]],3,'TROPHY SELFIE']]){
 await p.evaluate(([offs,fn])=>{const G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=150;o.y=1850;o.st='idle'}
  P.x=1200;P.y=900;P.face=1;T.setW('fist');window._es=offs.map(([dx,dy])=>{const e=T.enemy('trapper',P.x+dx,P.y+dy,'chase');T.damage(e,99999,1);e.kx=0;return e});G.hits=0;G.fin0=G.fin;if(fn)G.force=T.FIN.findIndex(f=>f[0]===fn);T.finish();G.force=null},[offs,fn]);
 let shot=0;const t0=Date.now();while(Date.now()-t0<20000){await p.waitForTimeout(500);if(shot<24)await p.screenshot({path:D+'chain-'+label.replace(/ /g,'-')+'-'+(shot++)+'.png'})}
 const r=await p.evaluate(()=>({fin:T.G.fin-T.G.fin0,cn:T.G.cn,dead:window._es.map(e=>e.st),timedOut:window._es.filter(e=>e.st==='dead'&&e.tt<=0).length,run:T.G.run}));
 const ok=label!=='one too far'?r.fin>=2&&r.cn===r.fin&&r.timedOut===0&&r.dead.every(s=>s==='dead'):r.fin===1&&r.cn===1&&r.timedOut===1;console.log(label,JSON.stringify(r),ok?'OK':'FAIL');if(!ok)fails.push(label);
 await p.evaluate(()=>{for(const e of window._es)if(e.st!=='dead'){e.st='dead';e.node.remove()}})}
if(fails.length)errs.push('chain wrong: '+fails.join(','));
console.log('errors:',errs);await b.close()})();
