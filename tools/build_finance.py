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
SVG = lambda d, w=16, sw=1.8: '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="%s" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="%s"/></svg>' % (w, w, sw, d)
NAV = {'finance': 'Finance', 'wallet': 'Wallet, 4 new', 'incidentals': 'Incidentals, 1 new', 'clients': 'Clients', 'pricing': 'Pricing', 'empty-legs': 'Empty legs, 3 new', 'billing': 'ORBY billing'}
PAGES = ['crew', 'compliance', 'logbooks', 'maintenance', 'damage', 'finance', 'wallet', 'incidentals', 'clients', 'pricing', 'empty-legs', 'billing', 'settings', 'profile', 'team']
TITLES = {'crew': 'Crew', 'compliance': 'Compliance', 'logbooks': 'Logbooks', 'maintenance': 'Maintenance', 'damage': 'Damage & repairs', 'finance': 'Finance', 'wallet': 'Wallet', 'incidentals': 'Incidentals', 'clients': 'Clients', 'pricing': 'Pricing', 'empty-legs': 'Empty legs', 'billing': 'ORBY billing', 'settings': 'Settings', 'profile': 'Profile', 'team': 'Team and roles'}

def shell_and_mobile(page):
    i_page = fleet_js.index('/* fleet page */'); i_mob = fleet_js.index('/* mobile app layer */')
    shell = fleet_js[:i_page]; mobile = fleet_js[i_mob:]
    chain = "'overview'"
    for p in reversed(PAGES):
        chain = "(/\\/%s\\//.test(location.pathname)?'%s':%s)" % (p, p, chain)
    shell = must(shell, "(/\\/fleet\\//.test(location.pathname)?'fleet':'overview')", "(/\\/fleet\\//.test(location.pathname)?'fleet':" + chain + ")")
    tchain = "'Overview'"
    for p in reversed(PAGES):
        tchain = "/\\/%s\\/$/.test(path)?'%s':%s" % (p, TITLES[p], tchain)
    mobile = must(mobile, "/\\/fleet\\/$/.test(path)?'Fleet':'Overview'", "/\\/fleet\\/$/.test(path)?'Fleet':" + tchain)
    fi = fleet_js.index('var D=', i_page); D, _ = json.JSONDecoder().raw_decode(fleet_js[fi+6:])
    return shell, mobile, D

def html_for(page, title, desc, help_items, main_new):
    h = fleet_html
    h = must(h, '<title>ORBY Ops · Fleet</title>', '<title>ORBY Ops · %s</title>' % title)
    h = re.sub(r'<meta name="description" content="[^"]*">', '<meta name="description" content="%s">' % desc, h, count=1)
    h = must(h, '../assets/css/fleet.css', '../assets/css/%s.css' % page)
    h = must(h, '../assets/js/fleet.js', '../assets/js/%s.js' % page)
    h = must(h, '<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="Fleet">', '<a data-dc-tpl="353" href="../fleet/index.html" class="nav " aria-current="false" aria-label="Fleet">')
    for p, lab in NAV.items():
        rx = r'<a data-dc-tpl="353" href="[^"]*" class="nav " aria-current="false" aria-label="%s">' % re.escape(lab)
        if not re.search(rx, h): sys.exit('nav missing ' + lab)
        new = ('<a data-dc-tpl="353" href="index.html" class="nav on" aria-current="page" aria-label="%s">' % lab) if p == page else ('<a data-dc-tpl="353" href="../%s/index.html" class="nav " aria-current="false" aria-label="%s">' % (p, lab))
        h = re.sub(rx, lambda m: new, h, count=1)
    h = h.replace('data-go="overview#crew-', 'data-go="crew#')
    help_old = re.search(r'<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · Fleet</span>.*?</section>', h, re.S).group(0)
    help_new = '<section data-hsec="1" style="display: flex; flex-direction: column; gap: 8px;"><span class="hk">On this page · %s</span>' % title + ''.join('<details class="hq"><summary>%s</summary><p>%s</p></details>' % x for x in help_items) + '</section>'
    h = h.replace(help_old, help_new)
    main_old = re.search(r'<main class="main fpage" data-fpage>.*?</main>', h, re.S).group(0)
    h = h.replace(main_old, main_new)
    return h

def build(page, title, desc, help_items, main_new, page_js, page_css):
    h = html_for(page, title, desc, help_items, main_new)
    import os
    os.makedirs(S + page, exist_ok=True)
    open(S + page + '/index.html', 'w', encoding='utf-8').write(h)
    shell, mobile, D = shell_and_mobile(page)
    data = open(T + 'crew-data.js').read() + '\nvar FL=' + json.dumps(D['ac']) + ';\n' + open(T + 'finance-data.js').read() + '\n' + open(T + 'finance-core.js').read() + '\n' + open(T + 'business-data.js').read()
    js = must(open(T + page_js).read(), '/*@@DATA@@*/', data)
    open(S + 'assets/js/%s.js' % page, 'w', encoding='utf-8').write(shell + js + '\n' + mobile)
    css = fleet_css.rstrip(); tail = '/* orby-type-scale-v1 */'
    if css.endswith(tail): css = css[:-len(tail)].rstrip()
    open(S + 'assets/css/%s.css' % page, 'w', encoding='utf-8').write(css + '\n' + open(T + 'crew-page.css').read() + '\n' + open(T + 'compliance-page.css').read() + '\n' + open(T + 'logbooks-page.css').read() + '\n' + open(T + 'maint-page.css').read() + '\n' + open(T + 'finance-page.css').read() + '\n' + ''.join(open(T + p).read() for p in page_css) + open(T + 'type-phone.css').read() + open(T + 'bell.css').read() + open(T + 'menu-hover.css').read() + open(T + 'backonly.css').read() + '\n' + tail + '\n')
    print('built', page, len(h))

def wallet():
    main_new = ('<main class="main cpage kpage fzpage wpage" data-wpage><header class="fhd rv"><h1 class="h1">Wallet</h1><div class="fact">'
     '<button class="cta-soft fzdesk" data-wfin aria-label="Payout lines in Finance">' + SVG('M4 20V10M10 20V4M16 20v-7M22 20H2') + '<span class="lgt">Finance</span></button>'
     '<button class="cta" data-wclaimall aria-label="Claim all ready">' + SVG('M4 7h15a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM4 7V6a2 2 0 0 1 2-2h11M16 13.5h.01') + '<span class="lgt">Claim all ready</span></button></div></header>'
     '<div class="rv" data-wsum></div>'
     '<section class="fzpanel rv"><div class="crow2"><div class="cviews" data-wviews role="tablist" aria-label="Wallet views"></div></div>'
     '<div class="fzws" data-wws aria-live="polite"></div></section></main>')
    help_items = [
     ('When can I claim a flight?', 'Once it has landed and the client’s payment has cleared. A retained cancellation penalty becomes claimable once the flight would have departed.'),
     ('What is taken off each line?', 'Only the ORBY operator fee, at the rate in force for that booking. There is no holdback and no instant-payout fee.'),
     ('When is a claim paid?', 'In the next payout run, twice weekly on Monday and Thursday, to your verified bank account. Change the schedule or minimum in Finance › Payment settings.')]
    build('wallet', 'Wallet', 'ORBY Ops wallet: completed flights, claimable payouts and claim history (sample workspace).', help_items, main_new, 'wallet-page.js', [])

def incidentals():
    srch = SVG('M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z')
    main_new = ('<main class="main cpage kpage fzpage ipage" data-ipage><header class="fhd rv"><h1 class="h1">Incidentals</h1><div class="fact">'
     '<button class="cta-soft fzdesk" data-ifin aria-label="Invoices in Finance">' + SVG('M14 3H6v18h12V7zM14 3v4h4M9 13h6M9 17h6') + '<span class="lgt">Invoices</span></button>'
     '<button class="cta-soft" data-iset aria-label="Incidental settings">' + SVG('M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4') + '<span class="lgt">Incidental settings</span></button></div></header>'
     '<div class="rv" data-isum></div>'
     '<section class="fzpanel rv"><div class="crow2"><div class="cviews" data-iviews role="tablist" aria-label="Incidental views"></div>'
     '<label class="ssearch" data-isw>' + srch + '<input type="search" data-isearch placeholder="Booking, route or client" aria-label="Search trips"></label></div>'
     '<div class="fzws" data-iws aria-live="polite"></div></section></main>')
    help_items = [
     ('What counts as an incidental?', 'A cost only known after the flight: de-icing, extra catering ordered on board, changes to handling, hangar or ground transport, and crew waiting time. Damage is handled in Damage & repairs.'),
     ('When is a stored card charged?', 'Only after the client’s question window, and only up to the per-trip cap. Above the cap, or with no saved card, the client approves and pays from the link.'),
     ('What happens when a client questions a charge?', 'It moves to Questioned. Keep it with an explanation, or waive it with a credit note. Either way the invoice gets a new version.')]
    build('incidentals', 'Incidentals', 'ORBY Ops incidentals: charges after a flight, client questions, settings and the client notice (sample workspace).', help_items, main_new, 'incidentals-page.js', [])

def clients():
    main_new = ('<main class="main cpage kpage fzpage bpage" data-cpage2><header class="fhd rv"><h1 class="h1">Clients</h1><div class="fact">'
     '<button class="cta-soft" data-cimp aria-label="Import contacts">' + SVG('M12 16V4M7 9l5-5 5 5M4 20h16') + '<span class="lgt">Import contacts</span></button>'
     '<button class="cta" data-cadd aria-label="Add contact">' + SVG('M12 5v14M5 12h14', 16, 2.2) + '<span class="lgt">Add contact</span></button></div></header>'
     '<div class="bws" data-cws></div></main>')
    help_items = [
     ('How does a client move through the pipeline?', 'A new request or contact starts in Lead. Sending a quote moves them to Quoted, a booking to Booked, and once nothing is open they sit in Flown with their history.'),
     ('Who needs an organization?', 'Corporate and broker accounts. The organization holds approval rules, KYC and credits; any of its travelers can use them.'),
     ('Where are traveler identities used?', 'On every manifest. Details are captured once on the profile and reused, so passengers aren’t asked again.')]
    build('clients', 'Clients', 'ORBY Ops clients: pipeline, contacts, travelers, organizations, approval rules and credits (sample workspace).', help_items, main_new, 'clients-page.js', ['business-page.css'])

def pricing():
    main_new = ('<main class="main cpage kpage fzpage bpage" data-ppage><header class="fhd rv"><h1 class="h1">Pricing</h1><div class="fact">'
     '<span class="bdirty fzdesk" data-pdirty hidden>Unsaved changes</span>'
     '<button class="cta-soft" data-pnew aria-label="New pricing profile">' + SVG('M12 5v14M5 12h14', 16, 2.2) + '<span class="lgt">New pricing profile</span></button>'
     '<button class="cta" data-psave aria-label="Save changes" disabled>' + SVG('M5 12.5l4.5 4.5L19 7.5', 16, 2.2) + '<span class="lgt">Save changes</span></button></div></header>'
     '<div class="bws" data-pws></div></main>')
    help_items = [
     ('Which rate prices a trip?', 'The most specific active profile for the aircraft and who you sell to: departing within beats a date range, a shorter range beats a longer one, and any condition beats the base rate. With no profile, the pricing rule prices it.'),
     ('Do changes affect quotes already sent?', 'No. New quotes and bookings use the change; quotes already sent and bookings keep their price.'),
     ('What does a new cancellation policy version change?', 'Only new bookings. Each client accepts a specific version at booking and keeps it.')]
    build('pricing', 'Pricing', 'ORBY Ops pricing: pricing profiles, default rates, seasonal multipliers, event fees, the cancellation policy and ORBY fees (sample workspace).', help_items, main_new, 'pricing-page.js', ['business-page.css'])

def emptylegs():
    main_new = ('<main class="main cpage kpage fzpage bpage epage" data-epage><header class="fhd rv"><h1 class="h1">Empty legs</h1><div class="fact">'
     '<button class="cta-soft" data-edefs aria-label="Empty-leg defaults">' + SVG('M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4') + '<span class="lgt">Defaults</span></button>'
     '<button class="cta" data-eadd aria-label="Add empty leg">' + SVG('M12 5v14M5 12h14', 16, 2.2) + '<span class="lgt">Add empty leg</span></button></div></header>'
     '<div class="bws" data-ews></div></main>')
    help_items = [
     ('When does ORBY ask about an aircraft?', 'When it lands away from its home base and nothing is scheduled from there within the idle time in Defaults. Set each aircraft’s home base at the bottom of the Home bases tab.'),
     ('What happens if a return doesn’t sell?', 'It is withdrawn automatically before the latest departure and flies back as a Part 91 ferry, with nobody on board.'),
     ('How do automatic drops work?', 'On discount pricing, the price drops 48 h and again 24 h before the window, up to the most you allow and never below your floor. A client who asked before a drop pays the lower price.')]
    build('empty-legs', 'Empty legs', 'ORBY Ops empty legs: returns to plan, listings, automatic price drops, bookings and home bases (sample workspace).', help_items, main_new, 'el-page.js', ['business-page.css', 'el-page.css'])

def billing():
    main_new = ('<main class="main cpage kpage fzpage bpage gpage" data-gpage><header class="fhd rv"><h1 class="h1">ORBY billing</h1><div class="fact">'
     '<button class="cta-soft" data-gpay aria-label="Payment method">' + SVG('M3 6h18v12H3zM3 10h18M7 15h3') + '<span class="lgt">Payment method</span></button>'
     '<button class="cta" data-gagree aria-label="Agreement">' + SVG('M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6') + '<span class="lgt">Agreement</span></button></div></header>'
     '<div class="bws" data-gws></div></main>')
    help_items = [
     ('What does ORBY charge?', 'A monthly fee per aircraft by size category, billed in advance on the 1st, and the operator fee on each leg flown, billed the month after. One statement a month.'),
     ('How is a statement paid?', 'ORBY nets it from your payouts first; anything left is charged to the card on file on the due date, 15 days after the statement is issued.'),
     ('What happens when an aircraft joins or leaves?', 'It is prorated by the day. A new aircraft is billed from the day it joins; one taken off the fleet is credited on the next statement.')]
    build('billing', 'ORBY billing', 'ORBY Ops billing: aircraft subscription, operator fees, monthly statements and your agreement with ORBY (sample workspace).', help_items, main_new, 'billing-page.js', ['business-page.css', 'billing-page.css'])

def acct_js(page):
    core = open(T + 'acct-page.js').read()
    for k, f in (('TEAM', 'acct-team.js'), ('PROFILE', 'acct-profile.js'), ('SETTINGS', 'acct-settings.js')):
        core = must(core, '/*@@%s@@*/' % k, open(T + f).read())
    core = must(core, '/*@@MTABS@@*/', open(T + 'business-mtabs.js').read())
    open(T + 'acct-page.built.js', 'w').write(core)
    return 'acct-page.built.js'

def team():
    main_new = ('<main class="main cpage kpage fzpage bpage tpage" data-tpage><header class="fhd rv"><h1 class="h1">Team and roles</h1><div class="fact">'
     '<button class="cta-soft" data-tset aria-label="Settings">' + SVG('M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z') + '<span class="lgt">Settings</span></button>'
     '<button class="cta" data-tinvite aria-label="Invite teammate">' + SVG('M12 5v14M5 12h14', 16, 2.2) + '<span class="lgt">Invite teammate</span></button></div></header>'
     '<div class="bws" data-tws></div></main>')
    help_items = [
     ('How does someone join the team?', 'Invite them with their work email and a temporary password you share directly. They sign in, change the password with Forgot password, and turn on two-step verification in Profile › Security.'),
     ('Who can sign return to service or defer a squawk?', 'Only a certificated role: an A&P mechanic, the Director of Maintenance or a repair station, signing in their own session. Their certificate has to be on file first.'),
     ('What happens when I turn off someone’s sign-in?', 'They are signed out of ORBY Ops and the crew app at once. Their trips, signatures, logbook and duty records stay, and so does the audit log.')]
    build('team', 'Team and roles', 'ORBY Ops team and roles: teammates, what each role can do and who can open protected records (sample workspace).', help_items, main_new, acct_js('team'), ['business-page.css', 'billing-page.css', 'acct-page.css'])

def profile():
    main_new = ('<main class="main cpage kpage fzpage bpage mpage" data-mpage><header class="fhd rv"><h1 class="h1">Profile</h1><div class="fact"></div></header>'
     '<div class="bws" data-mws></div></main>')
    help_items = [
     ('Who can change my role?', 'Another Director of Operations or the account owner, in Team and roles. Your permissions on this page follow your role.'),
     ('Why can’t I turn off critical alerts?', 'Release blocked, AOG and expiring checks reach everyone whose role receives them, on every channel, until the problem is cleared. Quiet hours don’t hold them back.'),
     ('How do I change my password?', 'Sign out and use “Forgot password?” on the sign-in page; a code is emailed to you.')]
    build('profile', 'Profile', 'ORBY Ops profile: your details, notifications, two-step verification and preferences (sample workspace).', help_items, main_new, acct_js('profile'), ['business-page.css', 'billing-page.css', 'acct-page.css'])

def settings():
    main_new = ('<main class="main cpage kpage fzpage bpage spage" data-spage><header class="fhd rv"><h1 class="h1">Settings</h1><div class="fact"></div></header>'
     '<p class="axsub axsh">Your team, approvals, integrations, AI behavior and the record of every change.</p><div class="bws" data-sws></div></main>')
    help_items = [
     ('When do settings changes apply?', 'From the next trip, release or message. Trips already released keep the settings they were released with.'),
     ('Why can’t I edit the legal name or certificate?', 'They come from your Part 135 certificate and change only through ORBY verification, so every quote and invoice names the operator in control correctly.'),
     ('Who sees the audit log?', 'Anyone with Settings access. Every change is kept with who made it and when, and it is never deleted.')]
    build('settings', 'Settings', 'ORBY Ops settings: company, verification, operations, milestone alerts, crew app, airports, integrations, AI, API, records and the audit log (sample workspace).', help_items, main_new, acct_js('settings'), ['business-page.css', 'billing-page.css', 'acct-page.css'])

if __name__ == '__main__':
    srch = SVG('M20 20l-4-4M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z')
    main_new = ('<main class="main cpage kpage fzpage" data-npage><header class="fhd rv"><h1 class="h1">Finance</h1><div class="fact">'
     '<button class="cta-soft fzdesk" data-nset aria-label="Payment settings">' + SVG('M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M16 4v4M10 10v4M18 16v4') + '<span class="lgt">Payment settings</span></button>'
     '<button class="cta-soft dmore" data-nmore aria-label="More finance actions">' + SVG('M5 12h.01M12 12h.01M19 12h.01', 20, 2.6) + '</button>'
     '<button class="cta" data-nexp aria-label="Export statements">' + SVG('M12 4v12M7 11l5 5 5-5M4 20h16') + '<span class="lgt">Export statements</span></button></div></header>'
     '<div class="fzsum rv" data-nsum></div>'
     '<section class="fzpanel rv"><div class="crow2"><div class="cviews" data-nviews role="tablist" aria-label="Finance views"></div>'
     '<label class="ssearch" data-nsw>' + srch + '<input type="search" data-nsearch placeholder="Booking, client or route" aria-label="Search finance records"></label></div>'
     '<div class="fzws" data-nws aria-live="polite"></div></section></main>')
    help_items = [
     ('What does revenue include?', 'The charter price before tax for flights flown in the last 30 days. Federal excise tax, segment fees and the ORBY operator fee aren’t included; the tabs below break them out.'),
     ('When can I claim a payout?', 'Once a flight has landed and the client’s payment has cleared. Claim it in Wallet; each line is the charter price less the ORBY operator fee, with no holdback.'),
     ('How is a cancellation worked out?', 'From the cancellation policy version the client accepted. The penalty is yours in full and carries no FET; the rest of the charter, all FET and segment fees go back to the client.'),
     ('What goes on Form 720?', 'Federal excise tax and domestic segment fees collected each quarter, deposited semimonthly. Refunds write reversing rows; nothing is edited or deleted.')]
    build('finance', 'Finance', 'ORBY Ops finance: client payments, payouts, invoices, owner statements, cancellations, Form 720 tax ledger and crew expenses (sample workspace).', help_items, main_new, 'finance-page.js', [])
    import sys as _s
    if 'wallet' in _s.argv or 'all' in _s.argv: wallet()
    if 'incidentals' in _s.argv or 'all' in _s.argv: incidentals()
    if 'clients' in _s.argv or 'all' in _s.argv: clients()
    if 'pricing' in _s.argv or 'all' in _s.argv: pricing()
    if 'emptylegs' in _s.argv or 'all' in _s.argv: emptylegs()
    if 'billing' in _s.argv or 'all' in _s.argv: billing()
    if 'team' in _s.argv or 'acct' in _s.argv or 'all' in _s.argv: team()
    if 'profile' in _s.argv or 'acct' in _s.argv or 'all' in _s.argv: profile()
    if 'settings' in _s.argv or 'acct' in _s.argv or 'all' in _s.argv: settings()
