// fire ant finisher frames
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});const dev=process.argv[2]||'iPhone 13 landscape';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const setup=`var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));for(const o of G.en)if(o.st==='dead')m=Math.min(m,Math.hypot(o.x-x,o.y-y));if(m>bs){bs=m;P.x=x;P.y=y}}}`;
for(const [n,[ty,side]] of [['trapper',1],['muscle',-1],['hunter',1]].entries()){
 const r=await p.evaluate(([ty,side,setup])=>{eval(setup);const idx=T.FIN.findIndex(f=>f[0]==='FIRE ANT PICNIC');P.face=side;T.setW('fist');const e=T.enemy(ty,P.x+100*side,P.y,'chase');T.damage(e,99999,side);e.kx=0;G.hits=0;G.force=idx;T.finish();G.force=null;window._e=e;return {idx,cine:+G.cine.toFixed(2),n:T.FIN.length}},[ty,side,setup]);
 let t=0;for(let j=0;j<16;j++){const at=200+j*260;await p.waitForTimeout(at-t);t=at;await p.screenshot({path:D+'an-'+n+'-'+j+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(1200);
 console.log(ty,JSON.stringify(r),JSON.stringify(await p.evaluate(()=>({pose:T.G.P.pose,st:window._e.st,clip:!!document.getElementById('antc'),fxKids:document.querySelectorAll('path[d^="M-3.4 0a2"]').length,run:T.G.run}))))}
console.log('errors:',errs);await b.close()})();
