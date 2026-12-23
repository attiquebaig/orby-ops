import sys
tail='/* orby-type-scale-v1 */'
def put(path,snip):
  t=open(path).read();add=open(snip).read().rstrip()+'\n';mark=[l for l in add.split('\n') if l.strip()][0].strip()
  if mark in t:
    i=t.index(mark);k=t.find('\n/* ',i+len(mark))
    if k<0:k=t.rindex(tail)-1
    t=t[:i]+t[k+1:]
  k=t.rindex(tail);open(path,'w').write(t[:k].rstrip()+'\n'+add+t[k:])
if __name__=='__main__':
  snip=sys.argv[1]
  for p in sys.argv[2:]:put(p,snip)
