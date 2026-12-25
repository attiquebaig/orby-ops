from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re, sys
S = ROOT + '/src/'
T = ROOT + '/tools/'
fleet_html = open(S + 'fleet/index.html', encoding='utf-8').read()
fleet_js = open(S + 'assets/js/fleet.js', encoding='utf-8').read()
fleet_css = open(S + 'assets/css/fleet.css', encoding='utf-8').read()

def must_replace(s, a, b, count=1):
    n = s.count(a)
    if n < 1:
        sys.exit('missing: ' + a[:80])
    return s.replace(a, b) if count == 0 else s.replace(a, b, count)

# ---------- HTML ----------
h = fleet_html
h = must_replace(h, '<title>ORBY Ops · Fleet</title>', '<title>ORBY Ops · Crew</title>')
h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="ORBY Ops crew: roster, duty and legality, qualifications, documents, duty calendar, approvals, travel and notices (sample workspace).">', h, 1)
h = must_replace(h, '../assets/css/fleet.css', '../assets/css/crew.css')
h = must_replace(h, '../assets/js/fleet.js', '../assets/js/crew.js')
# sidebar: Fleet off, Crew on
h = must_replace(h, '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Fleet">', '<a data-dc-tpl="353" href="../fleet/index.html" class="nav " aria-current="false" aria-label="Fleet">')
h = must_replace(h, '<a data-dc-tpl="353" href="../crew/index.html" class="nav " aria-current="false" aria-label="Crew">', '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Crew">')
h = must_replace(h, '<a data-dc-tpl="597" href="../crew/index.html"', '<a data-dc-tpl="597" href="index.html"')
# notifications that point at crew alerts open the Crew page directly
h = h.replace('data-go="overview#crew-', 'data-go="crew#')
# help: this page
help_old = re.search(r'<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Fleet</span>.*?</section>', h, re.S).group(0)
help_new = ('<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Crew</span>'
 '<details class="hq"><summary>What does “Legal under 135.267” check?</summary><p>Flight time in the last 24 hours, the 10-hour rest look-back before planned completion and the quarter, two-quarter and year caps. Company limits from your GOM are checked too, and can be stricter than Part 135, never looser.</p></details>'
 '<details class="hq"><summary>Why can’t a new crew member be assigned?</summary><p>New crew start not eligible for safety-sensitive duty. They can be listed and trained, never assigned, until every item for their role is on file: Part 120 testing, the records reviews and the checks for their seat.</p></details>'
 '<details class="hq"><summary>Time off versus a sick or fatigued report</summary><p>Time off waits for approval and isn’t on the schedule until it is approved. A sick or fatigued report skips approval, takes the person off assignment at once and notifies ops.</p></details>'
 '<details class="hq"><summary>When does a document change the record?</summary><p>Documents crew upload in the crew app wait for your check. Nothing changes on the record until you verify it. Expiry comes from each document type’s rule.</p></details>'
 '<details class="hq"><summary>What is a conflict on the calendar?</summary><p>A day off, time off or sick day on a day with a trip. It stays flagged until the trip is reassigned on the Schedule.</p></details></section>')
h = h.replace(help_old, help_new)
# main
main_old = re.search(r'<main class="main fpage" data-fpage>.*?</main>', h, re.S).group(0)
SVG = lambda d, w=16, sw=1.8: '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % (w, w, sw, d)
main_new = ('<main class="main cpage" data-cpage><header class="fhd rv"><h1 class="h1">Crew</h1><div class="fact">'
 '<button class="cta-soft" data-crules aria-label="Duty limit rules">' + SVG('M4 6h16M4 12h10M4 18h7M17 15l2 2 3-4') + '<span class="lgt">Duty limit rules</span></button>'
 '<button class="cta-soft" data-cmsg aria-label="Message crew">' + SVG('M4 6h16v12H4zM4 7l8 6 8-6') + '<span class="lgt">Message crew</span></button>'
 '<button class="cta-soft" data-cpmore aria-label="More crew actions">' + SVG('M5 12h.01M12 12h.01M19 12h.01', 20, 2.6) + '</button>'
 '<button class="cta" data-cadd aria-label="Add crew member">' + SVG('M12 5v14M5 12h14', 16, 2.2) + '<span class="lgt">Add crew member</span></button></div></header>'
 '<div class="crow2 rv" style="animation-delay:.04s"><div class="cviews" data-cviews role="tablist" aria-label="Crew views"></div>'
 '<span class="cfslot" data-cfslot hidden></span><label class="ssearch" data-csw>' + SVG('M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z') + '<input type="search" data-csearch placeholder="Name, base, type or role" aria-label="Search crew"></label></div>'
 '<section class="cws rv" data-cws aria-live="polite" style="animation-delay:.08s"></section></main>')
h = h.replace(main_old, main_new)
open(S + 'crew/index.html', 'w', encoding='utf-8').write(h)

# ---------- JS ----------
i_page = fleet_js.index('/* fleet page */')
i_mob = fleet_js.index('/* mobile app layer */')
shell = fleet_js[:i_page]
mobile = fleet_js[i_mob:]
shell = must_replace(shell, "(/\\/fleet\\//.test(location.pathname)?'fleet':'overview')", "(/\\/fleet\\//.test(location.pathname)?'fleet':(/\\/crew\\//.test(location.pathname)?'crew':'overview'))")
shell = shell.replace('"go": "overview#crew-', '"go": "crew#')
mobile = must_replace(mobile, "/\\/fleet\\/$/.test(path)?'Fleet':'Overview'", "/\\/fleet\\/$/.test(path)?'Fleet':/\\/crew\\/$/.test(path)?'Crew':'Overview'")
page = open(T + 'crew-page.js', encoding='utf-8').read()
data = open(T + 'crew-data.js', encoding='utf-8').read()
page = must_replace(page, '/*@@DATA@@*/', data)
open(S + 'assets/js/crew.js', 'w', encoding='utf-8').write(shell + page + '\n' + mobile)

# ---------- CSS ----------
css = fleet_css.rstrip()
if css.endswith('/* orby-type-scale-v1 */'):
    css = css[:-len('/* orby-type-scale-v1 */')].rstrip()
open(S + 'assets/css/crew.css', 'w', encoding='utf-8').write(css + '\n' + open(T + 'crew-page.css', encoding='utf-8').read() + '\n' + open(T + 'type-phone.css', encoding='utf-8').read() + open(T + 'bell.css', encoding='utf-8').read() + open(T + 'menu-hover.css', encoding='utf-8').read() + open(T + 'backonly.css', encoding='utf-8').read() + '\n/* orby-type-scale-v1 */\n')
print('built', len(h), len(shell + page + mobile), len(css))
