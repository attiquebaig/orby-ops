"""Screenshot helper: python3 shot.py <url-path> <out.png> [mobile|desktop|tablet] [js-to-run-before] [full]"""
import sys, asyncio
from playwright.async_api import async_playwright

async def main():
    path, out = sys.argv[1], sys.argv[2]
    mode = sys.argv[3] if len(sys.argv) > 3 else 'desktop'
    js = sys.argv[4] if len(sys.argv) > 4 else ''
    full = len(sys.argv) > 5 and sys.argv[5] == 'full'
    vp = {'mobile': (390, 844), 'desktop': (1440, 900), 'tablet': (900, 1100)}[mode]
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        ctx = await b.new_context(viewport={'width': vp[0], 'height': vp[1]}, device_scale_factor=1 if mode=='desktop' else 2,
                                  is_mobile=(mode == 'mobile'), has_touch=(mode == 'mobile'))
        pg = await ctx.new_page()
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append('console.' + m.type + ': ' + m.text) if m.type == 'error' and 'TUNNEL' not in m.text else None)
        await pg.goto('http://localhost:8800/' + path, wait_until='networkidle')
        await pg.wait_for_timeout(900)
        if js:
            for step in js.split(';;'):
                if step.strip():
                    r = await pg.evaluate('async()=>{' + step + '}')
                    if r is not None: print('js:', r)
                    await pg.wait_for_timeout(700)
        await pg.screenshot(path=out, full_page=full)
        for e in errs: print('ERR', e)
        await b.close()

asyncio.run(main())
