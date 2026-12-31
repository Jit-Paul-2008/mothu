const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const fs=require('node:fs');
const root=path.resolve(__dirname,'..');
const home='https://mothu.test/mothu/';
const local=pathToFileURL(path.join(root,'index.html')).href;
const folder=path.resolve(__dirname,'../.previews');
fs.mkdirSync(folder,{recursive:true});
const report=path.join(folder,'browser.log');
function log(message){
 console.log(message);
 fs.appendFileSync(report,new Date().toISOString()+' '+message+'\n');
}

// Preserve the Pages subdirectory and origin rules without a server or the network.
async function asset(route){
 const url=new URL(route.request().url());
 const name=decodeURIComponent(url.pathname.slice('/mothu/'.length))||'index.html';
 const file=path.resolve(root,name);
 if(!url.href.startsWith(home)||!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){
  return route.fulfill({status:404,body:'Missing asset'});
 }
 return route.fulfill({path:file});
}

async function check(browser,width,height,fallback=false){
 const step=message=>log(`[${width}×${height}] ${message}`);
 step(fallback?'Opening the local file with reduced motion and rendered stills':'Opening the portfolio under /mothu/');
 const errors=[];
 const page=await browser.newPage({viewport:{width,height}, reducedMotion:fallback?'reduce':'no-preference'});
 page.setDefaultTimeout(40000);
 const record=reason=>{errors.push(reason);step(reason)};
 page.on('pageerror',error=>record(error.stack||String(error)));
 page.on('console',m=>{
  if(m.type()!=='error')return;
  const {url,lineNumber}=m.location();
  record(m.text()+(url?' ('+url+':'+(lineNumber+1)+')':''));
 });
 if(fallback)await page.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null});
 else await page.route('https://mothu.test/**',asset);
 await page.goto(fallback?local:home);
 const loaded=await page.evaluate(async()=>{
  const faces=await Promise.all(['normal','italic'].map(style=>document.fonts.load(style+' 400 24px Title')));
  await document.fonts.ready;
  return faces.map(matches=>matches.map(font=>font.status));
 });
 assert.deepEqual(loaded,[['loaded'],['loaded']],'Both title fonts should load');
 assert.deepEqual(errors,[]);
 const filmCount=await page.locator('.timeline a').count();
 assert(filmCount>0);
 const shot=name=>page.screenshot({path:path.join(folder,width+'-'+name+'.png'),timeout:30000});
 const settle=async i=>{
  await page.waitForFunction(i=>document.body.dataset.chapter===String(i)&&
   +document.querySelector('#overlay').style.opacity>.99&&
   Math.abs(window.scrollY-document.querySelectorAll('main section')[i].offsetTop)<3,i);
 };
 await settle(0);
 const live=await page.locator('body.live').count();
 if(fallback)assert.equal(live,0);
 else if(await page.evaluate(()=>['crown','helm','capsule'].includes(films[0].model)&&!!document.querySelector('canvas').getContext('webgl2')))
  assert(live,'The 3D scene failed to initialize. Check WebGL 2 in this browser.');
 const verifyLayout=async()=>{
  const overlaps=await page.evaluate(()=>{
   const rect=s=>document.querySelector(s).getBoundingClientRect();
   return rect('header').bottom>=rect('.copy').top||rect('.copy').bottom>=rect('footer').top||
     document.documentElement.scrollWidth>innerWidth+2||rect('h1').right>innerWidth;
  });
  assert(!overlaps,'Hero layout overflow at '+width+'x'+height);
 };
 await verifyLayout();
 await page.waitForTimeout(1800);
 await shot(fallback?'fallback':'opening');
 if(await page.isVisible('#parts')){
  step('Checking disassembly and rotation');
  await page.click('#parts');
  assert.equal(await page.getAttribute('#parts','aria-pressed'),'true');
  await page.waitForTimeout(760);
  await shot('separated');
  // Exercise a live preference change on desktop. Keep full motion throughout the phone run.
  if(width===1440)await page.emulateMedia({reducedMotion:'reduce'});
  await page.mouse.move(width*.66,height*.36);
  await page.mouse.down();
  await page.mouse.move(width*.58,height*.41,{steps:4});
  await page.mouse.up();
  await page.click('#parts');
 }
 step('Checking sound and story controls');
 await page.click('#audio');
 await page.waitForSelector('#audio[aria-pressed=true]');
 await page.click('#audio');
 await page.click('#explore');
 assert.equal(await page.textContent('dialog h2'),await page.evaluate(()=>films[0].title));
 const beats=await page.evaluate(()=>films[0].scenes||[]);
 if(beats.length){
  await page.click('#story-next');
  assert.equal(await page.textContent('dialog h2'),beats[0][0]);
  await page.keyboard.press('ArrowLeft');
  assert(await page.isDisabled('#story-prev'));
 }
 await page.keyboard.press('Escape');
 step('Checking the film index and chapter navigation');
 await page.click('#archive');
 assert.equal(await page.locator('dialog .row').count(),filmCount);
 await page.click('.row:last-child');
 await settle(filmCount-1);
 await verifyLayout();
 if(filmCount>1){
  await page.keyboard.press('ArrowLeft');
  await settle(filmCount-2);
 }
 step('Checking contact links');
 await page.click('header a[href="#about"]');
 await settle(filmCount);
 await page.waitForSelector('#bio:visible');
 assert.equal(await page.locator('#links a').count(),await page.evaluate(()=>Object.values(socials).filter(Boolean).length));
 const clash=await page.evaluate(()=>{
  const bounds=s=>document.querySelector(s).getBoundingClientRect();
  return bounds('#links').bottom>bounds('footer').top||bounds('#bio').top<bounds('header').bottom||
    document.documentElement.scrollWidth>innerWidth+2;
 });
 assert(!clash,'Contact layout overflow at '+width+'x'+height);
 for(const link of await page.locator('#links a').all()){
  assert.equal(await link.getAttribute('target'),'_blank');
  await link.focus();
 }
 await page.waitForTimeout(750);
 await shot('contact');
 step('Returning to the opening scene');
 await page.click('.brand');
 await settle(0);
 await page.close();assert.deepEqual(errors,[]);
 step('Passed with '+(live?'WebGL':'rendered stills'));
}
(async()=>{
 let browser;
 try{browser=await chromium.launch({headless:true})}
 catch(error){
  const lines=error.message.split('\n');
  console.error('Chromium unavailable.',lines.find(line=>line.includes('FATAL:'))||lines[0]);
  process.exitCode=77;return;
 }
 fs.writeFileSync(report,'');
 try{
  await check(browser,360,740,true);
  await check(browser,390,844);
  await check(browser,1440,900);
 }finally{await browser.close()}
})().catch(e=>{
 console.error(e);
 fs.appendFileSync(report,(e.stack||String(e))+'\n');
 process.exitCode=1;
});
