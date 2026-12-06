// environment finisher odds: a finisher uses nearby scenery 30% of the time (15% if it is the same kind as last time)
const {chromium,devices}=require('playwright');
const N=__dirname+'/';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const fails=[];
// [random roll, same kind as last time?, expect scenery used]
for(const [roll,same,want] of [[.29,0,1],[.31,0,0],[.6,0,0],[.14,1,1],[.16,1,0],[.29,1,0]]){
 const r=await p.evaluate(([roll,same])=>{const G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  const cs=G.E.filter(o=>o.kind==='tree'&&!o.spk&&o.x>300&&o.x<2300&&o.y>450&&o.y<1700);let o=null,bm=-1;for(const c of cs){let m=1e9;for(const q of G.E)if(q!==c&&q.kind!=='enemy'&&q.kind!=='player'&&q.kind!=='animal')m=Math.min(m,Math.hypot(q.x-c.x,(q.y-c.y)*1.4));if(m>bm){bm=m;o=c}}
  P.x=o.x-150;P.y=o.y+20;P.face=1;T.setW('fist');const e=T.enemy('trapper',o.x-70,o.y+24,'chase');T.damage(e,99999,1);e.kx=0;G.hits=0;const hid=G.E.filter(q=>q!==o&&!q.spk&&['tree','rock','bush','barrel','truck','cage'].includes(q.kind));hid.forEach(q=>q.spk=1);G.lsk=same?'tree':null;const near=T.nearS(e);const lsk=G.lsk;const mr=Math.random;Math.random=()=>roll;try{T.finish()}finally{Math.random=mr;hid.forEach(q=>q.spk=0)}
  return {near:near&&near.kind,lsk,used:G.so?G.so.kind:null}},[roll,same]);
 const ok=!!r.near&&(!same||r.lsk===r.near)&&(!!r.used===!!want);console.log(roll,same?'same kind':'new kind','near:',r.near,'used:',r.used,ok?'OK':'FAIL');if(!ok)fails.push(roll);
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:25000});await p.waitForTimeout(600)}
if(fails.length)errs.push('odds wrong for '+fails.join(','));
console.log('errors:',errs);await b.close()})();
