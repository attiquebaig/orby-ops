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
h = must(h, '<title>ORBY Ops · Fleet</title>', '<title>ORBY Ops · Damage & repairs</title>')
h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="ORBY Ops damage and repairs: crew damage reports, maintenance assessment, repair booking and client charges (sample workspace).">', h, count=1)
h = must(h, '../assets/css/fleet.css', '../assets/css/damage.css')
h = must(h, '../assets/js/fleet.js', '../assets/js/damage.js')
h = must(h, '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Fleet">', '<a data-dc-tpl="353" href="../fleet/index.html" class="nav " aria-current="false" aria-label="Fleet">')
h = re.sub(r'<a data-dc-tpl="353" href="[^"]*" class="nav " aria-current="false" aria-label="Damage([^"]*)">', r'<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Damage\1">', h, count=1)
h = h.replace('data-go="overview#crew-', 'data-go="crew#')
help_old = re.search(r'<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Fleet</span>.*?</section>', h, re.S).group(0)
help_new = ('<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Damage &amp; repairs</span>'
 '<details class="hq"><summary>Who decides if damage matters?</summary><p>Maintenance. Damage to the exterior, structure, windows, gear, engines, cockpit or cabin safety equipment needs a squawk before the next release (135.65).</p></details>'
 '<details class="hq"><summary>Charging a client</summary><p>Send the photos and quote, wait for their authorization, then collect. The charge is the same record in Incidentals.</p></details>'
 '<details class="hq"><summary>Is the evidence safe?</summary><p>Originals are stored write-once with time, place and SHA-256. Copies shared outside ORBY have location removed, and every access is logged.</p></details></section>')
h = h.replace(help_old, help_new)
main_old = re.search(r'<main class="main fpage" data-fpage>.*?</main>', h, re.S).group(0)
SVG = lambda d, w=16, sw=1.8: '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % (w, w, sw, d)
main_new = ('<main class="main cpage kpage dpage" data-dpage><header class="fhd rv"><h1 class="h1">Damage &amp; repairs</h1><div class="fact">'
 '<button class="cta-soft" data-dpmore aria-label="More damage actions">' + SVG('M5 12h.01M12 12h.01M19 12h.01', 20, 2.6) + '</button>'
 '<button class="cta-soft" data-dcsv>' + SVG('M12 4v12M7 11l5 5 5-5M4 20h16') + 'Export CSV</button>'
 '<button class="cta" data-dadd aria-label="Report damage">' + SVG('M12 5v14M5 12h14', 18, 2.2) + '<span class="lgt">Report damage</span></button></div></header>'
 '<div class="crow2 rv" style="animation-delay:.05s"><div class="cviews" data-dviews role="tablist" aria-label="Damage views"></div>'
 '<label class="ssearch">' + SVG('M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z') + '<input type="search" data-dsearch placeholder="Tail, report or place" aria-label="Search damage reports"></label></div>'
 '<section class="cws kws dws rv" data-dws aria-live="polite" style="animation-delay:.08s"></section></main>')
h = h.replace(main_old, main_new)
open(S + 'damage/index.html', 'w', encoding='utf-8').write(h)
# JS
i_page = fleet_js.index('/* fleet page */'); i_mob = fleet_js.index('/* mobile app layer */')
shell = fleet_js[:i_page]; mobile = fleet_js[i_mob:]
shell = must(shell, "(/\\/fleet\\//.test(location.pathname)?'fleet':'overview')", "(/\\/fleet\\//.test(location.pathname)?'fleet':(/\\/crew\\//.test(location.pathname)?'crew':(/\\/compliance\\//.test(location.pathname)?'compliance':(/\\/logbooks\\//.test(location.pathname)?'logbooks':(/\\/damage\\//.test(location.pathname)?'damage':'overview')))))")
mobile = must(mobile, "/\\/fleet\\/$/.test(path)?'Fleet':'Overview'", "/\\/fleet\\/$/.test(path)?'Fleet':/\\/crew\\/$/.test(path)?'Crew':/\\/compliance\\/$/.test(path)?'Compliance':/\\/logbooks\\/$/.test(path)?'Logbooks':/\\/damage\\/$/.test(path)?'Damage':'Overview'")
mobile = must(mobile, "{label:'Crew',test:function(){return document.body.classList.contains('cpush');}", "{label:'Damage',test:function(){return document.body.classList.contains('cpush');}")
mobile = must(mobile, "scope:'.cdet',back:'[data-cback]',title:'.cdh h2',more:'.cdh .acts [data-cmorec]'", "scope:'.cdet',back:'[data-dback]',title:'.cdh h2',more:'.cdh .acts [data-dmorec]'")
fi = fleet_js.index('var D=', i_page); D, _ = json.JSONDecoder().raw_decode(fleet_js[fi+6:])
data = '\nvar FL=' + json.dumps(D['ac']) + ';\nvar TR=' + json.dumps(D.get('trips',[])) + ';\n' + open(T + 'damage-data.js').read()
page = must(open(T + 'damage-page.js').read(), '/*@@DATA@@*/', data)
open(S + 'assets/js/damage.js', 'w', encoding='utf-8').write(shell + page + '\n' + mobile)
# CSS
css = fleet_css.rstrip(); tail='/* orby-type-scale-v1 */'
if css.endswith(tail): css = css[:-len(tail)].rstrip()
open(S + 'assets/css/damage.css', 'w', encoding='utf-8').write(css + '\n' + open(T + 'crew-page.css').read() + '\n' + open(T + 'compliance-page.css').read() + '\n' + open(T + 'logbooks-page.css').read() + '\n' + open(T + 'maint-page.css').read() + '\n' + open(T + 'type-phone.css').read() + open(T + 'bell.css').read() + open(T + 'menu-hover.css').read() + open(T + 'backonly.css').read() + '\n' + tail + '\n')
print('built', len(h), len(shell + page + mobile))
