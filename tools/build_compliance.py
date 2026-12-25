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
h = must(h, '<title>ORBY Ops · Fleet</title>', '<title>ORBY Ops · Compliance</title>')
h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="ORBY Ops compliance: flight release, flight risk (FRAT), flight following, permits, safety reports, manuals and OpSpecs (sample workspace).">', h, count=1)
h = must(h, '../assets/css/fleet.css', '../assets/css/compliance.css')
h = must(h, '../assets/js/fleet.js', '../assets/js/compliance.js')
h = must(h, '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Fleet">', '<a data-dc-tpl="353" href="../fleet/index.html" class="nav " aria-current="false" aria-label="Fleet">')
h = must(h, '<a data-dc-tpl="353" href="../compliance/index.html" class="nav " aria-current="false" aria-label="Compliance">', '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Compliance">')
h = h.replace('data-go="overview#crew-', 'data-go="crew#')
help_old = re.search(r'<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Fleet</span>.*?</section>', h, re.S).group(0)
help_new = ('<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Compliance</span>'
 '<details class="hq"><summary>When can a flight be released?</summary><p>Only when every release check passes: crew assigned, crew qualifications, duty and rest, aircraft airworthy, flight risk (FRAT), flight locating, and permits or eAPIS for international legs. The PIC then accepts the release in the crew app.</p></details>'
 '<details class="hq"><summary>Held versus blocked</summary><p>Blocked means a check fails and nothing in Compliance can clear it until something changes, such as crew being assigned. Held means the company duty limit (GOM 14 h) is reached: change the crew, or record a company-policy override with a reason. Part 135 limits are never overridden.</p></details>'
 '<details class="hq"><summary>How does the FRAT work?</summary><p>The PIC enters it in the crew app. Medium (12 and over, or any yellow item) needs a mitigation note from the PIC. High (20 and over, or any red item) needs approval from the Director of Safety, Chief Pilot or Director of Operations.</p></details>'
 '<details class="hq"><summary>Who can see who filed a safety report?</summary><p>Nobody by default. The reporter is stored separately and never named in the audit log. Revealing a reporter needs a reason and is recorded in the identity access log, which cannot be edited.</p></details></section>')
h = h.replace(help_old, help_new)
main_old = re.search(r'<main class="main fpage" data-fpage>.*?</main>', h, re.S).group(0)
SVG = lambda d, w=16, sw=1.8: '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % (w, w, sw, d)
main_new = ('<main class="main cpage kpage" data-kpage><header class="fhd rv"><h1 class="h1">Compliance</h1><div class="fact">'
 '<button class="cta-soft" data-kparams aria-label="FRAT parameters">' + SVG('M4 20V10M10 20V4M16 20v-7M22 20H2') + '<span class="lgt">FRAT parameters</span></button>'
 '<button class="cta-soft" data-kpmore aria-label="More compliance actions">' + SVG('M5 12h.01M12 12h.01M19 12h.01', 20, 2.6) + '</button>'
 '<button class="cta" data-kexport aria-label="Audit export">' + SVG('M12 4v12M7 11l5 5 5-5M4 20h16') + '<span class="lgt">Audit export</span></button></div></header>'
 '<div class="crow2 rv" style="animation-delay:.05s"><div class="cviews" data-kviews role="tablist" aria-label="Compliance views"></div>'
 '<label class="ssearch" data-ksw>' + SVG('M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z') + '<input type="search" data-ksearch placeholder="Flight, tail, crew or client" aria-label="Search the release queue"></label></div>'
 '<section class="cws kws rv" data-kws aria-live="polite" style="animation-delay:.08s"></section></main>')
h = h.replace(main_old, main_new)
open(S + 'compliance/index.html', 'w', encoding='utf-8').write(h)
# JS
i_page = fleet_js.index('/* fleet page */'); i_mob = fleet_js.index('/* mobile app layer */')
shell = fleet_js[:i_page]; mobile = fleet_js[i_mob:]
shell = must(shell, "(/\\/fleet\\//.test(location.pathname)?'fleet':'overview')", "(/\\/fleet\\//.test(location.pathname)?'fleet':(/\\/crew\\//.test(location.pathname)?'crew':(/\\/compliance\\//.test(location.pathname)?'compliance':'overview')))")
mobile = must(mobile, "/\\/fleet\\/$/.test(path)?'Fleet':'Overview'", "/\\/fleet\\/$/.test(path)?'Fleet':/\\/crew\\/$/.test(path)?'Crew':/\\/compliance\\/$/.test(path)?'Compliance':'Overview'")
mobile = must(mobile, "{label:'Crew',test:function(){return document.body.classList.contains('cpush');}", "{label:'Compliance',test:function(){return document.body.classList.contains('cpush');}")
mobile = must(mobile, "scope:'.cdet',back:'[data-cback]',title:'.cdh h2',more:'.cdh .acts [data-cmorec]'", "scope:'.cdet',back:'[data-kback]',title:'.cdh h2',more:'.cdh .acts [data-kmorec]'")
fi = fleet_js.index('var D=', i_page); D, _ = json.JSONDecoder().raw_decode(fleet_js[fi+6:])
data = open(T + 'crew-data.js').read() + '\nvar FL=' + json.dumps(D['ac']) + ';\n' + open(T + 'compliance-data.js').read()
page = must(open(T + 'compliance-page.js').read(), '/*@@DATA@@*/', data)
open(S + 'assets/js/compliance.js', 'w', encoding='utf-8').write(shell + page + '\n' + mobile)
# CSS
css = fleet_css.rstrip(); tail='/* orby-type-scale-v1 */'
if css.endswith(tail): css = css[:-len(tail)].rstrip()
open(S + 'assets/css/compliance.css', 'w', encoding='utf-8').write(css + '\n' + open(T + 'crew-page.css').read() + '\n' + open(T + 'compliance-page.css').read() + '\n' + open(T + 'type-phone.css').read() + open(T + 'bell.css').read() + open(T + 'menu-hover.css').read() + open(T + 'backonly.css').read() + '\n' + tail + '\n')
print('built', len(h), len(shell + page + mobile))
