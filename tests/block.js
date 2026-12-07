// Block button: holding it stops hits, a blocked swing auto-counters (+3 chain hits), blasts do half damage, no attacking while blocking.
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1500);
await p.tap('#start');await p.waitForTimeout(2300);
const res=await p.evaluate(async()=>{const G=T.G,P=G.P,w=ms=>new Promise(r=>setTimeout(r,ms)),o={},B=document.querySelector('#blk');
 const park=()=>{for(const e of G.en)if(e.st!=='dead'){e.x=200;e.y=1800;e.st='idle'}};park();P.x=1300;P.y=900;P.face=1;P.hp=100;P.inv=0;
 o.jumpGone=!document.querySelector('#jmp');o.btn=!!B&&getComputedStyle(B).display;
 // a poacher swings while Roger blocks
 B.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));await w(80);o.blk=P.blk;o.lit=B.classList.contains('on');
 const h0=G.hits,e=T.enemy('trapper',P.x+70,P.y,'chase');e.st='wind';e.tt=.05;const eh=e.hp;await w(250);
 o.swing={hp:P.hp,foe:e.st,foeDmg:eh-e.hp,chain:G.hits-h0};
 // no attacking while blocking
 P.atk=0;o.attackWhileBlock=T.attack();
 // bullet and blast
 await w(400);P.inv=0;T.hurt(10,1,0);o.bulletHp=P.hp;P.inv=0;T.hurt(20,1,0,'blast');o.blastHp=P.hp;
 // let go: hits land again
 B.dispatchEvent(new PointerEvent('pointerup',{bubbles:true}));await w(80);o.blkAfter=P.blk;P.inv=0;P.hp=100;T.hurt(10,1,0);o.unblockedHp=P.hp;
 // slower walk while blocking (keyboard C)
 window.dispatchEvent(new KeyboardEvent('keydown',{key:'c'}));await w(60);o.blkKey=P.blk;window.dispatchEvent(new KeyboardEvent('keyup',{key:'c'}));await w(60);o.blkKeyUp=P.blk;
 park();P.inv=9;const s=T.enemy('thug',P.x+70,P.y,'idle');s.st='stun';s.tt=9;B.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));return o});
await p.waitForTimeout(150);await p.screenshot({path:D+'block.png'});
console.log(JSON.stringify(res),'errors:',errs);await b.close()})();
