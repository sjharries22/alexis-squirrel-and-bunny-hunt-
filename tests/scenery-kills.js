// scenery kills: frames through each one
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
const kinds=process.argv[2]?process.argv[2].split(','):['tree','rock','barrel','truck','bush','cage'];const dev=process.argv[3]||'iPhone 13 landscape';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
for(const [ki,k] of kinds.entries()){
 const r=await p.evaluate(([k,ki])=>{var G=T.G,P=G.P;P.hp=100;P.inv=99;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  const side=ki%2?-1:1,cs=G.E.filter(o=>o.kind===k&&(k!=='cage'||!o.open)&&(k!=='truck'||o.hp>0)&&o.x>300&&o.x<2300&&o.y>350&&o.y<1700);if(!cs.length)return 'none';
  let o=null,bm=-1;for(const c of cs){let m=1e9;for(const q of G.E)if(q!==c&&q.kind!=='enemy'&&q.kind!=='player'&&q.kind!=='animal')m=Math.min(m,Math.hypot(q.x-c.x,(q.y-c.y)*1.4));if(m>bm){bm=m;o=c}}
  P.x=o.x-side*150;P.y=o.y+20;P.face=side;T.setW('fist');const e=T.enemy(ki===3?'muscle':'trapper',o.x-side*70,o.y+24,'chase');T.damage(e,99999,side);e.kx=0;G.hits=0;G.forceS=1;G.lsk=null;const c0=G.cages,h0=o.hp;T.finish();G.forceS=null;window._e=e;window._so=o;
  return {name:G.so&&G.so.kind,cine:+G.cine.toFixed(2),iso:Math.round(bm),c0,h0}},[k,ki]);
 if(r==='none'){console.log(k,'no object');continue}
 const N=8,dur=r.cine*1000;let t=0;for(let i=0;i<N;i++){const at=Math.round(dur*(i+.6)/N);await p.waitForTimeout(at-t);t=at;await p.screenshot({path:D+'sc-'+k+'-'+i+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(900);await p.screenshot({path:D+'sc-'+k+'-8.png'});
 console.log(k,JSON.stringify(r),JSON.stringify(await p.evaluate(()=>({pose:T.G.P.pose,gone:!window._e.node.isConnected,cages:T.G.cages,trucks:T.G.trucks,oh:window._so.hp,okind:window._so.kind,open:window._so.open,zz:+T.G.za.toFixed(2),run:T.G.run}))))}
console.log('errors:',errs);await b.close()})();
