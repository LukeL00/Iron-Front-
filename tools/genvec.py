"""Exact vector geography for the renderer: land rings, lakes, 1939 national borders (world px, Mercator)."""
import json, math
import numpy as np
import genmap as G0
import os
NE=os.environ.get('NATURAL_EARTH','natural-earth-vector/geojson/')  # clone github.com/nvkelso/natural-earth-vector
HS=30;PAD=40;SQ3=math.sqrt(3)
def setup(cols):
    global DEG,K,MTOP,LON0
    LON0=-168.0;DEG=360.0/(1.5*cols);K=math.radians(DEG);MTOP=G0.merc(76.0)
def proj(lon,lat):
    lat=max(-85,min(85,lat))
    return HS*(lon-LON0)/DEG+HS+PAD, HS*(MTOP-G0.merc(lat))/K+HS*SQ3/2+PAD
def dp(pts,tol):
    if len(pts)<3: return pts
    a=np.array(pts);keep=np.zeros(len(a),bool);keep[0]=keep[-1]=True
    stack=[(0,len(a)-1)]
    while stack:
        i,j=stack.pop()
        if j<=i+1: continue
        p,q=a[i],a[j];seg=a[i+1:j]
        d=q-p;L=math.hypot(*d)
        if L==0: dist=np.hypot(*(seg-p).T)
        else: dist=np.abs(d[0]*(seg[:,1]-p[1])-d[1]*(seg[:,0]-p[0]))/L
        k=int(np.argmax(dist))
        if dist[k]>tol: keep[i+1+k]=True;stack+=[(i,i+1+k),(i+1+k,j)]
    return [tuple(x) for x in a[keep]]
def enc(pts):
    out=[];px=py=0
    for x,y in pts:
        ix,iy=int(round(x*2)),int(round(y*2));out+= [ix-px,iy-py];px,py=ix,iy
    return out
def build(grid,cols,rows,overrides,MAP1939,tol=1.1):
    setup(cols)
    res={'coast':[],'land':[],'lakes':[],'borders':[],'hexb':[]}
    npts=0
    for f in json.load(open(NE+'ne_50m_land.geojson'))['features']:
        g=f['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        for poly in polys:
            for ring in poly[:1]:
                if max(p[1] for p in ring)<-58: continue
                pts=dp([proj(*p) for p in ring],tol)
                if len(pts)>=4: res['land'].append(enc(pts));npts+=len(pts)
                # coastline strokes, skipping the artificial cut along the antimeridian
                run=[]
                for p,q in zip(ring,ring[1:]):
                    if abs(p[0])>179.99 and abs(q[0])>179.99:
                        if len(run)>1: res['coast'].append(enc(dp([proj(*x) for x in run],tol)))
                        run=[]
                    else:
                        if not run: run=[p]
                        run.append(q)
                if len(run)>1: res['coast'].append(enc(dp([proj(*x) for x in run],tol)))
    for f in json.load(open(NE+'ne_50m_lakes.geojson'))['features']:
        if (f['properties'].get('scalerank') or 9)>3: continue
        g=f['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        for poly in polys:
            pts=dp([proj(*p) for p in poly[0]],tol)
            if len(pts)>=4: res['lakes'].append(enc(pts));npts+=len(pts)
    # national borders: edges shared by polygons of different 1939 nations
    edges={}
    for f in json.load(open(NE+'ne_50m_admin_0_countries.geojson'))['features']:
        a3=f['properties']['ADM0_A3']
        if a3=='ATA': continue
        g=f['geometry'];polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        for poly in polys:
            ring=poly[0];nat=MAP1939.get(a3)
            cx=sum(p[0] for p in ring)/len(ring);cy=sum(p[1] for p in ring)/len(ring)
            for new,old,op in overrides:
                if nat==old and G0.pip((cx,cy),op): nat=new
            for a,b in zip(ring,ring[1:]):
                ka=(round(a[0],5),round(a[1],5));kb=(round(b[0],5),round(b[1],5))
                if ka==kb: continue
                k=(ka,kb) if ka<kb else (kb,ka)
                edges.setdefault(k,set()).add(nat)
    bedges=[k for k,v in edges.items() if len(v)>=2]
    # chain into polylines
    adj={}
    for a,b in bedges: adj.setdefault(a,[]).append(b);adj.setdefault(b,[]).append(a)
    used=set();lines=[]
    def take(a,b): used.add((a,b) if a<b else (b,a))
    def isused(a,b): return ((a,b) if a<b else (b,a)) in used
    starts=[p for p,n in adj.items() if len(n)!=2]+list(adj.keys())
    for s0 in starts:
        for nb in adj[s0]:
            if isused(s0,nb): continue
            line=[s0,nb];take(s0,nb);cur=nb
            while True:
                nxt=[q for q in adj[cur] if not isused(cur,q)]
                if len(adj[cur])!=2 or not nxt: break
                take(cur,nxt[0]);cur=nxt[0];line.append(cur)
            pts=dp([proj(*p) for p in line],tol*.8)
            res['borders'].append(enc(pts));npts+=len(pts)
    # hex-edge borders where 1939 changes cut through a modern state (Manchukuo, Tibet, eastern Poland, Karafuto)
    DIRS=[[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[0,1]],[[1,1],[1,0],[0,-1],[-1,0],[-1,1],[0,1]]]
    ang=[30,-30,-90,-150,150,90]
    for r in range(rows):
        for c in range(cols):
            h=grid[r][c]
            if not h['land'] or 'a3' not in h: continue
            x=HS*1.5*c+HS+PAD;y=HS*SQ3*(r+.5*(c&1))+HS*SQ3/2+PAD
            for i,(dc,dr) in enumerate(DIRS[c&1]):
                nc=(c+dc)%cols;nr=r+dr
                if not 0<=nr<rows: continue
                o=grid[nr][nc]
                if not o['land'] or o.get('a3')!=h['a3'] or o['k']==h['k']: continue
                if (nc,nr)<(c,r): continue
                a1=math.radians(ang[i]-30);a2=math.radians(ang[i]+30)
                res['hexb'].append(enc([(x+HS*math.cos(a1),y+HS*math.sin(a1)),(x+HS*math.cos(a2),y+HS*math.sin(a2))]))
    res['period']=cols*1.5*HS
    import sys;print('vector points',npts,'rings',len(res['land']),'borders',len(res['borders']),'hexb',len(res['hexb']),file=sys.stderr)
    return res
