// Run against a locally served or deployed copy using Playwright + Chromium.
const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const base = process.env.SHOWCASE_URL || "http://127.0.0.1:4173/";
(async () => {
  const browser = await chromium.launch(process.env.CHROMIUM_EXECUTABLE ? {executablePath:process.env.CHROMIUM_EXECUTABLE} : {});
  try {
    for (const width of [1440, 1280, 1024, 768, 390, 320]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
      const page = await context.newPage();
      const errors = [];
      page.on("pageerror", error => errors.push(error.message));
      page.on("response", response => {
        if (response.url().startsWith(new URL(base).origin) && response.status() >= 400) errors.push(response.status() + " " + response.url());
      });
      await page.goto(new URL("work.html",base).href);
      await page.locator("#projects-mount .project-card").last().waitFor();
      assert.equal(await page.locator(".project-card").count(), 8);
      for (const theme of ["light", "dark"]) {
        if (await page.locator("html").getAttribute("data-site-theme") !== theme) await page.locator("#site-theme-toggle").click();
        assert.equal(await page.locator("html").getAttribute("data-site-theme"), theme);
        const geometry = await page.evaluate(() => {
          const header = document.querySelector(".site-header").getBoundingClientRect();
          const controls = [...document.querySelectorAll(".header-inner a, .header-inner button")].filter(el => el.getClientRects().length);
          return { pageWidth: document.documentElement.scrollWidth, headerFits: controls.every(el => {
            const r = el.getBoundingClientRect();
            return r.left >= header.left - 1 && r.right <= header.right + 1;
          }) };
        });
        assert.ok(geometry.pageWidth <= width, "horizontal overflow at " + width);
        assert.ok(geometry.headerFits, "header overflow at " + width);
      }
      await page.reload();
      assert.equal(await page.locator("html").getAttribute("data-site-theme"), "dark");
      if (width < 1200) {
        await page.locator("#menu-btn").click();
        assert.equal(await page.locator("#menu-btn").getAttribute("aria-expanded"), "true");
        await page.keyboard.press("Escape");
        assert.equal(await page.locator("#menu-btn").getAttribute("aria-expanded"), "false");
      }
      // Recruiter entry: proof links open the matching gallery without losing the hiring lens.
      assert.ok(await page.evaluate(()=>document.querySelector("#selected-work").compareDocumentPosition(document.querySelector("#process")) & Node.DOCUMENT_POSITION_FOLLOWING));
      assert.equal(await page.locator(".hero-proof a").count(),3);
      await page.locator("[data-hiring-track='ops']").click();
      assert.equal(await page.locator("#contact-brief").getAttribute("href"),"./recruiter-brief.html?track=ops");
      assert.match(await page.locator("#contact-email").getAttribute("href"),/QA%20and%20operations/);
      await page.locator(".hero-proof [data-proof-case='scholarcomp']").click();
      assert.equal(await page.locator("#story h3").innerText(),"ScholarComp");
      assert.equal(new URL(page.url()).searchParams.get("track"),"ops");
      assert.equal(new URL(page.url()).searchParams.get("case"),"scholarcomp");
      assert.equal(await page.locator("#process-heading").evaluate(e=>document.activeElement===e),true);
      await page.reload();
      assert.equal(await page.locator("#story h3").innerText(),"ScholarComp");
      await page.locator("#copy-portfolio").click();
      await page.waitForFunction(()=>document.querySelector("#portfolio-copy-status").textContent.length>0);
      if(await page.locator("#portfolio-copy-fallback").isVisible()){
        const share=new URL(await page.locator("#portfolio-copy-url").inputValue());
        assert.equal(share.searchParams.get("track"),"ops");
        assert.equal(share.searchParams.get("case"),null);
        assert.equal(share.hash,"#top");
      }
      await page.locator("[data-hiring-track='all']").click();
      assert.equal(new URL(page.url()).searchParams.get("case"),null);
      await page.locator(".featured-case[data-proof-case='wonder']").click();
      assert.equal(await page.locator("#story h3").innerText(),"The Wonder Bazzar");
      await page.locator("[data-hiring-track='all']").click();
      const counts = async () => Promise.all(["local","pending","remote"].map(k=>page.locator("#sync-"+k).innerText()));
      assert.deepEqual(await counts(),["0","0","0"]);
      await page.locator("#sync-practice").click();
      await page.locator("#sync-practice").click();
      assert.deepEqual(await counts(),["2","2","0"]);
      assert.ok(await page.locator("#sync-send").isDisabled());
      await page.locator("#sync-connect").click();
      await page.locator("#sync-loss").check();
      await page.locator("#sync-send").click();
      assert.deepEqual(await counts(),["2","2","2"]);
      assert.ok((await page.locator("#sync-status").innerText()).includes("reply was lost"));
      await page.locator("#sync-send").click();
      assert.deepEqual(await counts(),["2","0","2"]);
      assert.ok((await page.locator("#sync-status").innerText()).includes("2 duplicate(s) ignored"));
      await page.locator("#sync-practice").click();
      await page.locator("#sync-send").click();
      assert.deepEqual(await counts(),["3","0","3"]);
      await page.locator("#sync-reset").click();
      assert.deepEqual(await counts(),["0","0","0"]);
      assert.ok(await page.locator("#sync-send").isDisabled());
      assert.equal(await page.locator("#commerce-price").innerText(),"$24.00");
      assert.equal(await page.locator("#commerce-cta").innerText(),"View on Etsy");
      await page.locator("#commerce-size").selectOption("2XL");
      assert.equal(await page.locator("#commerce-price").innerText(),"$26.00");
      await page.locator("#commerce-size").selectOption("3XL");
      assert.equal(await page.locator("#commerce-price").innerText(),"$28.00");
      assert.equal(await page.locator("#commerce-availability").innerText(),"Unavailable");
      assert.equal(await page.locator("#commerce-cta").innerText(),"View on Etsy");
      await page.locator("#commerce-route").selectOption("local");
      assert.equal(await page.locator("#commerce-cta").innerText(),"Sold Out (local)");
      await page.locator("#commerce-color").selectOption("paper");
      assert.equal(await page.locator("#commerce-id").innerText(),"sample-paper-3xl");
      assert.equal(await page.locator("#commerce-cta").innerText(),"Add to Cart (local)");
      await page.locator("#commerce-route").selectOption("flag");
      assert.ok((await page.locator("#commerce-checkout-status").innerText()).includes("still a stub"));
      await page.locator("#commerce-reset").click();
      assert.equal(await page.locator("#commerce-price").innerText(),"$24.00");
      assert.equal(await page.locator("#commerce-cta").innerText(),"View on Etsy");
      await page.locator("#studio-prev").click();
      assert.equal(await page.locator("#studio-title").innerText(),"ScholarComp");
      await page.locator("#studio-next").click();
      assert.equal(await page.locator("#studio-title").innerText(),"Musayyir");
      assert.equal(await page.locator("[data-hero-proj]").count(),6);
      await page.locator("#hero-mobile-zoom").click();
      await page.keyboard.press("Escape");
      assert.equal(await page.locator("#cases .case-choice").count(),9);
      assert.equal(await page.locator("#cases .case-choice img").count(),9);
      assert.equal(await page.locator("#story .story-caption").count(),2);
      assert.ok((await page.locator("#story .story-relationship").innerText()).includes("Identity"));
      assert.ok(await page.locator("#story .story-decision").isVisible());
      const start = page.getByRole("button", {name:/Present my work/});
      await page.locator("#cases button").filter({hasText:"TetouTalk"}).click();
      await start.click();
      assert.equal(await page.locator("#walk-title").innerText(),"TetouTalk");
      const dialog = page.locator("dialog[open]");
      const titles = new Set();
      for (let i=0;i<9;i++) {
        titles.add(await dialog.locator("h2").innerText());
        assert.equal(await dialog.locator(".story-decision").count(),1);
        assert(await dialog.evaluate(d=>d.scrollWidth<=d.clientWidth+1));
        await page.keyboard.press("ArrowRight");
      }
      assert.equal(titles.size,9);
      await page.keyboard.press("Escape");
      assert.equal(await dialog.count(),0);
      // Representative full state matrix at the target desktop/mobile widths.
      if ([1440, 390].includes(width)) {
        for (const choice of await page.locator("#cases button").all()) {
          await choice.click();
          assert.equal(await choice.getAttribute("aria-pressed"), "true");
          assert.equal(await page.locator("#story .story-caption").count(),2);
          assert.equal(await page.locator("#story .story-decision").count(),1);
          for (const img of await page.locator("#story img").all()) await img.evaluate(el => {el.loading="eager";return el.decode()});
        }
        assert.ok((await page.locator("#story .story-decision").innerText()).includes("saved packing checklist"));
        await page.locator("#story input").fill("70");
        await page.locator("#story button").first().focus();
        await page.keyboard.press("Enter");
        assert.ok(await page.locator("#lightbox-modal").isVisible());
        await page.keyboard.press("Escape");
        for (const project of await page.locator("[data-hero-proj]").all()) {
          await project.click();
          assert.equal(await page.locator(await page.locator("#studio-case").getAttribute("href")).count(), 1);
          for (const mode of await page.locator("[data-hero-mode]:enabled").all()) {
            await mode.click();
            for (const img of await page.locator(".stage-dual-canvas img").all()) {
              await img.evaluate(el => el.decode());
            }
          }
        }
        await page.locator("[data-hiring-track='ops']").click();
        assert.equal(await page.locator(".featured-case").first().getAttribute("data-featured-track"), "ops");
        assert.equal(await page.locator("[data-hiring-track='ops']").getAttribute("aria-pressed"), "true");
        assert.equal(await page.locator("[data-track-btn='ops']").getAttribute("aria-pressed"), "true");
        await page.locator("[data-track-btn='ops']").click();
        assert.equal(new URL(page.url()).searchParams.get("track"), "ops");
        assert.equal(await page.locator("[data-track-btn='ops']").getAttribute("aria-pressed"), "true");
        await page.locator("[data-track-btn='all']").click();
        for (const card of await page.locator(".project-card").all()) {
          const routes = await card.locator("[data-proj-route]").count();
          for (let r = 0; r < Math.max(1, routes); r++) {
            if (routes) await card.locator("[data-proj-route]").nth(r).click();
            for (let m = 0; m < await card.locator("[data-proj-mode]").count(); m++) {
              await card.locator("[data-proj-mode]").nth(m).click();
              for (const vp of ["both", "desktop", "mobile"]) {
                await card.locator("[data-proj-vp='" + vp + "']").click();
                assert.equal(await card.locator("[data-proj-vp='" + vp + "']").getAttribute("aria-pressed"), "true");
                for (const img of await card.locator("img").all()) await img.evaluate(el => { el.loading = "eager"; return el.decode(); });
              }
            }
          }
        }
        const zoom = page.locator(".project-card [data-zoom-src]:not(button)").first();
        await zoom.focus();
        await page.keyboard.press("Enter");
        assert.ok(await page.locator("#lightbox-modal").isVisible());
        await page.keyboard.press("Escape");
        assert.ok(await zoom.evaluate(el => el === document.activeElement));
        await page.keyboard.press("Control+k");
        await page.locator("#cmd-input").fill("ScholarComp");
        await page.keyboard.press("ArrowDown");
        await page.keyboard.press("Escape");
        assert.ok(!(await page.locator("#cmd-modal").isVisible()));
        await page.locator("#outreach-tools summary").click();
        for (const selector of ["[data-room-preset]", "[data-mark-mode]", "[data-swatch]", "[data-qa-case]", "[data-lit-plate]", "[data-pitch-tab]"]) {
          for (const btn of await page.locator(selector).all()) {
            await btn.click();
            assert.equal(await btn.getAttribute("aria-pressed"), "true");
          }
        }
        for (const input of await page.locator("input[type=range]").all()) {
          await input.focus(); await page.keyboard.press("ArrowRight");
        }
        assert.equal(await page.locator("#contact .contact-card a[href^='mailto:']").count(), 1);
        await page.locator(".faq-trigger").last().click();
        assert.equal(await page.locator(".faq-trigger").last().getAttribute("aria-expanded"), "true");
      }
      for (const [track, chapter] of [["design",2],["ops",7],["ecom",6],["all",1]]) {
        await page.locator('[data-hiring-track="'+track+'"]').click();
        assert.equal(await page.locator("#role-deck").getAttribute("href"), "./pitch-deck.html#slide-"+chapter);
        assert.equal(await page.locator("#role-brief").getAttribute("href"), "./recruiter-brief.html"+(track==="all"?"":"?track="+track));
        assert.equal(await page.locator(await page.locator(".hero-cta-row .primary-btn").getAttribute("href")).count(), 1);
      }
      assert.equal(await page.locator(".case-role").count(),8);
      await page.locator(".case-notes summary").first().click();
      assert(await page.locator(".case-notes[open] .decision-list").first().isVisible());
      await page.goto(new URL("work.html?case=firstadhan#process",base).href);
      assert.equal(await page.locator("#story h3").innerText(),"First Adhān");
      await page.locator("#copy-story").click();
      await page.waitForFunction(()=>document.querySelector("#story-copy-status").textContent.length>0);
      const status=await page.locator("#story-copy-status").innerText();
      assert(/copied|ready to copy/.test(status));
      if (status.includes("ready")) assert((await page.locator("#story-share-text").inputValue()).includes("First Adhān"));
      await page.locator("#role-deck").click();
      await page.waitForURL("**/pitch-deck.html#slide-1");
      assert.equal(await page.locator("section.slide").count(),8);
      assert.equal(await page.locator("#print-deck").count(),1);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1), "deck overflow "+width);
      await page.locator('.deck-nav a[href="#slide-8"]').click();
      await page.locator('.deck-nav a[href="./recruiter-brief.html"]').click();
      await page.waitForURL("**/recruiter-brief.html");
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1), "brief overflow "+width);
      for (const [track,first] of [["design","musayyir"],["ecom","wonder"],["ops","scholarcomp"],["all","musayyir"]]) {
        await page.locator('[data-brief-track="'+track+'"]').click();
        assert.equal(await page.locator("#resume-experience article").first().getAttribute("data-work"),first);
        assert.equal(await page.locator("#resume-featured a").count(),3);
        assert.equal(await page.locator("#resume-experience article").count(),5);
        assert.equal(await page.locator('[data-brief-track="'+track+'"]').getAttribute("aria-pressed"),"true");
        assert.equal(new URL(page.url()).searchParams.get("track"),track==="all"?null:track);
      }
      await page.goto(new URL("recruiter-brief.html?track=ops",base).href);
      assert.equal(await page.locator("#resume-experience article").first().getAttribute("data-work"),"scholarcomp");
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"role brief overflow "+width);
      if(width===1440){
        const pdf=await page.pdf({preferCSSPageSize:true,printBackground:true});
        assert.equal((pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)||[]).length,1,"brief fits one A4 page");
      }
      assert.deepEqual(errors, [], "runtime or same-origin request errors at " + width);
      await context.close();
      console.log("Passed viewport " + width);
    }
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
