import asyncio
from playwright.async_api import async_playwright
B='http://localhost:8800/'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for mode in ['desktop','mobile']:
            mob=mode=='mobile'
            ctx=await b.new_context(viewport={'width':390,'height':844} if mob else {'width':1440,'height':900},is_mobile=mob,has_touch=mob)
            pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            ev=pg.evaluate
            await pg.goto(B+'overview/index.html',wait_until='networkidle');await pg.wait_for_timeout(400)
            r={}
            r['att collapsed']=await ev("document.querySelector('.ocard').classList.contains('ocol')")
            await pg.click('.ocard .ohead');await pg.wait_for_timeout(200)
            r['att open shows rows']=await ev("[...document.querySelectorAll('.ocard .att')].every(e=>e.offsetParent)")
            await pg.click('.ocard .otoggle');await pg.wait_for_timeout(200)
            r['att collapsed again']=await ev("document.querySelector('.ocard').classList.contains('ocol')")
            r['flights visible']=await ev("[...document.querySelectorAll('#flights li')].filter(e=>e.offsetParent).length")
            await ev("[...document.querySelectorAll('.omore')].find(b=>/flights/.test(b.textContent)).click()");await pg.wait_for_timeout(150)
            r['flights after show all']=await ev("[...document.querySelectorAll('#flights li')].filter(e=>e.offsetParent).length")
            await ev("document.querySelector('[data-atab=\"watch\"]').click()");await pg.wait_for_timeout(150)
            r['crew watch tab rows']=await ev("[...document.querySelectorAll('#crew [data-alert]')].filter(e=>e.offsetParent).length")
            r['map hidden on phone']=await ev("!document.querySelector('#fleet .fl').offsetParent")
            await pg.goto(B+'overview/index.html#crew-pryce');await pg.wait_for_timeout(800)
            r['deep link pryce visible']=await ev("!!document.querySelector('[data-alert=\"pryce\"]').offsetParent")
            await pg.goto(B+'overview/index.html#att-flags');await pg.wait_for_timeout(800)
            r['deep link flags expands']=await ev("!document.querySelector('.ocard').classList.contains('ocol')")
            # crew
            await pg.goto(B+'crew/index.html',wait_until='networkidle');await pg.wait_for_timeout(300)
            r['rest group collapsed']=await ev("!document.querySelector('[data-dx=\"grp-rest\"]').open")
            await pg.click('[data-dx="grp-rest"] > summary');await pg.wait_for_timeout(150)
            r['rest group opens']=await ev("document.querySelector('[data-dx=\"grp-rest\"]').open")
            await pg.select_option('[data-cfsel]','duty');await pg.wait_for_timeout(150)
            r['filter on duty rows']=await ev("document.querySelectorAll('[data-cls] .cxr').length")
            await pg.select_option('[data-cfsel]','all')
            await pg.goto(B+'crew/index.html#carver');await pg.wait_for_timeout(500)
            await ev("document.querySelector('[data-ctab=limits]').click()");await pg.wait_for_timeout(150)
            r['crew cards without arrows']=await ev("document.querySelectorAll('.cdet details').length===0&&document.querySelectorAll('.cdet .dxc').length===0")
            r['crew limits cards']=await ev("document.querySelectorAll('.cdet .fcard').length")
            await pg.goto(B+'fleet/index.html#N10QR');await pg.wait_for_timeout(500)
            r['fleet cards all open']=await ev("document.querySelectorAll('.fcard.xcol, .xchev').length===0")
            hs=await ev("(()=>{var g=document.querySelector('.fdet .fgrid');var c=[...g.children].filter(x=>!x.classList.contains('full'));return c.map(x=>Math.round(x.getBoundingClientRect().height)).join(',')})()")
            r['fleet card heights']=hs
            print(mode,r,'errors',errs)
        await b.close()
asyncio.run(main())
