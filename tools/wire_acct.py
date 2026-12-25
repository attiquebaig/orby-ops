from pathlib import Path
ROOT = str(Path(__file__).resolve().parent.parent)
import re
S = ROOT + '/src/'
PROFILE_ICON = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 20v-1.5A3.5 3.5 0 0 0 15.5 15h-7A3.5 3.5 0 0 0 5 18.5V20M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"></path></svg>'
for f in ['overview', 'requests', 'messages', 'schedule', 'fleet']:
    p = S + f + '/index.html'; s = open(p).read(); o = s
    if 'data-acct="profile"' not in s:
        m = re.search(r'(<div[^>]*class="pgrp"[^>]*>\s*)(<a[^>]*class="mi" role="menuitem">)', s)
        assert m, f
        s = s[:m.end(1)] + '<a href="#" class="mi" role="menuitem" data-acct="profile">' + PROFILE_ICON + 'Profile</a>\n          ' + s[m.end(1):]
    if s != o: open(p, 'w').write(s)
    print('html', f, s.count('data-acct="profile"'))
for p in [S + 'assets/js/' + x + '.js' for x in ['app', 'requests', 'messages', 'schedule', 'fleet']] + [ROOT + '/tools/navback.js']:
    s = open(p).read(); o = s
    a = "if(name==='ORBY billing'){goTo('billing#');return;}"
    if a in s and "goTo('settings#')" not in s:
        s = s.replace(a, a + "if(name==='Settings'){goTo('settings#');return;}if(name==='Team and roles'){goTo('team#');return;}if(name==='Profile'){goTo('profile#');return;}")
    s = s.replace("[/^settings$|^team and roles$/i,'Settings']", "[/^settings$/i,'Settings'],[/^team and roles$/i,'Team and roles'],[/^profile$/i,'Profile']")
    if "settings:'Settings'" not in s:
        s = s.replace("billing:'ORBY billing'}", "billing:'ORBY billing',settings:'Settings',profile:'Profile',team:'Team and roles'}")
    s = s.replace("|pricing|empty-legs|billing)\\/", "|pricing|empty-legs|billing|settings|profile|team)\\/")
    if s != o: open(p, 'w').write(s)
    print('js', p.split('/')[-1], s.count("goTo('settings#')"), s.count("'Team and roles'],[/^profile"), s.count("team:'Team and roles'"), s.count("|settings|profile|team)"))
