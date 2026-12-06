// Bounties and gear: three bounties at a time, progress from finishers and run totals, unlocks, starting weapon and outfit.
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[process.argv[2]||'iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);
await p.evaluate(()=>{localStorage.removeItem('rs-bounty');T.BS={};window.BT_ON=1;T.bfill()});
await p.click('#bty summary');await p.evaluate(()=>{document.querySelector('#bty').open=true;T.bfill()});
console.log('first three:',await p.evaluate(()=>T.BS.a.join(',')));
await p.tap('#start');await p.waitForTimeout(2600);
// five fist finishers complete the first bounty and unlock the bat
console.log('fists:',await p.evaluate(()=>{for(let i=0;i<5;i++)T.bounty('fin',{w:'fist'});return{pts:T.BS.pts,active:T.BS.a.join(','),done:T.BS.d.join(','),thisRun:T.G.bdone}}));
// scenery kills, partial progress
await p.evaluate(()=>{T.bounty('fin',{w:'bat',sc:'tree'});T.bounty('fin',{w:'bat',sc:'rock'})});
console.log('scenery 2/3:',await p.evaluate(()=>T.BS.p.scen));
// run totals at the end of the run
await p.evaluate(()=>{const G=T.G;G.kills=61;G.P.inv=0;G.lives=1;G.P.hp=1;T.hurt(50,1,0)});await p.waitForTimeout(2600);
console.log('end screen:',await p.textContent('#endS'));console.log('after run:',await p.evaluate(()=>({pts:T.BS.pts,active:T.BS.a.join(',')})));
await p.screenshot({path:D+'bounty-end.png'});
// unlocked bat as starting weapon, camo locked until 2
await p.tap('#endM');await p.waitForTimeout(500);await p.evaluate(()=>{document.querySelector('#bty').open=true});
console.log('gear buttons:',await p.evaluate(()=>[...document.querySelectorAll('#btyB .gr button')].map(b=>b.textContent+(b.disabled?' [locked]':'')+(b.className?' [on]':'')).join(' | ')));
await p.evaluate(()=>{[...document.querySelectorAll('#btyB .gr button')].find(b=>b.textContent==='Bat').click()});
await p.evaluate(()=>{const B=T.BS;B.pts=5;T.bfill();localStorage.setItem('rs-bounty',JSON.stringify(B))});await p.evaluate(()=>{T.BS.eq.o=2});
await p.evaluate(()=>window.scrollTo(0,0));await p.screenshot({path:D+'bounty-title.png',fullPage:true});
await p.tap('#startW');await p.waitForTimeout(800);
console.log('waves start gear:',await p.evaluate(()=>({w:T.G.P.wk,uses:T.G.P.uses,shirt:T.G.P.node.innerHTML.includes('#2f3238')})));
await p.screenshot({path:D+'bounty-gear.png'});
await p.evaluate(()=>{const G=T.G;G.P.inv=0;G.P.hp=1;T.hurt(50,1,0)});await p.waitForTimeout(2600);await p.tap('#endM');await p.waitForTimeout(400);
await p.tap('#startD');await p.waitForTimeout(800);console.log('daily start weapon:',await p.evaluate(()=>T.G.P.wk+' twist '+T.G.tw.n));
// stampede and hat one-shot bounties
console.log('one-shots:',await p.evaluate(()=>{const B=T.BS;B.a=['stp4','hat3','boss'];B.p={};for(let n=1;n<=5;n++)T.bounty('stp',n);T.bounty('hat',2);T.bounty('fin',{w:'fist',boss:true});return{active:B.a.join(','),done:B.d.slice(-3).join(',')}}));
console.log('errors:',errs);await b.close()})();
