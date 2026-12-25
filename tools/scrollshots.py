from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import asyncio,sys
from playwright.async_api import async_playwright
async def m(url,prefix,mode,n):
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        mob=mode=='mobile'
        ctx=await b.new_context(viewport={'width':390,'height':844} if mob else {'width':1440,'height':900},device_scale_factor=1,is_mobile=mob,has_touch=mob)
        pg=await ctx.new_page();await pg.goto('http://localhost:8800/'+url,wait_until='networkidle');await pg.wait_for_timeout(600)
        for k in range(int(n)):
            await pg.evaluate(f'window.scrollTo(0,{k}*(innerHeight-120))');await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'{ROOT}/shots/{prefix}{k}.png')
        print(await pg.evaluate('document.documentElement.scrollHeight'))
        await b.close()
asyncio.run(m(*sys.argv[1:]))
