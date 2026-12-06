// stampede: frames and bookkeeping
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});const dev=process.argv[2]||'iPhone 13 landscape',tag=process.argv[3]||'st';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const setup=`var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));for(const o of G.en)if(o.st==='dead')m=Math.min(m,Math.hypot(o.x-x,o.y-y));if(m>bs){bs=m;P.x=x;P.y=y}}}`;
const r0=await p.evaluate((setup)=>{eval(setup);window._t=[['trapper',-260,-40],['thug',-150,60],['hunter',120,-50],['bomber',210,40],['trapper',300,-20],['muscle',60,70]].map(([ty,dx,dy])=>{const e=T.enemy(ty,P.x+dx,P.y+dy,'chase');e.st='stun';e.tt=99;return e});
  window._far=T.enemy('trapper',P.x+1500,P.y,'chase');window._far.st='stun';window._far.tt=99;return {kills:G.kills,score:G.score}},setup);
await p.waitForTimeout(500);await p.evaluate(()=>{T.G.rage=100;T.rageUI()});await p.dispatchEvent('#ram','pointerdown');
let t=0;for(let j=0;j<16;j++){const at=150+j*270;await p.waitForTimeout(at-t);t=at;await p.screenshot({path:D+tag+'-'+j+'.png'})}
await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(900);await p.screenshot({path:D+tag+'-16.png'});
console.log(JSON.stringify(r0),JSON.stringify(await p.evaluate(()=>({kills:T.G.kills,rage:T.G.rage,hits:T.G.hits,states:window._t.map(e=>e.type+':'+e.st+':'+e.hp).join(' '),far:window._far.st,pose:T.G.P.pose,overlay:!!document.getElementById('stamp'),bodyCine:document.body.classList.contains('cine'),run:T.G.run}))));
// empty screen
await p.evaluate(()=>{for(const e of T.G.en)if(e.st!=='dead'){e.x=200;e.y=1800}T.G.rage=100;T.rageUI();T.stampede()});await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(600);
console.log('empty:',JSON.stringify(await p.evaluate(()=>({run:T.G.run,overlay:!!document.getElementById('stamp'),rage:T.G.rage}))));
console.log('errors:',errs);await b.close()})();
