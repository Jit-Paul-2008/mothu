const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const fs=require('node:fs');
const url=pathToFileURL(path.resolve(__dirname,'../index.html')).href;
const folder=path.resolve(__dirname,'../.previews');
fs.mkdirSync(folder,{recursive:true});

async function check(browser,width,height,fallback=false){
 const errors=[];
 const page=await browser.newPage({viewport:{width,height}, reducedMotion:fallback?'reduce':'no-preference'});
 page.setDefaultTimeout(15000);
 page.on('pageerror',error=>errors.push(String(error)));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 if(fallback)await page.addInitScript(()=>{HTMLCanvasElement.prototype.getContext=()=>null});
 await page.goto(url);
 await page.evaluate(()=>document.fonts.ready);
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
  await page.click('#parts');
  assert.equal(await page.getAttribute('#parts','aria-pressed'),'true');
  await page.waitForTimeout(760);
  await shot('separated');
  await page.mouse.move(width*.66,height*.36);
  await page.mouse.down();
  await page.mouse.move(width*.58,height*.41,{steps:4});
  await page.mouse.up();
  await page.click('#parts');
 }
 await page.click('#audio');
 await page.waitForSelector('#audio[aria-pressed=true]');
 await page.click('#audio');
 await page.click('#explore');
 assert.equal(await page.textContent('dialog h2'),await page.evaluate(()=>films[0].title));
 await page.keyboard.press('Escape');
 await page.click('#archive');
 assert.equal(await page.locator('dialog .row').count(),filmCount);
 await page.click('.row:last-child');
 await settle(filmCount-1);
 await verifyLayout();
 if(filmCount>1){
  await page.keyboard.press('ArrowLeft');
  await settle(filmCount-2);
 }
 await page.click('header a[href="#about"]');
 await settle(filmCount);
 await page.waitForSelector('#bio:visible');
 await page.click('.brand');
 await settle(0);
 await page.close();assert.deepEqual(errors,[]);
 console.log('Passed',width,height,live?'WebGL':'rendered stills');
}
(async()=>{
 let browser;
 try{browser=await chromium.launch({headless:true})}
 catch(error){
  const lines=error.message.split('\n');
  console.error('Chromium unavailable.',lines.find(line=>line.includes('FATAL:'))||lines[0]);
  process.exitCode=77;return;
 }
 try{
  await check(browser,1440,900);
  await check(browser,390,844);
  await check(browser,360,740,true);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
