// spear: reach and damage, and its finisher (impaled, spear planted upright, body left standing on it), from both sides
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});const dev=process.argv[2]||'iPhone 13 landscape';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const setup=`var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));for(const o of G.en)if(o.st==='dead')m=Math.min(m,Math.hypot(o.x-x,o.y-y));if(m>bs){bs=m;P.x=x;P.y=y}}}`;
// 1. hits near and far, and uses go down
console.log('hit:',JSON.stringify(await p.evaluate((setup)=>{eval(setup);P.face=1;T.setW('spear');const near=T.enemy('muscle',P.x+70,P.y,'chase'),far=T.enemy('muscle',P.x+165,P.y,'chase'),out_=T.enemy('muscle',P.x+240,P.y,'chase');
 for(const e of [near,far,out_]){e.st='stun';e.tt=99}P.atk=0;P.combo=0;P.lastHit=-9;const u0=P.uses;T.attack();const r={near:near.max-near.hp,far:far.max-far.hp,beyond:out_.max-out_.hp,uses:u0+'>'+P.uses,name:document.getElementById('wpn').textContent};for(const e of [near,far,out_]){e.st='dead';e.node.remove()}return r},setup)));
await p.waitForTimeout(400);await p.screenshot({path:D+'spear-held.png'});
// 2. the finisher from each side
for(const side of [1,-1]){
 const r=await p.evaluate(([side,setup])=>{eval(setup);P.face=side;T.setW('spear');const e=T.enemy('trapper',P.x+100*side,P.y,'chase');T.damage(e,9999,side);e.kx=0;G.hits=0;const nd=G.E.filter(o=>o.kind==='deco').length;
  G.forceR=['spear',0];T.finish();G.forceR=null;window._e=e;window._nd=nd;return {cine:+G.cine.toFixed(2),name:T.FINR.spear[0][0]}},[side,setup]);
 const n=10,d=r.cine*1000;let t=0;for(let j=0;j<n;j++){const at=Math.round(d*(j+.6)/n);await p.waitForTimeout(at-t);t=at;await p.screenshot({path:D+'spear-'+(side>0?'R':'L')+'-'+j+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(800);
 console.log(r.name,side>0?'right:':'left:',JSON.stringify(await p.evaluate(()=>{const e=window._e,G=T.G,dk=G.E.filter(o=>o.kind==='deco');const host=dk.find(o=>o.node.contains(e.node));
  return {st:e.st,pose:G.P.pose,wp:G.P.el.select('.wp').style('display'),newDeco:dk.length-window._nd,bodyOnSpear:!!host,bodyBox:host?(()=>{const b=e.node.getBBox();return Math.round(b.width)+'x'+Math.round(b.height)})():null,run:G.run}})));
 await p.screenshot({path:D+'spear-'+(side>0?'R':'L')+'-after.png'})}
console.log('errors:',errs);await b.close()})();
