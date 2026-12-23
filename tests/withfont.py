# helper: route Google Fonts CSS to local Manrope
F='/tmp/fnt/package/files/manrope-latin-%d-normal.woff2'
CSS=''.join("@font-face{font-family:'Manrope';font-style:normal;font-weight:%d;font-display:swap;src:url(https://fonts.gstatic.com/m%d.woff2) format('woff2')}"%(w,w) for w in (400,500,600,700))
def setup(ctx):
  ctx.route('https://fonts.googleapis.com/**',lambda r:r.fulfill(body=CSS,content_type='text/css'))
  def g(r):
    import re
    w=int(re.search(r'm(\d+)\.woff2',r.request.url).group(1));r.fulfill(path=F%w,content_type='font/woff2')
  ctx.route('https://fonts.gstatic.com/**',g)
  ctx.route('https://accounts.google.com/**',lambda r:r.abort())
