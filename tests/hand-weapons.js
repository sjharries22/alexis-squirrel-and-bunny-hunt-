// four new hand weapons: hits and finishers
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});const dev=process.argv[2]||'iPhone 13 landscape',tag=process.argv[3]||'w4';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const setup=`var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));for(const o of G.en)if(o.st==='dead')m=Math.min(m,Math.hypot(o.x-x,o.y-y));if(m>bs){bs=m;P.x=x;P.y=y}}}`;
// 1. each weapon hits, and the whip reaches further
console.log(JSON.stringify(await p.evaluate((setup)=>{eval(setup);const out={};for(const k of ['bat','pick','mach','whip','shovel']){P.face=1;T.setW(k);const near=T.enemy('muscle',P.x+70,P.y,'chase'),far=T.enemy('muscle',P.x+190,P.y,'chase');near.st=far.st='stun';near.tt=far.tt=99;P.atk=0;P.combo=0;P.lastHit=-9;const u0=P.uses;T.attack();out[k]={near:near.max-near.hp,far:far.max-far.hp,uses:u0+'>'+P.uses,name:document.getElementById('wpn').textContent};for(const e of [near,far]){e.st='dead';e.node.remove()}}return out},setup)));
await p.screenshot({path:D+tag+'-held.png'});
// 2. finishers
const names=[];
for(const [n,k] of ['bat','pick','mach','whip'].entries()){
 const r=await p.evaluate(([k,n,setup])=>{eval(setup);const side=n%2?-1:1;P.face=side;T.setW(k);const e=T.enemy('trapper',P.x+100*side,P.y,'chase');T.damage(e,9999,side);e.kx=0;G.hits=0;window._o=[];
  if(k==='bat')for(const [dx,dy] of [[330,20],[430,45],[520,60]]){const o=T.enemy('thug',P.x+side*dx,P.y+dy,'chase');o.cd=99;o.st='stun';o.tt=99;window._o.push(o)}
  G.forceR=[k,0];T.finish();G.forceR=null;window._e=e;return {cine:+G.cine.toFixed(2),name:T.FINR[k][0][0]}},[k,n,setup]);
 const N=8,d=r.cine*1000;let t=0;for(let j=0;j<N;j++){const at=Math.round(d*(j+.7)/N);await p.waitForTimeout(at-t);t=at;await p.screenshot({path:D+'cam-'+tag+'-'+n+'-'+j+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(1300);
 names.push(r.name+' '+JSON.stringify(await p.evaluate(()=>({pose:T.G.P.pose,wp:T.G.P.el.select('.wp').style('display'),st:window._e.st,others:window._o.map(o=>o.st+':'+o.hp).join(',')}))));
 await p.evaluate(()=>{for(const o of window._o)if(o.st!=='dead'){o.st='dead';o.node.remove()}})}
console.log(names.join('\n'));console.log('errors:',errs);await b.close()})();
