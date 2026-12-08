// Weapons are rarer (2026-12-08): fewer crates at the start, fewer drops from poachers, supply drops bring a crate only every 2nd time.
const {chromium,devices}=require('playwright');
const N=__dirname+'/';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const errs=[];
const open=async btn=>{const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
 await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.evaluate(b=>document.getElementById(b).click(),btn);await p.waitForTimeout(1500);return p};
const crates=p=>p.evaluate(()=>T.G.pick.filter(o=>o.wk).length);
const pm=await open('start');console.log('mission start crates (was 4):',await crates(pm));
console.log('settings:',JSON.stringify(await pm.evaluate(()=>T.WR)));
const rate=await pm.evaluate(()=>{const G=T.G,P=G.P;P.inv=999;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
 const n0=G.pick.filter(o=>o.wk).length;let n=0;for(let i=0;i<600;i++){const e=T.enemy('trapper',P.x+400,P.y+300,'chase');G.hits=0;T.damage(e,99999,1);e.st='dead';e.node.remove()}
 return (G.pick.filter(o=>o.wk).length-n0)/600});
console.log('crate per plain kill (was 0.18):',rate.toFixed(3));
const pk=await open('startK');console.log('kill count start crates (was 6):',await crates(pk));
// drive the real loop: jump the clock to each supply time and let a frame run
let got=[];for(let i=0;i<5;i++){const r=await pk.evaluate(()=>{const G=T.G;G.P.inv=999;G.P.hp=100;G.__a=G.pick.filter(o=>o.wk).length;G.__b=G.pick.filter(o=>!o.wk).length;G.time=G.drop-.01;return G.nd});
 await pk.waitForTimeout(150);got.push(await pk.evaluate(()=>{const G=T.G;return 'drop'+G.nd+': crates+'+(G.pick.filter(o=>o.wk).length-G.__a)+' meds+'+(G.pick.filter(o=>!o.wk).length-G.__b)}))}
console.log('supply drops in 2 min:',got.join(' | '));
console.log('errors:',errs);await b.close()})();
