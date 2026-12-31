const assert = require("node:assert/strict");
const {chromium}=require("playwright");
const base=process.env.SHOWCASE_URL||"http://127.0.0.1:4173/";
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const width of [320,390,768,1024,1280,1440]){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:"reduce"});
   const errors=[];
   page.on("pageerror",e=>errors.push(e.message));
   page.on("response",r=>{if(r.url().startsWith(new URL(base).origin)&&r.status()>=400)errors.push(r.url())});
   await page.goto(base);
   assert.match(await page.locator("h1").textContent(),/Humanest Ghost/);
   await page.locator("#opening").click();
   assert.equal(await page.locator("#object-title").innerText(),"A Room to Pray");
   for(let i=0;i<9;i++){
     for(const img of await page.locator("#object img").all())await img.evaluate(e=>e.decode());
     assert(await page.locator("#exhibit").evaluate(e=>e.scrollWidth<=e.clientWidth+1));
     await page.locator("#next").click();
   }
   await page.keyboard.press("Escape");
   assert.equal(await page.locator("dialog[open]").count(),0);
   assert.equal(await page.locator(".project:visible").count(),9);
   for(const img of await page.locator("img").all()) await img.evaluate(el=>{el.loading="eager";return el.decode()});
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"overflow "+width);
   await page.locator("#theme-control").click();
   assert.equal(await page.locator("html").getAttribute("data-theme"),"dark");
   await page.locator("#language-control").click();
   assert.equal(await page.locator("html").getAttribute("dir"),"rtl");
   assert.equal(await page.locator(".identity small").innerText(),"Humanest Ghost");
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"RTL overflow "+width);
   await page.reload();
   assert.equal(await page.locator("html").getAttribute("lang"),"ar");
   await page.locator("#language-control").click();
   await page.locator("#theme-control").click();
   await page.locator('[data-track="ops"]').click();
   assert.equal(await page.locator(".project:visible").count(),3);
   assert.equal(new URL(page.url()).searchParams.get("track"),"ops");
   assert.equal(await page.locator("#hero-brief").getAttribute("href"),"./recruiter-brief.html?track=ops");
   assert.match(await page.locator("#email-link").getAttribute("href"),/QA%20and%20operations/);
   const link=await page.locator('[data-case="scholarcomp"] a').getAttribute("href");
   assert.equal(new URL(link).searchParams.get("track"),"ops");
   await page.reload();
   assert.equal(await page.locator('[data-track="ops"]').getAttribute("aria-pressed"),"true");
   await page.locator('[data-track="all"]').click();
   await page.goBack();
   assert.equal(await page.locator('[data-track="ops"]').getAttribute("aria-pressed"),"true");
   await page.goto(new URL("?case=firstadhan#process",base).href);
   await page.locator("#story h3").waitFor();
   assert.equal(await page.locator("#story h3").innerText(),"First Adhān");
   assert.deepEqual(errors,[]);
   await page.close();
   console.log("Landing passed "+width);
  }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
