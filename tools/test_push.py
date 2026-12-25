from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        for mode in ['mobile','desktop']:
            mob = mode=='mobile'
            ctx = await b.new_context(viewport={'width':390,'height':844} if mob else {'width':1440,'height':900}, device_scale_factor=2 if mob else 1, is_mobile=mob, has_touch=mob)
            for name, url, open_js, list_sel in [
                ('fleet','fleet/index.html',"document.querySelectorAll('[data-reg]')[2].click()",'[data-fls]'),
                ('requests','requests/index.html',"document.querySelectorAll('.rqi')[2].click()",'.rqlist'),
                ('schedule','schedule/index.html',"(document.querySelector('.sagenda [data-ev]')&&document.querySelector('.sagenda [data-ev]').offsetParent?document.querySelector('.sagenda [data-ev]'):document.querySelector('.sscroll [data-ev]')).click()",'[data-sboard]'),
                ('crew','crew/index.html',"document.querySelectorAll('[data-cid]')[3].click()",'[data-cls]'),
                ('messages','messages/index.html',"",'.mlist'),
                ('overview','overview/index.html',"",'main')]:
                pg = await ctx.new_page(); errs=[]
                pg.on('pageerror', lambda e: errs.append(str(e)))
                await pg.goto('http://localhost:8800/'+url, wait_until='networkidle'); await pg.wait_for_timeout(500)
                if not mob: await pg.screenshot(path=f'{ROOT}/shots/r-{name}-{mode}.png')
                res=''
                if open_js:
                    await pg.evaluate(open_js); await pg.wait_for_timeout(500)
                    pushed = await pg.evaluate("document.querySelector('header.top').classList.contains('pushed')")
                    t = await pg.evaluate("(document.querySelector('header.top .mtitle')||{}).textContent")
                    if mob:
                        await pg.screenshot(path=f'{ROOT}/shots/r-{name}-pushed.png')
                        await pg.click('header.top .mback'); await pg.wait_for_timeout(500)
                        back = await pg.evaluate("!document.querySelector('header.top').classList.contains('pushed')")
                        vis = await pg.locator(list_sel).first.is_visible()
                        res=f'pushed={pushed} title={t!r} back_ok={back} list_visible={vis}'
                    else:
                        res=f'pushed(desktop, expect False)={pushed}'
                if mob: await pg.screenshot(path=f'{ROOT}/shots/r-{name}-{mode}.png')
                print(mode, name, res, 'errors:', errs)
                await pg.close()
            await ctx.close()
        await b.close()
asyncio.run(main())
