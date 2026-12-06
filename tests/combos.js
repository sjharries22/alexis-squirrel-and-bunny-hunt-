// Smoother movement and the combo system: glide on leaps, counters (perfect and multi), on-the-beat doubles, style, input buffer
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[process.argv[2]||'iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const r=await p.evaluate(async()=>{const G=T.G,P=G.P,w=ms=>new Promise(r=>setTimeout(r,ms)),o={};
 const park=()=>{for(const e of G.en)if(e.st!=='dead'){e.x=200;e.y=1800;e.st='idle';e.fly=0;e.kx=0}};const key=(k,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{key:k,bubbles:true}));
 const hold=e=>{e.st='stun';e.tt=99;return e};const reset=()=>{park();P.x=1300;P.y=900;P.face=1;P.hp=100;P.inv=0;P.atk=0;P.vx=0;P.vy=0;T.setW('fist');G.hits=0;G.mv=[];G.sty=1;G.rs=0};
 // 1. movement eases in and out
 reset();await w(300);key('d',1);await w(50);const v1=P.vx;await w(300);const v2=P.vx;key('d',0);await w(60);const v3=P.vx;await w(400);o.move={early:Math.round(v1),full:Math.round(v2),letGo:Math.round(v3),stopped:Math.round(P.vx)};
 // 2. leap glides instead of jumping
 reset();const far=hold(T.enemy('trapper',P.x+240,P.y,'idle'));T.attack();o.glide={logicalX:Math.round(P.x),drawnX:Math.round(P.node.transform.baseVal.consolidate().matrix.e),ghosts:document.querySelectorAll('#g g[opacity]').length};far.x=200;far.y=1800;
 // 3. normal counter, 4. perfect counter, 5. double counter
 reset();await w(300);let a=T.enemy('thug',P.x+150,P.y,'idle');a.st='wind';a.tt=.4;P.atk=0;T.attack();o.counter={st:a.st,hits:G.hits};
 reset();await w(300);a=T.enemy('thug',P.x+150,P.y,'idle');a.st='wind';a.tt=.1;const s0=G.score;P.atk=0;T.attack();o.perfect={st:a.st,slowmo:G.slo>0,score:G.score-s0};
 reset();await w(600);a=T.enemy('thug',P.x+150,P.y,'idle');const bb=T.enemy('trapper',P.x-150,P.y+20,'idle');a.st='wind';a.tt=.3;bb.st='wind';bb.tt=.3;P.atk=0;T.attack();o.double={front:a.st,behind:bb.st,hits:G.hits};await w(500);o.double.rogerHp=P.hp;
 // 6. on the beat: fresh presses spaced out give doubles; mashing does not
 reset();await w(300);let e=hold(T.enemy('muscle',P.x+70,P.y,'idle'));e.hp=e.max=999;
 for(let i=0;i<5;i++){key(' ',1);await w(30);key(' ',0);await w(400)}o.beat={hits:G.hits,beats:G.rs,combo:document.querySelector('#combo').textContent};
 reset();await w(600);e.hp=999;e.x=P.x+70;e.y=P.y;hold(e);for(let i=0;i<12;i++){key(' ',1);await w(25);key(' ',0);await w(55)}await w(300);o.mash={hits:G.hits,beats:G.rs};
 // 7. style: mixing moves
 reset();await w(300);e.hp=999;e.x=P.x+70;e.y=P.y;hold(e);P.atk=0;T.attack();await w(350);P.dcd=0;T.dash();await w(400);P.x=e.x-70;P.y=e.y;P.face=1;P.atk=0;T.attack();await w(100);o.style={sty:G.sty,label:document.querySelector('#combo small').textContent};
 // 8. buffered press during cooldown still lands
 reset();await w(300);e.hp=999;e.x=P.x+70;e.y=P.y;hold(e);P.atk=0;T.attack();const h1=G.hits;key('j',1);await w(20);key('j',0);await w(400);o.buffer={before:h1,after:G.hits};
 e.x=200;e.y=1800;e.st='idle';
 return o});
console.log(JSON.stringify(r,null,1),'errors:',errs);
await p.evaluate(()=>{const G=T.G,P=G.P;for(const e of G.en)if(e.st!=='dead'){e.x=200;e.y=1800;e.st='idle'}P.x=1300;P.y=900;P.face=1;P.inv=0;T.setW('fist');const a=T.enemy('thug',P.x+240,P.y-40,'idle');a.st='stun';a.tt=99;G.hits=7;T.chain();P.atk=0;T.attack()});
await p.waitForTimeout(40);await p.screenshot({path:D+'combos-glide.png'});await b.close()})();
