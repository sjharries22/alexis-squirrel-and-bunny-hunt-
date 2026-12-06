const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
const LIST=[['fist',0],['fist',1],['fist',2],['shovel',0],['shovel',1],['gun',0],['gun',1],['saw',0],['saw',1]];
(async()=>{const b=await chromium.launch();
for(const [nm,dev] of [['phone',devices['iPhone 13']],['ipad',devices['iPad (gen 7) landscape']]]){
const c=await b.newContext({...dev,deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1500);
const disc=await p.textContent('#disc');
await p.tap('#start');await p.waitForTimeout(2300);
await p.screenshot({path:D+nm+'-g-world.png'});
// combos: line up a tough target and swing 6 times
const combo=await p.evaluate(async()=>{const G=T.G,P=G.P,w=ms=>new Promise(r=>setTimeout(r,ms));for(const o of G.en){o.x=200;o.y=1800;o.st='idle'}P.hp=100;P.x=1300;P.y=900;P.face=1;T.setW('fist');
 const a=T.enemy('muscle',P.x+70,P.y,'idle'),b2=T.enemy('muscle',P.x-70,P.y,'idle');a.st='stun';a.tt=9;b2.st='stun';b2.tt=9;const out=[];
 for(let i=0;i<6;i++){P.atk=0;a.x=P.x+70;a.kx=0;b2.x=P.x-70;b2.kx=0;P.lastHit=G.t;T.attack();out.push(G.hits+':'+Math.round(a.hp)+'/'+Math.round(b2.hp));await w(120)}
 const shown=document.querySelector('#combo').textContent,on=document.querySelector('#combo').classList.contains('on');
 // dash
 P.dcd=0;a.x=P.x+150;a.kx=0;const x0=P.x,h0=a.hp;T.dash();await w(500);const dashed={moved:Math.round(P.x-x0),dmg:Math.round(h0-a.hp),hits:G.hits};
 await w(2200);return{out,shown,on,dashed,afterTimeout:G.hits,best:G.bestc}});
await p.screenshot({path:D+nm+'-g-combo.png'});
const out=[];let row=0;
for(const [wk,i] of LIST){
 const n=await p.evaluate(([wk,i,row])=>{const G=T.G,P=G.P;P.hp=100;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}P.x=900+row%3*300;P.y=500+row*110;P.face=1;T.setW(wk);const e=T.enemy(row%4===3?'muscle':['trapper','hunter','thug'][row%3],P.x+100,P.y,'chase');T.damage(e,999,1);e.kx=0;G.forceR=[wk,i];T.finish();G.forceR=null;window._e=e;return T.FINR[wk][i][0]},[wk,i,row]);row++;
 for(const k of 'abcd'){await p.waitForTimeout(k==='a'?500:560);if(nm==='phone'||k==='b'||k==='c')await p.screenshot({path:D+nm+'-r'+row+k+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:15000});await p.waitForTimeout(600);
 const st=await p.evaluate(()=>({pose:T.G.P.pose,st:window._e.st,hp:T.G.P.hp}));out.push(n+(st.pose==null&&st.st==='dead'?' ok':' BAD '+JSON.stringify(st)))}
const fin=await p.evaluate(()=>({fin:T.G.fin,disc:document.querySelector('#endS')?null:null,parts:T.G.parts.length}));
console.log(nm,disc,JSON.stringify(combo),out,fin,'errors:',errs);await c.close()}
await b.close()})();
