// touch stick: shows and moves Roger in every mode, and comes back after a finger-up the browser never delivered
// (a stuck stick used to block every later touch), after the round ends with a finger down, and after play again
const {chromium,devices}=require('playwright');
const D=__dirname+'/out/',N=__dirname+'/';require('fs').mkdirSync(D,{recursive:true});
(async()=>{const b=await chromium.launch();
const c=await b.newContext({...devices[process.argv[2]||'iPhone 13 landscape'],deviceScaleFactor:1});await c.route(/cdnjs.*d3/,r=>r.fulfill({path:N+'node_modules/d3/dist/d3.min.js',contentType:'application/javascript'}));
const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
const cdp=await c.newCDPSession(p);const fails=[];
const touch=(type,pts)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints:pts});
async function drag(lift=true){const x0=150,y0=280;await touch('touchStart',[{x:x0,y:y0,id:1}]);
 for(let i=1;i<8;i++){await touch('touchMove',[{x:x0+i*8,y:y0,id:1}]);await p.waitForTimeout(40)}
 const r=await p.evaluate(()=>({st:document.getElementById('stick').style.display,ix:T.G.ix}));if(lift)await touch('touchEnd',[]);return r}
const ok=(label,r)=>{const good=r.st==='block'&&r.ix>.5;console.log(label,JSON.stringify(r),good?'OK':'FAIL');if(!good)fails.push(label)};
for(const m of ['start','startK','startW','startD']){
 await p.goto('about:blank');await p.goto('file://'+require('path').resolve(__dirname,'..','ranger.html')+'#test');await p.waitForTimeout(1200);await p.tap('#'+m);await p.waitForTimeout(2600);
 ok(m+' fresh',await drag());
 // a finger-up that never arrived: the old code ignored every touch after this
 await p.evaluate(()=>{T.joy={id:999,x0:0,y0:0,x:0,y:0,t:0,moved:false}});ok(m+' after lost finger-up',await drag());
 if(m==='startK'){
  // round ends while the stick is held, then play again
  await drag(false);await p.evaluate(()=>T.overK('Time up'));await touch('touchEnd',[]);await p.waitForTimeout(400);
  const left=await p.evaluate(()=>({joy:T.joy,st:document.getElementById('stick').style.display}));if(left.joy||left.st!=='none'){fails.push('end screen left the stick on');console.log('end screen',JSON.stringify(left),'FAIL')}
  await p.tap('#endB');await p.waitForTimeout(2600);ok('kill count play again',await drag());}}
if(fails.length)errs.push('joystick wrong: '+fails.join(','));
console.log('errors:',errs);await b.close()})();
