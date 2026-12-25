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
h = must(h, '<title>ORBY Ops · Fleet</title>', '<title>ORBY Ops · Maintenance</title>')
h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="ORBY Ops maintenance: squawks, MEL deferrals, inspections, components, ADs and service difficulty reports (sample workspace).">', h, count=1)
h = must(h, '../assets/css/fleet.css', '../assets/css/maintenance.css')
h = must(h, '../assets/js/fleet.js', '../assets/js/maintenance.js')
h = must(h, '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Fleet">', '<a data-dc-tpl="353" href="../fleet/index.html" class="nav " aria-current="false" aria-label="Fleet">')
h = re.sub(r'<a data-dc-tpl="353" href="[^"]*" class="nav " aria-current="false" aria-label="Maintenance([^"]*)">', r'<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Maintenance\1">', h, count=1)
h = h.replace('data-go="overview#crew-', 'data-go="crew#')
help_old = re.search(r'<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Fleet</span>.*?</section>', h, re.S).group(0)
help_new = ('<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Maintenance</span>'
 '<details class="hq"><summary>When is an aircraft grounded?</summary><p>An open squawk that affects airworthiness with no disposition, or an overdue AD. Only a return to service signed by a certificated person clears it.</p></details>'
 '<details class="hq"><summary>How do MEL deferrals work?</summary><p>Defer an item from your MEL under OpSpec D095. Category B, C and D items must be repaired within 3, 10 and 120 calendar days, not counting the day found.</p></details>'
 '<details class="hq"><summary>Where do hours and cycles come from?</summary><p>The airframe baseline plus every approved flight log in Logbooks. Each log adds a row per engine and APU.</p></details></section>')
h = h.replace(help_old, help_new)
main_old = re.search(r'<main class="main fpage" data-fpage>.*?</main>', h, re.S).group(0)
SVG = lambda d, w=16, sw=1.8: '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % (w, w, sw, d)
main_new = ('<main class="main cpage kpage mpage2" data-mpage2><header class="fhd rv"><h1 class="h1">Maintenance</h1><div class="fact">'
 '<button class="cta-soft" data-mpmore aria-label="More maintenance actions">' + SVG('M5 12h.01M12 12h.01M19 12h.01', 20, 2.6) + '</button>'
 '<button class="cta-soft" data-mrts>' + SVG('M5 12.5l4.5 4.5L19 7.5') + 'Request return to service</button>'
 '<button class="cta" data-sqadd aria-label="Log squawk">' + SVG('M12 5v14M5 12h14', 18, 2.2) + '<span class="lgt">Log squawk</span></button></div></header>'
 '<div class="crow2 rv" style="animation-delay:.05s"><div class="cviews" data-mviews role="tablist" aria-label="Maintenance views"></div>'
 '<label class="ssearch" data-msw>' + SVG('M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z') + '<input type="search" data-msearch placeholder="Tail, squawk or ATA" aria-label="Search squawks"></label></div>'
 '<section class="cws kws mxws rv" data-mws aria-live="polite" style="animation-delay:.08s"></section></main>')
h = h.replace(main_old, main_new)
open(S + 'maintenance/index.html', 'w', encoding='utf-8').write(h)
# JS
i_page = fleet_js.index('/* fleet page */'); i_mob = fleet_js.index('/* mobile app layer */')
shell = fleet_js[:i_page]; mobile = fleet_js[i_mob:]
shell = must(shell, "(/\\/fleet\\//.test(location.pathname)?'fleet':'overview')", "(/\\/fleet\\//.test(location.pathname)?'fleet':(/\\/crew\\//.test(location.pathname)?'crew':(/\\/compliance\\//.test(location.pathname)?'compliance':(/\\/logbooks\\//.test(location.pathname)?'logbooks':(/\\/maintenance\\//.test(location.pathname)?'maintenance':'overview')))))")
mobile = must(mobile, "/\\/fleet\\/$/.test(path)?'Fleet':'Overview'", "/\\/fleet\\/$/.test(path)?'Fleet':/\\/crew\\/$/.test(path)?'Crew':/\\/compliance\\/$/.test(path)?'Compliance':/\\/logbooks\\/$/.test(path)?'Logbooks':/\\/maintenance\\/$/.test(path)?'Maintenance':'Overview'")
mobile = must(mobile, "{label:'Crew',test:function(){return document.body.classList.contains('cpush');}", "{label:'Maintenance',test:function(){return document.body.classList.contains('cpush');}")
mobile = must(mobile, "scope:'.cdet',back:'[data-cback]',title:'.cdh h2',more:'.cdh .acts [data-cmorec]'", "scope:'.cdet',back:'[data-mback]',title:'.cdh h2',more:'.cdh .acts [data-mmorec]'")
fi = fleet_js.index('var D=', i_page); D, _ = json.JSONDecoder().raw_decode(fleet_js[fi+6:])
data = '\nvar FL=' + json.dumps(D['ac']) + ';\n' + open(T + 'maint-data.js').read()
page = must(open(T + 'maint-page.js').read(), '/*@@DATA@@*/', data)
open(S + 'assets/js/maintenance.js', 'w', encoding='utf-8').write(shell + page + '\n' + mobile)
# CSS
css = fleet_css.rstrip(); tail='/* orby-type-scale-v1 */'
if css.endswith(tail): css = css[:-len(tail)].rstrip()
open(S + 'assets/css/maintenance.css', 'w', encoding='utf-8').write(css + '\n' + open(T + 'crew-page.css').read() + '\n' + open(T + 'compliance-page.css').read() + '\n' + open(T + 'logbooks-page.css').read() + '\n' + open(T + 'maint-page.css').read() + '\n' + open(T + 'type-phone.css').read() + open(T + 'bell.css').read() + open(T + 'menu-hover.css').read() + open(T + 'backonly.css').read() + '\n' + tail + '\n')
print('built', len(h), len(shell + page + mobile))
