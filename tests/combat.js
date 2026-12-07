const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
for(const [nm,dev] of [['phone',devices['iPhone 13 landscape']],['ipad',devices['iPad (gen 7) landscape']]]){
const c=await b.newContext({...dev,deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1500);
await p.tap('#start');await p.waitForTimeout(2300);
const boxes=await p.evaluate(()=>['hit','fin','ram'].map(i=>{const r=document.querySelector('#'+i).getBoundingClientRect();return[i,Math.round(r.left),Math.round(r.top),Math.round(r.right),Math.round(r.bottom),getComputedStyle(document.querySelector('#'+i)).display]}));
const res=await p.evaluate(async()=>{const G=T.G,P=G.P,w=ms=>new Promise(r=>setTimeout(r,ms)),o={};
 const park=()=>{for(const e of G.en)if(e.st!=='dead'){e.x=200;e.y=1800;e.st='idle'}};park();P.x=1300;P.y=900;P.face=1;P.hp=100;P.inv=0;
 o.barrels=G.E.filter(x=>x.kind==='barrel').length;o.lives0=document.querySelector('#lives').textContent.length;
 // jump
 o.noJumpBtn=!document.querySelector('#jmp');P.vz=640;P.z=.1;let mz=0;for(let i=0;i<14;i++){await w(60);mz=Math.max(mz,P.z||0);if(i===3){const h=P.hp;P.inv=0;T.hurt(10,1,0);o.airHurt=h-P.hp}}o.jumpPeak=Math.round(mz);o.landed=P.z;
 // ground hurt + lives
 P.inv=0;T.hurt(10,1,0);o.groundHurt=100-P.hp;P.inv=0;const near=T.enemy('trapper',P.x+90,P.y,'chase');T.hurt(999,1,0);o.afterDeath={lives:G.lives,hp:P.hp,run:G.run,nearSt:near.st};await w(1400);
 // knockdown and bowling
 park();P.inv=9;const a=T.enemy('trapper',P.x+80,P.y,'chase'),b2=T.enemy('thug',P.x+200,P.y,'idle');b2.st='stun';b2.tt=5;T.damage(a,5,1,1);o.kd=a.st;await w(500);o.bowled={b:b2.st,hp:b2.hp};await w(1300);o.upAgain=a.st;
 // jump kick: the combo leaps to a far poacher
 park();P.x=1300;P.y=900;P.face=1;P.combo=0;const k=T.enemy('trapper',P.x+240,P.y,'idle');k.st='stun';k.tt=5;const kh=k.hp;P.atk=0;T.attack();await w(80);o.jumpKick={st:k.st,dmg:kh-k.hp,z:Math.round(P.z),moved:Math.round(P.x-1300)};await w(900);
 // uppercut: every third hit, Roger leaves the ground
 park();P.x=1300;P.y=900;P.face=1;const u=T.enemy('thug',P.x+60,P.y,'idle');u.st='stun';u.tt=5;u.hp=999;P.combo=2;P.lastHit=G.t;P.atk=0;T.attack();await w(80);o.uppercut={st:u.st,z:Math.round(P.z)};
 // a plain hit stays on the ground
 await w(900);u.st='stun';u.tt=5;u.x=P.x+60;u.y=P.y;P.combo=0;P.atk=0;T.attack();await w(80);o.plain={z:Math.round(P.z)};await w(400);
 // machine gun
 park();P.x=1300;P.y=900;P.face=1;T.setW('mg');const m=T.enemy('muscle',P.x+300,P.y+40,'idle');m.st='stun';m.tt=9;for(let i=0;i<10;i++){P.atk=0;T.attack();await w(60)}await w(500);o.mg={hp:m.hp,left:P.uses,pb:G.pb.length,foe:document.querySelector('#foeN').textContent,foeVis:document.querySelector('#foe').style.visibility};
 // rocket + barrel chain
 park();T.setW('rkt');const r1=T.enemy('trapper',P.x+320,P.y,'idle'),r2=T.enemy('hunter',P.x+380,P.y+30,'idle');r1.st=r2.st='stun';r1.tt=r2.tt=9;const br=G.E.filter(x=>x.kind==='barrel').slice(0,2);br[0].x=P.x+430;br[0].y=P.y;br[1].x=P.x+560;br[1].y=P.y;P.atk=0;const px=P.x;T.attack();await w(1500);o.rkt={r1:r1.st,r2:r2.st,b0:br[0].kind,b1:br[1].kind,hp:P.hp,recoil:Math.round(P.x-px)};
 // barrel by melee and blast hurting Roger
 park();T.setW('fist');P.inv=0;P.hp=100;const b3=G.E.filter(x=>x.kind==='barrel')[0];b3.x=P.x+60;b3.y=P.y;const far=T.enemy('trapper',P.x+330,P.y,'idle');far.st='stun';far.tt=9;P.atk=0;T.attack();await w(200);const mid=b3.kind;await w(900);o.meleeBarrel={mid,kind:b3.kind,bx:Math.round(b3.x-P.x),hp:P.hp,far:far.st};
 // bomber
 park();P.inv=0;P.hp=100;const bm=T.enemy('bomber',P.x+300,P.y,'idle');bm.st='stun';bm.tt=9;T.lob(bm);await w(1700);o.bombStand={hp:P.hp};P.inv=0;P.hp=100;T.lob(bm);await w(700);P.x+=400;await w(1100);o.bombDodge={hp:P.hp};
 window._mid=1;return o});
await p.screenshot({path:D+nm+'-dd-hud.png'});
// screenshots of action
await p.evaluate(async()=>{const G=T.G,P=G.P;for(const e of G.en)if(e.st!=='dead'){e.x=200;e.y=1800;e.st='idle'}P.inv=9;P.hp=100;T.setW('mg');for(let i=0;i<3;i++){const e=T.enemy(['trapper','bomber','thug'][i],P.x+260+i*70,P.y-40+i*40,'idle');e.st='stun';e.tt=9}const br=T.G.E.filter(x=>x.kind==='barrel');if(br[0]){br[0].x=P.x+180;br[0].y=P.y+90;br[0].el.attr('transform',`translate(${br[0].x},${br[0].y})`)}
 P.vz=640;P.z=.1;P.kicked=1;P.face=1;let n=0;const iv=setInterval(()=>{P.atk=0;P.kicked=1;if(P.z<=0||true){T.fire(0)}if(++n>6)clearInterval(iv)},50)});
await p.waitForTimeout(260);await p.screenshot({path:D+nm+'-dd-gun.png'});await p.waitForTimeout(900);
await p.evaluate(()=>{const P=T.G.P;T.setW('rkt');P.atk=0;T.attack()});await p.waitForTimeout(330);await p.screenshot({path:D+nm+'-dd-rkt.png'});await p.waitForTimeout(1500);
// new finishers
const out=[];let row=0;
for(const wk of ['mg','rkt']){
 const n=await p.evaluate(([wk,row])=>{const G=T.G,P=G.P;P.hp=100;for(const o of G.en)if(o.st!=='dead'){o.x=200;o.y=1800;o.st='idle'}P.x=1000+row*300;P.y=700+row*150;P.face=1;T.setW(wk);const e=T.enemy(['trapper','hunter'][row],P.x+100,P.y,'chase');T.damage(e,999,1);e.kx=0;G.forceR=[wk,0];T.finish();G.forceR=null;window._e=e;return T.FINR[wk][0][0]},[wk,row]);row++;
 for(const k of 'abcd'){await p.waitForTimeout(k==='a'?500:560);await p.screenshot({path:D+nm+'-dd-f'+row+k+'.png'})}
 await p.waitForFunction(()=>T.G.cine<=0,null,{timeout:15000});await p.waitForTimeout(600);
 const st=await p.evaluate(()=>({pose:T.G.P.pose,st:window._e.st}));out.push(n+(st.pose==null&&st.st==='dead'?' ok':' BAD '+JSON.stringify(st)))}
// final death with lives -> game over
const end=await p.evaluate(async()=>{const G=T.G,P=G.P,w=ms=>new Promise(r=>setTimeout(r,ms));G.lives=1;P.inv=0;T.hurt(999,1,0);await w(2300);return{run:G.run,end:document.querySelector('#end').classList.contains('on'),t:document.querySelector('#endT').textContent}});
console.log(nm,JSON.stringify(boxes),'\n',JSON.stringify(res),'\n',out,JSON.stringify(end),'errors:',errs);await c.close()}
await b.close()})();
