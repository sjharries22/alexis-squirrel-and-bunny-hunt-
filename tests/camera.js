// camera review: frames through every long finisher
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
const dev=process.argv[2]||'iPhone 13 landscape',tag=process.argv[3]||'ph',only=process.argv[4]?process.argv[4].split('|'):null;
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
let list=await p.evaluate(()=>{const a=T.FIN.map((f,i)=>['c',i,f[0],f[2]]);for(const k of ['fist','shovel','gun','saw','mg'])T.FINR[k].forEach((f,i)=>a.push([k,i,f[0],f[2]]));return a});
if(only)list=list.filter(l=>only.includes(l[2]));const names=[];
for(const [n,[k,i,name,dur]] of list.entries()){
 const r=await p.evaluate(([k,i,n])=>{var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));for(const o of G.en)if(o.st==='dead')m=Math.min(m,Math.hypot(o.x-x,o.y-y));if(m>bs){bs=m;P.x=x;P.y=y}}}
  const side=n%2?-1:1;P.face=side;T.setW(k==='c'?'fist':k);const e=T.enemy('trapper',P.x+100*side,P.y,'chase');T.damage(e,9999,side);e.kx=0;G.hits=0;if(k==='c')G.force=i;else G.forceR=[k,i];T.finish();G.force=null;G.forceR=null;window._e=e;return +G.cine.toFixed(2)},[k,i,n]);
 const N=8,d=r*1000;let t=0,zs=[];for(let j=0;j<N;j++){const at=Math.round(d*(j+.7)/N);await p.waitForTimeout(at-t);t=at;await p.screenshot({path:D+'cam-'+tag+'-'+n+'-'+j+'.png'});zs.push(await p.evaluate(()=>+(1+T.G.za).toFixed(2)))}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(1300);names.push(n+' '+name+' z:'+zs.join(' '));
 await p.evaluate(()=>{T.G.P.pose=null})}
console.log(names.join('\n'));console.log('errors:',errs);await b.close()})();
