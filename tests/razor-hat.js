// razor hat super move
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});const dev=process.argv[2]||'iPhone 13 landscape';
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[dev],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const setup=`var G=T.G,P=G.P;P.hp=100;P.inv=0;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}
  {let bs=-1;for(let x=700;x<2000;x+=90)for(let y=500;y<1300;y+=90){let m=1e9;for(const o of G.E)if(o.kind!=='enemy')m=Math.min(m,Math.hypot(o.x-x,(o.y-y)*1.5));if(m>bs){bs=m;P.x=x;P.y=y}}}P.face=1;`;
// 1: buttons hidden until meter is full
const vis=()=>p.evaluate(()=>['ram','hat'].map(i=>getComputedStyle(document.getElementById(i)).visibility).join(','));
console.log('meter empty:',await vis());
const r0=await p.evaluate((setup)=>{eval(setup);window._t=[];const mk=(ty,dx,dy,st)=>{const e=T.enemy(ty,P.x+dx,P.y+dy,'chase');e.cd=99;e.st=st||'stun';e.tt=99;window._t.push(e);return e};
  mk('trapper',150,-60);mk('thug',-190,40);mk('hunter',240,70);mk('officer',-120,-90);mk('dealer',300,-20);mk('muscle',-260,-30);const d=mk('captain',90,60);T.damage(d,9999,1);
  window._far=T.enemy('trapper',P.x+1500,P.y,'idle');G.rage=100;T.rageUI();return {k0:G.kills,sc:G.score}},setup);
await p.waitForTimeout(300);console.log('meter full:',await vis());await p.screenshot({path:D+'hat-0.png'});
await p.dispatchEvent('#hat','pointerdown');await p.waitForTimeout(120);const c0=await p.evaluate(()=>({cine:+T.G.cine.toFixed(2),rage:T.G.rage,hatShown:T.G.P.el.select('.hat').attr('display')}));
const dur=c0.cine*1000;let t=120;for(let i=1;i<=8;i++){const at=Math.round(dur*i/8.4);await p.waitForTimeout(Math.max(0,at-t));t=at;await p.screenshot({path:D+'hat-'+i+'.png'})}
await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:20000});await p.waitForTimeout(700);
console.log(JSON.stringify(r0),JSON.stringify(c0),JSON.stringify(await p.evaluate(()=>({kills:T.G.kills,score:T.G.score,hits:T.G.hits,states:window._t.map(e=>e.type+':'+e.st+':'+e.hp).join(' '),far:window._far.st,pose:T.G.P.pose,hatShown:T.G.P.el.select('.hat').attr('display'),bodyCine:document.body.classList.contains('cine'),run:T.G.run,btn:['ram','hat'].map(i=>getComputedStyle(document.getElementById(i)).visibility).join(',')}))));
// 2: nobody on screen
await p.evaluate((setup)=>{eval(setup);for(const e of window._t)if(e.st!=='dead'){e.st='dead';e.node.remove()}G.rage=100;T.rageUI();T.hatTrick()},setup);await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:20000});await p.waitForTimeout(400);
console.log('empty screen:',JSON.stringify(await p.evaluate(()=>({rage:T.G.rage,hat:T.G.P.el.select('.hat').attr('display'),run:T.G.run}))));
// 3: keyboard H, and stampede still works
await p.evaluate(()=>{T.G.rage=100;T.rageUI()});await p.keyboard.press('h');await p.waitForTimeout(150);console.log('key H cine:',await p.evaluate(()=>T.G.cine>0));await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:20000});
await p.evaluate(()=>{T.G.rage=100;T.rageUI()});await p.dispatchEvent('#ram','pointerdown');await p.waitForTimeout(900);console.log('stampede rage after:',await p.evaluate(()=>T.G.rage));
console.log('errors:',errs);await b.close()})();
