from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import asyncio
from playwright.async_api import async_playwright
OVF=open(ROOT + '/tools/ovf.js').read()
CASES=[('wallet/index.html',''),('wallet/index.html#history',''),('wallet/index.html#ready',''),('incidentals/index.html',''),('incidentals/index.html#questioned',''),('incidentals/index.html#closed',''),('finance/index.html',''),('finance/index.html#payouts',''),('finance/index.html#invoices',''),('finance/index.html#owners',''),('finance/index.html#cancellations',''),('finance/index.html#tax',''),('finance/index.html#disputes',''),('finance/index.html#expenses',''),('maintenance/index.html',''),('maintenance/index.html#sq-3318',''),('maintenance/index.html#inspections',''),('maintenance/index.html#records',''),('maintenance/index.html#mel',''),('damage/index.html',''),('damage/index.html#dmg-1042',''),('logbooks/index.html',''),('logbooks/index.html#whitaker',''),('logbooks/index.html#flight-logs',''),('logbooks/index.html#minimums',''),('logbooks/index.html#disputes',''),('requests/index.html',"document.querySelector('.rqi[data-id=dal-sjd]').click()"),('index.html',''),('crew-app/index.html',''),('overview/index.html',''),('overview/index.html',"document.querySelector('.ocard .ohead').click()"),('requests/index.html',''),('requests/index.html',"document.querySelectorAll('.rqi')[2].click()"),
('messages/index.html',''),('messages/index.html',"document.querySelector('.mlist button, .mlist [data-cid]')&&document.querySelector('.mlist button').click()"),('schedule/index.html',''),('schedule/index.html',"document.querySelector('.sagenda [data-ev]').click()"),
('fleet/index.html',''),('fleet/index.html#N92VT',''),('crew/index.html',''),('crew/index.html#calendar',''),('crew/index.html#approvals',''),('crew/index.html#travel',''),('crew/index.html#notices',''),
('crew/index.html#hale',''),('crew/index.html#hale',"document.querySelector('[data-ctab=limits]').click()"),('crew/index.html#hale',"document.querySelector('[data-ctab=sched]').click()"),('crew/index.html#pryce',"document.querySelector('[data-ctab=quals]').click()"),
('crew/index.html',"document.querySelector('[data-cpmore]').click()"),('crew/index.html',"document.querySelector('[data-cadd]').click()"),('compliance/index.html',''),('compliance/index.html#orb-24110',''),('compliance/index.html#orb-24104',"document.querySelector('[data-kdet] .kchk [data-ka=assign]').click()"),('compliance/index.html#risk',''),('compliance/index.html#following',''),('compliance/index.html#permits',''),('compliance/index.html#safety',''),('compliance/index.html#safety',"document.querySelector('[data-khz]').click()"),('compliance/index.html#manuals',''),('compliance/index.html#risk',"document.querySelector('[data-kpmore]').click()"),('messages/index.html',"[...document.querySelectorAll('*')].find(e=>e.textContent==='Jordan Pike'&&e.tagName==='B').click()")]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        for w in [390,360,340,320]:
            ctx=await b.new_context(viewport={'width':w,'height':800},is_mobile=True,has_touch=True)
            for u,js in CASES:
                pg=await ctx.new_page();await pg.goto('http://localhost:8800/'+u,wait_until='networkidle');await pg.wait_for_timeout(500)
                if js:
                    try: await pg.evaluate(js);await pg.wait_for_timeout(500)
                    except Exception as e: print('jsfail',u,e)
                for y in [0,1200,3000]:
                    await pg.evaluate(f'scrollTo(0,{y})');await pg.wait_for_timeout(150)
                    r=await pg.evaluate('()=>{'+OVF+'}')
                    sw=int(r.split()[0])
                    if sw>w: print(w,u,js[:40],'y',y,'->',r[:300]);break
                await pg.close()
            await ctx.close()
        await b.close()
asyncio.run(main())
