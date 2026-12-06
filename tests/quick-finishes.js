const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const setup=`var G=T.G,P=G.P;P.hp=100;P.inv=99;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));if(m>bs){bs=m;P.x=x;P.y=y}}}P.face=1;`;
for(const [q,wk] of [[0,'fist'],[1,'fist'],[2,'fist'],[3,'fist'],[4,'fist'],[-1,'gun']]){
 const r0=await p.evaluate(([q,wk,setup])=>{eval(setup);T.setW(wk);const e=T.enemy('trapper',P.x+100,P.y,'chase');T.damage(e,9999,1);e.kx=0;const o=T.enemy('thug',P.x+620,P.y,'chase');o.cd=99;o.st='stun';o.tt=99;window._o=o;G.hits=5;G.forceQ=q;const f0=G.fin;T.finish();G.forceQ=null;window._e=e;return {cine:G.cine>0,fin:G.fin-f0,hits:G.hits,st:e.st}},[q,wk,setup]);
 await p.waitForTimeout(260);await p.screenshot({path:D+'qk-'+q+'-a.png'});await p.waitForTimeout(500);await p.screenshot({path:D+'qk-'+q+'-b.png'});
 await p.waitForTimeout(3200);
 console.log(q,wk,JSON.stringify(r0),await p.evaluate(()=>({gone:!window._e.node.isConnected,run:T.G.run,other:window._o.st+':'+window._o.hp})));
 await p.evaluate(()=>{const o=window._o;if(o.st!=='dead'){o.st='dead';o.node.remove()}})}
// rule check: no chain -> long finisher; chain but nobody else fighting -> long; chain + others -> quick; muscle -> long
const rule=async(hits,others,ty)=>{const r=await p.evaluate(([hits,others,ty,setup])=>{eval(setup);T.setW('fist');const e=T.enemy(ty,P.x+100,P.y,'chase');T.damage(e,99999,1);e.kx=0;let o=null;if(others){o=T.enemy('thug',P.x+300,P.y,'chase');o.st='stun';o.tt=99}G.hits=hits;T.finish();const long=G.cine>0;window._o=o;return long?'long':'quick'},[hits,others,ty,setup]);
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(600);await p.evaluate(()=>{const o=window._o;if(o&&o.st!=='dead'){o.st='dead';o.node.remove()}});return r};
console.log('no chain, others:',await rule(0,1,'trapper'),'| chain, alone:',await rule(6,0,'trapper'),'| chain, others:',await rule(6,1,'trapper'),'| chain, others, Harry Bones:',await rule(6,1,'muscle'));
console.log('errors:',errs);await b.close()})();
