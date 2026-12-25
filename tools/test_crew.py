from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import asyncio, sys
from playwright.async_api import async_playwright
URL = 'http://localhost:8800/crew/index.html'
OUT = ROOT + '/shots/'

async def run(mode):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        mob = mode == 'mobile'
        ctx = await b.new_context(viewport={'width': 390, 'height': 844} if mob else {'width': 1440, 'height': 900}, device_scale_factor=2 if mob else 1, is_mobile=mob, has_touch=mob, accept_downloads=True)
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append('PAGEERROR ' + str(e)))
        pg.on('console', lambda m: errs.append('console ' + m.text) if m.type == 'error' and 'TUNNEL' not in m.text else None)
        await pg.goto(URL, wait_until='networkidle'); await pg.wait_for_timeout(500)
        log = lambda *a: print(mode, '|', *a)
        async def toast():
            t = await pg.locator('.toast span').all_text_contents(); return t[-1] if t else ''
        async def dlg_btn(label):
            await pg.locator('.dlg .dft button', has_text=label).last.click(); await pg.wait_for_timeout(250)

        # views
        for v in ['cal', 'appr', 'travel', 'notes', 'roster']:
            await pg.locator(f'[data-cv="{v}"]').evaluate('e=>e.click()'); await pg.wait_for_timeout(200)
        log('views ok')
        # pryce eligibility
        await pg.click('[data-cid="pryce"]'); await pg.wait_for_timeout(300)
        await pg.click('[data-ctab="quals"]'); await pg.wait_for_timeout(200)
        n = await pg.locator('[data-celig]').count()
        for i in range(n):
            await pg.locator('[data-celig]').first.click(); await pg.wait_for_timeout(120)
        log('pryce after marking', n, 'items:', await toast(), '| pill:', await pg.locator('.cdh .fpill').first.text_content())
        if mob:
            vis = await pg.locator('header.top .mback').is_visible()
            log('app bar back visible on push:', vis, '| title:', await pg.locator('header.top .mtitle').text_content())
            await pg.screenshot(path=OUT + 'm-t-pushed.png')
            await pg.click('header.top .mback'); await pg.wait_for_timeout(300)
            log('back -> list visible:', await pg.locator('[data-cls]').is_visible())
        # hale tabs
        await pg.click('[data-cid="hale"]'); await pg.wait_for_timeout(300)
        for t in ['limits', 'quals', 'docs', 'sched', 'today']:
            await pg.locator(f'.ctabs [data-ctab="{t}"]').evaluate('e=>e.click()'); await pg.wait_for_timeout(150)
        log('hale tabs ok')
        # hold via menu / sheet
        if mob:
            await pg.locator('header.top .mmore').click()
        else:
            await pg.locator('.cdh .acts [data-cmorec]').click()
        await pg.wait_for_timeout(250)
        if mob:
            await pg.locator('.fsheet [data-sa="hold"]').click()
        else:
            await pg.locator('[data-cmenu] [data-ca="hold"]').click()
        await pg.wait_for_timeout(300)
        await pg.fill('.dlg [data-hr]', 'Pending a check ride after the incident review'); await dlg_btn('Put on hold')
        log('hold:', await toast(), '| pill:', await pg.locator('.cdh .fpill').first.text_content())
        if mob: await pg.click('header.top .mback'); await pg.wait_for_timeout(200)
        # add crew
        if mob: await pg.click('[data-cadd]')
        else: await pg.click('[data-cadd]')
        await pg.wait_for_timeout(250)
        await pg.fill('.dlg [data-an]', 'Ava Lindell'); await pg.select_option('.dlg [data-ar]', 'Flight Attendant'); await pg.fill('.dlg [data-ae]', 'ava.lindell@exampleair.com')
        if mob: await pg.screenshot(path=OUT + 'm-t-add.png')
        await dlg_btn('Add to roster')
        log('add:', await toast(), '| selected:', await pg.locator('.cdh h2').first.text_content())
        if mob: await pg.click('header.top .mback'); await pg.wait_for_timeout(200)
        # rules
        if mob:
            await pg.click('[data-cpmore]'); await pg.wait_for_timeout(250); await pg.locator('.fsheet [data-sa="rules"]').click(); await pg.wait_for_timeout(300)
        else:
            await pg.click('.fact [data-crules]'); await pg.wait_for_timeout(250)
        if mob: await pg.screenshot(path=OUT + 'm-t-rules.png')
        await pg.fill('.dlg [data-rv="0"]', '13'); await dlg_btn('Save company rules')
        log('rules:', await toast())
        # message crew
        if mob:
            await pg.click('[data-cpmore]'); await pg.wait_for_timeout(250); await pg.locator('.fsheet [data-sa="msg"]').click(); await pg.wait_for_timeout(300)
        else:
            await pg.click('.fact [data-cmsg]'); await pg.wait_for_timeout(250)
        await pg.locator('.dlg [data-qs="pilots"]').click()
        await pg.fill('.dlg [data-ms]', 'Hangar door closed for maintenance'); await pg.fill('.dlg [data-mb]', 'Use gate B at TEB until Monday.')
        await dlg_btn('Send'); log('msg:', await toast())
        # approvals
        await pg.locator('[data-cv="appr"]').evaluate('e=>e.click()'); await pg.wait_for_timeout(200)
        await pg.click('[data-rapp="r1"]'); await pg.wait_for_timeout(200); log('approve:', await toast())
        await pg.click('[data-rdec="r2"]'); await pg.wait_for_timeout(200); await dlg_btn('Decline'); log('decline:', await toast())
        await pg.click('[data-qver="q1"]'); await pg.wait_for_timeout(200); log('verify:', await toast())
        await pg.click('[data-qrej="q2"]'); await pg.wait_for_timeout(200); await dlg_btn('Reject'); log('reject:', await toast())
        log('approvals badge now:', await pg.locator('[data-cv="appr"]').text_content())
        await pg.locator('[data-cremind]').first.click(); await pg.wait_for_timeout(150); log('remind:', await toast())
        # sick report
        await pg.click('[data-csick]'); await pg.wait_for_timeout(250); await pg.select_option('.dlg [data-dc]', 'whitaker'); await dlg_btn('Report and notify ops')
        log('sick:', await toast())
        # calendar + day dialog + event
        await pg.locator('[data-cv="cal"]').evaluate('e=>e.click()'); await pg.wait_for_timeout(250)
        if mob:
            await pg.click('[data-cwk="7"]'); await pg.wait_for_timeout(150); await pg.locator('[data-cmd]').nth(2).click(); await pg.wait_for_timeout(150)
            await pg.screenshot(path=OUT + 'm-t-cal.png')
            await pg.locator('.cagr').first.click()
        else:
            await pg.click('[data-cconf]'); await pg.wait_for_timeout(150); log('conflict rows:', await pg.locator('tbody tr').count()); await pg.click('[data-cconf]'); await pg.wait_for_timeout(150)
            await pg.select_option('[data-cmode]', '2w'); await pg.wait_for_timeout(200)
            await pg.screenshot(path=OUT + 'd-t-cal2w.png')
            await pg.locator('.ccell').nth(3).click()
        await pg.wait_for_timeout(250); log('day dialog:', await pg.locator('.dlg h2').text_content())
        await dlg_btn('Add event'); await pg.wait_for_timeout(250)
        await pg.select_option('.dlg [data-dk]', 'off'); await dlg_btn('Add to calendar'); log('event:', await toast())
        # travel
        await pg.locator('[data-cv="travel"]').evaluate('e=>e.click()'); await pg.wait_for_timeout(200); await pg.click('[data-ctravel]'); await pg.wait_for_timeout(250)
        await pg.fill('.dlg [data-dd]', 'UA 1440 · EWR → MIA'); await dlg_btn('Save travel'); log('travel:', await toast())
        # deep link from overview
        await pg.goto(URL + '#crew-okafor'); await pg.wait_for_timeout(500)
        log('deep link:', await pg.locator('.cdh h2').first.text_content())
        # dark mode render
        await pg.evaluate("document.querySelector('.orby').classList.add('dark')"); await pg.wait_for_timeout(200)
        await pg.screenshot(path=OUT + ('m' if mob else 'd') + '-t-dark.png')
        for e in errs: log('ERR', e)
        log('errors:', len(errs))
        await b.close()

async def main():
    await run('desktop'); await run('mobile')
asyncio.run(main())
