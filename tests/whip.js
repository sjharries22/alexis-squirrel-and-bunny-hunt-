// whip finisher: screen smash
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});const dev=process.argv[2]||'iPhone 13 landscape',tag=process.argv[3]||'ws';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const setup=`var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));for(const o of G.en)if(o.st==='dead')m=Math.min(m,Math.hypot(o.x-x,o.y-y));if(m>bs){bs=m;P.x=x;P.y=y}}}`;
for(const side of [1,-1]){
 const r=await p.evaluate(([side,setup])=>{eval(setup);P.face=side;T.setW('whip');const e=T.enemy('trapper',P.x+100*side,P.y,'chase');T.damage(e,9999,side);e.kx=0;G.hits=0;G.forceR=['whip',0];T.finish();G.forceR=null;window._e=e;return {cine:+G.cine.toFixed(2)}},[side,setup]);
 const N=16;let t=0;for(let j=0;j<N;j++){const at=1000+j*200;await p.waitForTimeout(Math.max(0,at-t));t=at;await p.screenshot({path:D+'cam-'+tag+(side>0?'a':'b')+'-0-'+j+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(1300);
 console.log(side,JSON.stringify(r),JSON.stringify(await p.evaluate(()=>({pose:T.G.P.pose,wp:T.G.P.el.select('.wp').style('display'),st:window._e.st,smash:!!document.getElementById('smash'),fx:T.G&&document.querySelectorAll('#smash *').length}))))}
console.log('errors:',errs);await b.close()})();
