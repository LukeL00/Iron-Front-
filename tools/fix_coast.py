"""Make movement tiles agree with the drawn coastline (already applied to src/map.json).
Needs landfrac.json from measure_coast.py: for each hex, how many of 13 sample points fall on drawn land.
Rule: >=7 land samples -> land (terrain/country copied from land neighbours), <=6 -> sea. City hexes always stay land.
Run after regenerating map.json with genmap3.py + genvec.py."""
import json,collections
m=json.load(open('map.json'));fr=json.load(open('landfrac.json'))
terr=[list(x) for x in m['terr']];ctry=[list(x) for x in m['ctry']]
R=len(terr);C=len(terr[0]);cities={(c[2],c[1]) for c in m['cities']}
DIRS=[[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[0,1]],[[1,1],[1,0],[0,-1],[-1,0],[-1,1],[0,1]]]
def nb(c,r):
  for dc,dr in DIRS[c&1]:
    nr=r+dr
    if 0<=nr<R: yield (c+dc)%C,nr
for it in range(3):
  nt=[row[:] for row in terr];nc=[row[:] for row in ctry]
  for r in range(R):
    for c in range(C):
      f=fr[r][c];t=terr[r][c]
      if t=='~' and f>=7:
        lt=collections.Counter(terr[y][x] for x,y in nb(c,r) if terr[y][x]!='~')
        cc=collections.Counter(ctry[y][x] for x,y in nb(c,r) if terr[y][x]!='~' and ctry[y][x]!=' ')
        if cc: nt[r][c]=lt.most_common(1)[0][0];nc[r][c]=cc.most_common(1)[0][0]
      elif t!='~' and f<=6 and (r,c) not in cities: nt[r][c]='~';nc[r][c]=' '
  terr,ctry=nt,nc
m['terr']=[''.join(x) for x in terr];m['ctry']=[''.join(x) for x in ctry]
json.dump(m,open('map.json','w'),separators=(',',':'))
