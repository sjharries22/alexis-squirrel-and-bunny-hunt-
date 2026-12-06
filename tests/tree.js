// tree kill: frames from both sides
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});const dev=process.argv[2]||'iPhone 13 landscape';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);const how=process.argv[3]||'1';if(how==='K')await p.tap('#startK');else{await p.tap('#start');if(+how>1){await p.waitForTimeout(800);await p.evaluate(m=>{mission=m;build()},+how)}}await p.waitForTimeout(2600);
for(const [ki,side] of [1,-1].entries()){
 const r=await p.evaluate(([side])=>{var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  const cs=G.E.filter(o=>o.kind==='tree'&&!o.spk&&o.x>300&&o.x<2300&&o.y>450&&o.y<1700);
  let o=null,bm=-1;for(const c of cs){let m=1e9;for(const q of G.E)if(q!==c&&q.kind!=='enemy'&&q.kind!=='player'&&q.kind!=='animal')m=Math.min(m,Math.hypot(q.x-c.x,(q.y-c.y)*1.4));if(m>bm){bm=m;o=c}}
  P.x=o.x-side*150;P.y=o.y+20;P.face=side;T.setW('fist');const e=T.enemy('trapper',o.x-side*70,o.y+24,'chase');T.damage(e,99999,side);e.kx=0;G.hits=0;G.forceS=1;G.lsk=null;T.finish();G.forceS=null;window._e=e;window._so=o;
  return {name:G.so&&G.so.kind,cine:+G.cine.toFixed(2),iso:Math.round(bm),S:+o.s.toFixed(2),k:G.B.k}},[side]);
 let t=0;for(let i=0;i<12;i++){const at=180+i*250;await p.waitForTimeout(at-t);t=at;await p.screenshot({path:D+'tr'+how+'-'+ki+'-'+i+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(900);
 // walk away and check the body stays on the tree, and the tree is not picked again
 const after=await p.evaluate(()=>{const o=window._so,e=window._e,G=T.G;const e2=T.enemy('trapper',o.x-60,o.y+24,'chase');const ns=T.nearS(e2);e2.st='dead';e2.node.remove();return {pose:G.P.pose,inTree:e.node.parentNode===o.node,spk:o.spk,again:ns===o,run:G.run,kids:o.node.children.length}});
 console.log(side,JSON.stringify(r),JSON.stringify(after));
 await p.evaluate(()=>{const P=T.G.P,o=window._so;P.x=o.x+170;P.y=o.y+70});await p.waitForTimeout(700);await p.screenshot({path:D+'tr-'+ki+'-12.png'})}
console.log('errors:',errs);await b.close()})();
