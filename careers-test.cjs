// Optional development smoke test. All data stays in a disposable browser context.
const {chromium} = require(process.env.PW || 'playwright-core');
const assert = require('node:assert/strict');
(async () => {
  const browser = await chromium.launch();
  try {
    const ctx = await browser.newContext({baseURL:'http://127.0.0.1:8059', reducedMotion:'reduce'});
    const errors = [];
    const page = await ctx.newPage(), admin = await ctx.newPage();
    for (const p of [page,admin]) {
      p.setDefaultTimeout(10000);
      await p.route('https://fonts.googleapis.com/**',route=>route.abort());
      p.on('pageerror',e => errors.push(e.message));
    }
    await page.goto('/careers.html');
    await page.getByText(/no positions available/i).waitFor();
    assert(await page.locator('#filters').isHidden());
    assert(!/demo|prototype|sample/i.test(await page.innerText('body')));
    const password = require('node:crypto').randomUUID();
    async function login(value) {
      await admin.fill('[name=username]','editor');
      await admin.fill('[name=password]',value);
      await admin.keyboard.press('Enter');
    }
    await admin.goto('/admin');
    await login(password);
    await admin.waitForSelector('#editor');
    const data = {title:'Test Intern',team:'Design',location:'Test City',mode:'Remote',
      responsibilities:'Testing', requirements:'Test skill',url:'https://example.invalid/'};
    for (const [field,value] of Object.entries(data)) {
      if (field === 'url') continue;
      const input = admin.locator('[name='+field+']');
      if (field === 'mode') await input.selectOption(value);
      else await input.fill(value);
    }
    await admin.click('#save');
    await admin.waitForSelector('article');
    await admin.click('#export');
    await admin.getByText(/Complete the location/).waitFor();
    await admin.click('article button');
    await admin.fill('[name=url]',data.url);
    await admin.click('#save');
    admin.on('dialog',d=>d.accept());
    const pending = admin.waitForEvent('download');
    await admin.click('#export');
    const file = await pending;
    assert.deepEqual(JSON.parse(require('fs').readFileSync(await file.path(),'utf8')),[data]);
    await admin.click('#logout');
    await admin.waitForSelector('#login');
    await login('wrong');
    await admin.waitForSelector('#login-error:not(:empty)');
    await login(password);
    await admin.waitForSelector('article');
    await page.reload();
    await page.getByText(/no positions available/i).waitFor();
    let offline = true;
    await page.route('**/openings.json',route=>offline ? route.abort() : route.fulfill({json:[
      data,{...data,title:'Other Intern',team:'Other',mode:'Hybrid',location:'Other'}]}));
    await page.reload();
    await page.waitForSelector('#status button');
    offline = false;
    await page.click('#status button');
    await page.locator('summary').nth(1).waitFor();
    for (const width of [1440,900,390,320]) {
      for (const p of [page,admin]) {
        await p.setViewportSize({width,height:900});
        await p.waitForSelector('.site-nav-logo img');
        assert(await p.locator('.site-nav-logo img').evaluate(img=>img.naturalWidth>0));
        const mobile = width < 900;
        const nav = p.locator(mobile ? '#nav-menu' : '.site-nav-links');
        if (mobile) {
          await p.focus('#nav-toggle');
          await p.keyboard.press('Enter');
          await p.keyboard.press('Tab');
          assert(await p.locator('#nav-menu a:focus').count());
        }
        assert(await nav.locator('[aria-current][href="careers.html"]').isVisible());
        assert.deepEqual(await nav.locator('.site-nav-link').evaluateAll(links=>links.map(a=>a.getAttribute('href'))),
          ['index.html','about.html','work.html','services.html','careers.html','contact.html']);
        if (mobile) {
          await p.keyboard.press('Escape');
          assert(await p.locator('#nav-toggle:focus').count());
          assert(await nav.isHidden());
        }
        assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
        if (process.env.REVIEW && [1440,390].includes(width))
          await p.screenshot({path:(p===page?'public':'admin')+width+'.png'});
      }
      await page.fill('input','design');
      assert.equal(await page.locator('summary').count(),1);
      await page.click('[type=reset]');
      await page.locator('summary').nth(1).waitFor();
      await page.selectOption('[name=mode]','Hybrid');
      assert.equal(await page.locator('summary').count(),1);
      await page.click('[type=reset]');
      await page.locator('summary').nth(1).waitFor();
      await page.locator('summary').first().focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('details[open] a').getAttribute('href'),data.url);
      await page.keyboard.press('Enter');
      console.log(width,'passed');
    }
    await admin.click('article .plain');
    await admin.getByText(/No drafts/).waitFor();
    assert.deepEqual(errors,[]);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
