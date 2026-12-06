// TROPHY SELFIE finisher: gorilla pulls the head off (spine attached), the screen cuts to the phone's camera, then the post; from both sides
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
const dev=process.argv[2]||'iPhone 13 landscape';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const out=[];
for(const side of [1,-1]){
 await p.evaluate(side=>{const G=T.G,P=G.P;P.hp=100;P.inv=99;for(const o of G.en)if(o.st!=='dead'){o.x=150;o.y=1850;o.st='idle'}
  P.x=1200;P.y=900;P.face=side;T.setW('fist');const e=T.enemy('hunter',P.x+side*100,P.y,'chase');T.damage(e,99999,1);e.kx=0;G.force=T.FIN.findIndex(f=>f[0]==='TROPHY SELFIE');T.finish();G.force=null;window._e=e},side);
 const tag=side>0?'R':'L',seen={};
 for(const [ms,nm] of [[1450,'tug'],[2050,'rip'],[2600,'phone'],[3400,'camera'],[4000,'shutter'],[5600,'post'],[6500,'walk']]){
  await p.waitForTimeout(ms-(Object.keys(seen).length?seen.last:0));seen.last=ms;seen[nm]=await p.evaluate(()=>!!document.querySelector('#selfie'));await p.screenshot({path:D+'selfie-'+tag+'-'+nm+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:15000});await p.waitForTimeout(1500);
 const r=await p.evaluate(()=>({st:window._e.st,head:!window._e.el.select('.head').empty(),overlay:!!document.querySelector('#selfie'),pose:T.G.P.pose}));
 const ok=!seen.rip&&seen.camera&&seen.post&&r.st==='dead'&&!r.head&&!r.overlay&&r.pose==null;out.push(tag+' '+JSON.stringify(r)+(ok?' OK':' BAD '+JSON.stringify(seen)));if(!ok)errs.push('selfie '+tag+' wrong')}
console.log(out.join(' | '),'errors:',errs);await b.close()})();
