const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const r=await p.evaluate(()=>{var G=T.G,P=G.P;const out={};P.hp=100;P.inv=99;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  P.x=1300;P.y=950;P.face=1;T.setW('fist');out.testDefault=T.FT;T.FT=5;
  const kill=(ty,hits)=>{const e=T.enemy(ty,P.x+400,P.y+300,'chase');G.hits=hits;const k0=G.kills;T.damage(e,99999,1);const r=e.st+(e.st==='dazed'?':'+e.tt:'')+' kills+'+(G.kills-k0);if(e.st!=='dead'){e.st='dead';e.node.remove()}return r};
  out.chain0=kill('trapper',0);out.chain4=kill('trapper',4);out.chain5=kill('trapper',5);out.chain12=kill('thug',12);out.harry0=kill('muscle',0);out.boss0=kill('boss',0);
  // chain notice + red counter
  G.hits=0;G.free=0;for(let i=0;i<5;i++)T.chain();out.hotAt5=document.getElementById('combo').classList.contains('hot');out.freeAt5=G.free;
  G.hits=9;T.chain();out.freeAt10=G.free;G.hits=19;T.chain();out.freeAt20=G.free;G.free=0;
  // meter: one fist hit
  G.hits=0;G.rage=0;const e=T.enemy('muscle',P.x+60,P.y,'chase');e.st='stun';e.tt=99;P.atk=0;T.attack();out.rageAfterOneHit=G.rage;e.st='dead';e.node.remove();
  G.rage=0;const cg=G.E.find(o=>o.kind==='cage'&&!o.open);if(cg){T.free(cg);out.rageAfterCage=G.rage}
  // crates
  const n0=G.pick.length,cnt={};for(let i=0;i<800;i++)T.dropW(100,100);for(const k of G.pick.splice(n0)){cnt[k.wk]=(cnt[k.wk]||0)+1;k.el.remove();G.E.splice(G.E.indexOf(k),1)}out.crates=cnt;out.guns=((cnt.gun||0)+(cnt.mg||0))/800;
  return out});
console.log(JSON.stringify(r,null,1));
// a plain death should fall over and fade, with no stars
await p.evaluate(()=>{var G=T.G,P=G.P;T.FT=5;G.hits=0;const e=T.enemy('trapper',P.x+110,P.y,'chase');e.st='wind';window._e=e});await p.waitForTimeout(200);
await p.evaluate(()=>{T.damage(window._e,99999,1)});await p.waitForTimeout(500);await p.screenshot({path:D+'plain-death.png'});await p.waitForTimeout(2300);
console.log('plain death removed:',await p.evaluate(()=>!window._e.node.isConnected),'fin button:',await p.evaluate(()=>getComputedStyle(document.getElementById('fin')).visibility));
console.log('errors:',errs);await b.close()})();
