const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices['iPad (gen 7) landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#start');await p.waitForTimeout(2600);
const shot=n=>p.screenshot({path:D+'flow-'+n+'.png'});
const r=await p.evaluate(async()=>{const G=T.G,P=G.P,w=ms=>new Promise(r=>setTimeout(r,ms)),o={};
 const park=()=>{for(const e of G.en)if(e.st!=='dead'){e.x=200;e.y=1800;e.st='idle'}};const key=(k,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{key:k,bubbles:true}));
 const hold=e=>{e.st='stun';e.tt=99;return e};
 // 1. chain across a group with no stick
 park();P.x=1300;P.y=900;P.face=1;P.hp=100;P.inv=0;T.setW('fist');G.leaps=0;
 const grp=[[200,0],[330,90],[120,-120],[-210,40]].map(([x,y])=>hold(T.enemy('trapper',P.x+x,P.y+y,'idle')));const log=[];
 for(let i=0;i<16;i++){P.atk=0;grp.forEach(e=>{if(e.st==='stun')e.tt=99;if(e.st==='down'||e.st==='chase')hold(e);e.kx=0;e.fly=0});T.attack();log.push(G.hits);if(i===3)window._snap=1;await w(140)}
 o.chain={hits:log.join(','),leaps:G.leaps,states:grp.map(e=>e.st+':'+Math.max(0,e.hp)).join(' '),best:G.bestc};
 // 2. stick picks the side
 park();await w(2000);P.x=1300;P.y=900;P.face=1;G.leaps=0;const R1=hold(T.enemy('trapper',P.x+120,P.y,'idle')),L1=hold(T.enemy('trapper',P.x-200,P.y,'idle'));
 key('a',1);await w(120);P.atk=0;const xb=P.x;T.attack();key('a',0);o.stick={rightHp:R1.hp,leftHp:L1.hp,movedLeft:P.x<xb,face:P.face,leaps:G.leaps};
 // 3. counter
 park();await w(2000);P.x=1300;P.y=900;P.face=1;P.inv=0;P.hp=100;const cE=T.enemy('thug',P.x+180,P.y+20,'idle');cE.st='wind';cE.tt=.3;P.atk=0;T.attack();o.counter={st:cE.st,hp:cE.hp,hits:G.hits};await w(600);o.counter.rogerHp=P.hp;
 // 4. out of reach, 5. hidden in a bush
 park();await w(2000);P.x=1300;P.y=900;G.leaps=0;const far=hold(T.enemy('trapper',P.x+520,P.y,'idle'));P.atk=0;let x0=P.x;T.attack();o.far={moved:Math.round(P.x-x0),hp:far.hp};far.x=200;far.y=1800;
 const hid=T.enemy('trapper',P.x+150,P.y,'hide');P.atk=0;x0=P.x;T.attack();o.hidden={moved:Math.round(P.x-x0),st:hid.st};hid.st='idle';hid.x=200;hid.y=1800;
 // 6. Harry Bones winding up is not a counter, shovel leaps too
 T.setW('shovel');const hb=T.enemy('muscle',P.x+210,P.y,'idle');hb.st='wind';hb.tt=.5;P.atk=0;P.inv=0;x0=P.x;T.attack();o.harry={st:hb.st,hp:hb.hp,moved:Math.round(P.x-x0)};
 return o});
console.log(JSON.stringify(r,null,1),'errors:',errs);
// picture of a leap
await p.evaluate(()=>{const G=T.G,P=G.P;for(const e of G.en)if(e.st!=='dead'){e.x=200;e.y=1800;e.st='idle'}P.x=1300;P.y=900;P.face=1;P.inv=0;T.setW('fist');[[220,-60],[-230,70],[90,150]].forEach(([x,y])=>{const e=T.enemy('thug',P.x+x,P.y+y,'idle');e.st='stun';e.tt=99});P.atk=0;T.attack()});
await p.waitForTimeout(60);await shot('leap');await b.close()})();
