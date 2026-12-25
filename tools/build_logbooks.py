from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re, sys, json
S = ROOT + '/src/'
T = ROOT + '/tools/'
fleet_html = open(S + 'fleet/index.html', encoding='utf-8').read()
fleet_js = open(S + 'assets/js/fleet.js', encoding='utf-8').read()
fleet_css = open(S + 'assets/css/fleet.css', encoding='utf-8').read()
def must(s, a, b):
    if a not in s: sys.exit('missing: ' + a[:90])
    return s.replace(a, b, 1)
h = fleet_html
h = must(h, '<title>ORBY Ops · Fleet</title>', '<title>ORBY Ops · Logbooks</title>')
h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="ORBY Ops logbooks: pilot flight times, aircraft flight logs, client audit minimums and disputes (sample workspace).">', h, count=1)
h = must(h, '../assets/css/fleet.css', '../assets/css/logbooks.css')
h = must(h, '../assets/js/fleet.js', '../assets/js/logbooks.js')
h = must(h, '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Fleet">', '<a data-dc-tpl="353" href="../fleet/index.html" class="nav " aria-current="false" aria-label="Fleet">')
h = must(h, '<a data-dc-tpl="353" href="../logbooks/index.html" class="nav " aria-current="false" aria-label="Logbooks">', '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Logbooks">')
h = h.replace('data-go="overview#crew-', 'data-go="crew#')
help_old = re.search(r'<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Fleet</span>.*?</section>', h, re.S).group(0)
help_new = ('<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Logbooks</span>'
 '<details class="hq"><summary>Where do the flight times come from?</summary><p>Each pilot’s historical times (hours before ORBY) plus every leg logged in ORBY. The last 90 days and 12 months come from logged legs only.</p></details>'
 '<details class="hq"><summary>When does a leg count?</summary><p>The crew submit a flight log for every leg from the Crew App. The leg counts toward each pilot’s logbook once ops approves the log. Approving also adds airframe and engine times in Maintenance.</p></details>'
 '<details class="hq"><summary>Insurance versus client audit minimums</summary><p>Insurance minimums apply to every trip and block an assignment that doesn’t meet them. Client audit and company minimums apply to the clients that require them and warn at assignment.</p></details>'
 '<details class="hq"><summary>Can clients see a pilot’s hours?</summary><p>Only if the pilot gives consent in the Crew App. Then you can show their flight times on the client’s trip page.</p></details></section>')
h = h.replace(help_old, help_new)
main_old = re.search(r'<main class="main fpage" data-fpage>.*?</main>', h, re.S).group(0)
SVG = lambda d, w=16, sw=1.8: '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % (w, w, sw, d)
main_new = ('<main class="main cpage kpage lpage" data-lpage><header class="fhd rv"><h1 class="h1">Logbooks</h1><div class="fact">'
 '<button class="cta-soft" data-lpmore aria-label="More logbook actions">' + SVG('M5 12h.01M12 12h.01M19 12h.01', 20, 2.6) + '</button>'
 '<button class="cta" data-lexport aria-label="Export all">' + SVG('M12 4v12M7 11l5 5 5-5M4 20h16') + '<span class="lgt">Export all</span></button></div></header>'
 '<div class="crow2 rv" style="animation-delay:.05s"><div class="cviews" data-lviews role="tablist" aria-label="Logbook views"></div>'
 '<label class="ssearch" data-lsw>' + SVG('M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z') + '<input type="search" data-lsearch placeholder="Pilot, base or aircraft type" aria-label="Search pilots"></label></div>'
 '<section class="cws kws lws rv" data-lws aria-live="polite" style="animation-delay:.08s"></section></main>')
h = h.replace(main_old, main_new)
open(S + 'logbooks/index.html', 'w', encoding='utf-8').write(h)
# JS
i_page = fleet_js.index('/* fleet page */'); i_mob = fleet_js.index('/* mobile app layer */')
shell = fleet_js[:i_page]; mobile = fleet_js[i_mob:]
shell = must(shell, "(/\\/fleet\\//.test(location.pathname)?'fleet':'overview')", "(/\\/fleet\\//.test(location.pathname)?'fleet':(/\\/crew\\//.test(location.pathname)?'crew':(/\\/compliance\\//.test(location.pathname)?'compliance':(/\\/logbooks\\//.test(location.pathname)?'logbooks':'overview'))))")
mobile = must(mobile, "/\\/fleet\\/$/.test(path)?'Fleet':'Overview'", "/\\/fleet\\/$/.test(path)?'Fleet':/\\/crew\\/$/.test(path)?'Crew':/\\/compliance\\/$/.test(path)?'Compliance':/\\/logbooks\\/$/.test(path)?'Logbooks':'Overview'")
mobile = must(mobile, "{label:'Crew',test:function(){return document.body.classList.contains('cpush');}", "{label:'Logbooks',test:function(){return document.body.classList.contains('cpush');}")
mobile = must(mobile, "scope:'.cdet',back:'[data-cback]',title:'.cdh h2',more:'.cdh .acts [data-cmorec]'", "scope:'.cdet',back:'[data-lback]',title:'.cdh h2',more:'.cdh .acts [data-lmorec]'")
fi = fleet_js.index('var D=', i_page); D, _ = json.JSONDecoder().raw_decode(fleet_js[fi+6:])
data = open(T + 'crew-data.js').read() + '\nvar FL=' + json.dumps(D['ac']) + ';\n' + open(T + 'logbooks-data.js').read()
page = must(open(T + 'logbooks-page.js').read(), '/*@@DATA@@*/', data)
open(S + 'assets/js/logbooks.js', 'w', encoding='utf-8').write(shell + page + '\n' + mobile)
# CSS
css = fleet_css.rstrip(); tail='/* orby-type-scale-v1 */'
if css.endswith(tail): css = css[:-len(tail)].rstrip()
open(S + 'assets/css/logbooks.css', 'w', encoding='utf-8').write(css + '\n' + open(T + 'crew-page.css').read() + '\n' + open(T + 'compliance-page.css').read() + '\n' + open(T + 'logbooks-page.css').read() + '\n' + open(T + 'type-phone.css').read() + open(T + 'bell.css').read() + open(T + 'menu-hover.css').read() + open(T + 'backonly.css').read() + '\n' + tail + '\n')
print('built', len(h), len(shell + page + mobile))
