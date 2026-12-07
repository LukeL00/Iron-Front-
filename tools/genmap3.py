"""Iron Front world map v2: rasterise Natural Earth 1:50m countries (public domain) onto ~8300 hexes,
mapping modern states onto 1939 nations."""
import json, math, sys
import numpy as np
from matplotlib.path import Path
import genmap as G0

COLS, ROWS = 272, 123
LON0 = -168.0
DEG_PER_UNIT = 360.0 / (1.5*COLS)
K = math.radians(DEG_PER_UNIT)
merc, imerc = G0.merc, G0.imerc
MTOP = merc(76.0)
SQ3 = math.sqrt(3)
def hex_xy(c, r): return 1.5*c, SQ3*(r + 0.5*(c & 1))
def xy_ll(x, y): return LON0 + x*DEG_PER_UNIT, imerc(MTOP - y*K)
def ll_xy(lon, lat): return (lon-LON0)/DEG_PER_UNIT, (MTOP-merc(lat))/K

import os
NE = os.environ.get('NATURAL_EARTH','natural-earth-vector/geojson/')  # clone github.com/nvkelso/natural-earth-vector
MAP1939 = {
 'GBR':'GBR','IMN':'GBR','GGY':'GBR','JEY':'GBR','IRL':'IRL','FRA':'FRA','MCO':'FRA','AND':'FRA',
 'DEU':'GER','AUT':'GER','CZE':'GER','LIE':'GER','SVK':'GER',
 'POL':'POL','NLD':'LOW','BEL':'LOW','LUX':'LOW','CHE':'CHE','DNK':'DEN','FRO':'DEN','NOR':'NOR','SWE':'SWE','FIN':'FIN','ALD':'FIN',
 'EST':'BAL','LVA':'BAL','LTU':'BAL','ESP':'ESP','PRT':'POR','ITA':'ITA','SMR':'ITA','VAT':'ITA','ALB':'ITA','MLT':'GBR',
 'SVN':'YUG','HRV':'YUG','BIH':'YUG','SRB':'YUG','MNE':'YUG','MKD':'YUG','KOS':'YUG',
 'HUN':'HUN','ROU':'ROM','MDA':'ROM','BGR':'BUL','GRC':'GRE','TUR':'TUR','CYP':'MEA','CYN':'MEA','ISL':'ICE','GRL':'GRL',
 'RUS':'SOV','UKR':'SOV','BLR':'SOV','GEO':'SOV','ARM':'SOV','AZE':'SOV','KAZ':'SOV','UZB':'SOV','TKM':'SOV','KGZ':'SOV','TJK':'SOV',
 'MNG':'MON','CHN':'CHN','HKG':'GBR','MAC':'POR','TWN':'JPN','JPN':'JPN','KOR':'KOR','PRK':'KOR',
 'IRQ':'MEA','SYR':'MEA','LBN':'MEA','ISR':'MEA','PSX':'MEA','JOR':'MEA','KWT':'MEA',
 'SAU':'SAU','YEM':'SAU','OMN':'SAU','ARE':'SAU','QAT':'SAU','BHR':'SAU','IRN':'IRN','AFG':'AFG',
 'IND':'IND','PAK':'IND','KAS':'IND','BGD':'IND','MMR':'IND','LKA':'IND','NPL':'IND','BTN':'IND',
 'THA':'SIA','VNM':'ICH','LAO':'ICH','KHM':'ICH','MYS':'MAL','SGP':'MAL','BRN':'MAL','IDN':'DEI','TLS':'DEI','PHL':'PHI','PNG':'AUS',
 'AUS':'AUS','NZL':'NZL',
 'MAR':'FNA','DZA':'FNA','TUN':'FNA','SAH':'ESP','LBY':'LBY','EGY':'EGY','SDN':'EGY','SDS':'EGY',
 'ETH':'IEA','ERI':'IEA','SOM':'IEA','SOL':'IEA','DJI':'FWA',
 'KEN':'BEA','UGA':'BEA','TZA':'BEA','NGA':'NGA','GHA':'NGA','SLE':'NGA','GMB':'NGA','LBR':'LBR',
 'SEN':'FWA','MRT':'FWA','MLI':'FWA','GIN':'FWA','CIV':'FWA','BFA':'FWA','NER':'FWA','BEN':'FWA','TGO':'FWA',
 'TCD':'FEA','CAF':'FEA','COG':'FEA','GAB':'FEA','CMR':'FEA','GNQ':'ESP','GNB':'POR',
 'COD':'CON','RWA':'CON','BDI':'CON','AGO':'ANG','MOZ':'MOZ','ZMB':'RHO','ZWE':'RHO','MWI':'RHO',
 'ZAF':'SAF','NAM':'SAF','BWA':'SAF','LSO':'SAF','SWZ':'SAF','MDG':'MAD',
 'USA':'USA','PRI':'USA','CAN':'CAN','MEX':'MEX','GTM':'CAM','BLZ':'CAM','HND':'CAM','SLV':'CAM','NIC':'CAM','CRI':'CAM','PAN':'CAM',
 'CUB':'CAR','HTI':'CAR','DOM':'CAR','JAM':'CAR','BHS':'CAR','TTO':'CAR',
 'BRA':'BRA','ARG':'ARG','URY':'ARG','FLK':'GBR','CHL':'CHL',
 'COL':'AND','VEN':'AND','ECU':'AND','PER':'AND','BOL':'AND','PRY':'AND','GUY':'AND','SUR':'AND',
 'NCL':'FRA','FJI':'GBR','SLB':'GBR','VUT':'FRA',
}
COUNTRY = dict(G0.COUNTRY)
COUNTRY.update({'IRL':('Ireland','N'),'CHE':('Switzerland','N'),'FEA':('French Equatorial Africa','A'),'LBR':('Liberia','N')})
COUNTRY['NGA']=('British West Africa','A')
# 1939 adjustments (lon/lat polygons that override the modern state)
OVERRIDE = [
 ('GER', 'SOV', [(19,54),(23,54),(23,55.5),(19,55.5)]),          # East Prussia (Kaliningrad)
 ('MAN', 'CHN', [p for p in dict(G0.CPOLY)['MAN']]),             # Manchukuo
 ('TIB', 'CHN', [p for p in dict(G0.CPOLY)['TIB']]),             # Tibet
 ('POL', 'SOV', [(23.5,54),(26.5,55.5),(28,53),(29,51),(28,49),(24,48),(22.6,49.2),(23.8,51)]),  # eastern Poland 1939
  ('JPN', 'SOV', [(141.5,46),(144.5,46),(144.5,50),(141.5,50)]),  # Karafuto (south Sakhalin)
   ]

def load(path):
    out=[]
    for f in json.load(open(path))['features']:
        g=f['geometry'];p=f['properties']
        polys=g['coordinates'] if g['type']=='MultiPolygon' else [g['coordinates']]
        for poly in polys:
            ext=np.array(poly[0]);holes=[np.array(h) for h in poly[1:]]
            out.append((p,ext,holes))
    return out

def main():
    countries=load(NE+'ne_50m_admin_0_countries.geojson')
    lakes=load(NE+'ne_50m_lakes.geojson')
    # sample points: centre + 6 at 0.55 radius (unit coords; hex radius = 1)
    offs=[(0,0)]+[(0.55*math.cos(math.pi/3*i+math.pi/6),0.55*math.sin(math.pi/3*i+math.pi/6)) for i in range(6)]
    pts=[];idx=[]
    for r in range(ROWS):
        for c in range(COLS):
            x,y=hex_xy(c,r)
            for ox,oy in offs:
                lon,lat=xy_ll(x+ox,y+oy)
                if lon>180: lon-=360
                pts.append((lon,lat));idx.append((c,r))
    pts=np.array(pts);n=len(pts)
    owner=np.array([None]*n,dtype=object)
    for p,ext,holes in countries:
        a3=p['ADM0_A3']
        if a3 in ('ATA','ATF','HMD','SGS'): continue
        mn=ext.min(0);mx=ext.max(0)
        m=(pts[:,0]>=mn[0])&(pts[:,0]<=mx[0])&(pts[:,1]>=mn[1])&(pts[:,1]<=mx[1])
        if not m.any(): continue
        sub=np.where(m)[0]
        inside=Path(ext).contains_points(pts[sub])
        for h in holes:
            inside&=~Path(h).contains_points(pts[sub])
        owner[sub[inside]]=a3
    for p,ext,holes in lakes:
        mn=ext.min(0);mx=ext.max(0)
        m=(pts[:,0]>=mn[0])&(pts[:,0]<=mx[0])&(pts[:,1]>=mn[1])&(pts[:,1]<=mx[1])
        if not m.any(): continue
        sub=np.where(m)[0];inside=Path(ext).contains_points(pts[sub]);owner[sub[inside]]=None
    grid=[[None]*COLS for _ in range(ROWS)]
    unmapped=set()
    for i in range(0,n,7):
        c,r=idx[i];samples=list(owner[i:i+7])
        land=[s for s in samples if s]
        x,y=hex_xy(c,r);lon,lat=xy_ll(x,y)
        h={'lon':lon,'lat':lat}
        if len(land)>=3:
            # majority country among land samples (centre breaks ties)
            cnt={}
            for s in land: cnt[s]=cnt.get(s,0)+1
            best=max(cnt,key=lambda k:(cnt[k],k==samples[0]))
            k=MAP1939.get(best)
            if not k: unmapped.add(best);k=None
            h['a3']=best;h['k']=k;h['land']=True
        else:
            h['land']=False;h['k']=None
        grid[r][c]=h
    print('unmapped:',unmapped,file=sys.stderr)
    # 1939 overrides
    for new,old,poly in OVERRIDE:
        for r in range(ROWS):
            for c in range(COLS):
                h=grid[r][c]
                if h['land'] and h['k']==old and G0.pip((h['lon'] if h['lon']<=180 else h['lon']-360,h['lat']),poly): h['k']=new
    # terrain: Natural Earth geography regions (mountain ranges, deserts, tundra, Tibetan plateau) + forest belts
    for row in grid:
        for h in row:
            if not h['land']: h['t']='~'
    regions=load(NE+'ne_50m_geography_regions_polys.geojson')
    hexpts=[];hexidx=[]
    for r in range(ROWS):
        for c in range(COLS):
            h=grid[r][c]
            if h['land']:
                lon=h['lon']-360 if h['lon']>180 else h['lon'];hexpts.append((lon,h['lat']));hexidx.append((c,r))
    hp=np.array(hexpts);cls=np.array(['']*len(hp),dtype=object)
    prio={'Range/mtn':3,'Desert':2,'Tundra':1}
    for p,ext,holes in regions:
        fc=p['FEATURECLA'];name=(p.get('NAME') or '').upper()
        k=None
        if fc in prio: k=fc
        elif fc=='Plateau' and ('TIBET' in name or 'PAMIR' in name or 'ANATOLIA' in name or 'IRAN' in name): k='Range/mtn'
        if not k: continue
        mn=ext.min(0);mx=ext.max(0)
        m=(hp[:,0]>=mn[0])&(hp[:,0]<=mx[0])&(hp[:,1]>=mn[1])&(hp[:,1]<=mx[1])
        if not m.any(): continue
        sub=np.where(m)[0];inside=Path(ext).contains_points(hp[sub])
        for i in sub[inside]:
            if prio.get(cls[i],0)<prio[k]: cls[i]=k
    for i,(c,r) in enumerate(hexidx):
        h=grid[r][c];p=(h['lon'],h['lat']);p2=(h['lon']-360,h['lat'])
        inp=lambda poly:G0.pip(p,poly) or G0.pip(p2,poly)
        k=cls[i];t='.'
        if k=='Range/mtn': t='m' if (c*13+r*7)%10<8 else '.'
        elif k=='Desert': t='d'
        elif any(inp(f) for f in G0.FOREST): t='f'
        elif k=='Tundra' or h['lat']>64 or h['k'] in ('GRL','ICE'): t='t'
        elif h['k'] in ('DEI','PHI','JPN','MAL','ICH') and (c*7+r*3)%3: t='f'
        h['t']=t
    # cities
    CITIES=list(G0.CITIES)+[
      ('Glasgow',-4.25,55.86,1,'GBR',None,0),('Bordeaux',-0.58,44.84,1,'FRA',None,0),('Cologne',6.96,50.94,1,'GER',None,0),
      ('Königsberg',20.5,54.7,1,'GER',None,0),('Brussels',4.35,50.85,1,'LOW',None,0),('Dublin',-6.26,53.35,1,'IRL',None,1),
      ('Bern',7.45,46.95,1,'CHE',None,1),('Accra',-0.19,5.6,1,'NGA',None,0),('Monrovia',-10.8,6.3,1,'LBR',None,1),
      ('Palermo',13.36,38.12,1,'ITA',None,0),('Fukuoka',130.4,33.6,1,'JPN',None,0),('Lvov',24.03,49.84,1,'POL',None,0),
      ('Karachi',67,24.9,1,'IND',None,0),
      ('Montevideo',-56.2,-34.9,1,'ARG',None,0),('Odessa',30.73,46.48,1,'SOV',None,0),
    ]
    seen=set();CITIES=[x for x in CITIES if not (x[0] in seen or seen.add(x[0]))]
    # Brazzaville belongs to French Equatorial Africa now; Fort Lamy too
    CITIES=[(n,lo,la,t,('FEA' if n in('Brazzaville','Fort Lamy') else k),o,(1 if n=='Brazzaville' else cap)) for (n,lo,la,t,k,o,cap) in CITIES]
    DIRS=[[[1,0],[1,-1],[0,-1],[-1,-1],[-1,0],[0,1]],[[1,1],[1,0],[0,-1],[-1,0],[-1,1],[0,1]]]
    def nbrs(c,r):
        for dc,dr in DIRS[c&1]:
            nc,nr=c+dc,r+dr
            if 0<=nc<COLS and 0<=nr<ROWS: yield nc,nr
    used={};out=[];warn=[]
    for (name,lon,lat,tier,k,own,cap) in CITIES:
        x,y=ll_xy(lon,lat)
        best=None;bd=1e9
        for spacing in (True,False):
            for r in range(ROWS):
                for c in range(COLS):
                    h=grid[r][c]
                    if h['k']!=k or (c,r) in used: continue
                    if spacing and any(nb in used for nb in nbrs(c,r)): continue
                    hx,hy=hex_xy(c,r);d=(hx-x)**2+(hy-y)**2
                    if d<bd: bd=d;best=(c,r)
            if best and bd<=6: break
            if not spacing and best and bd<=20: break
            if spacing: best=None;bd=1e9
        if not best or bd>20:
            best=None;bd=1e9
            for r in range(ROWS):
                for c in range(COLS):
                    if (c,r) in used: continue
                    hx,hy=hex_xy(c,r);d=(hx-x)**2+(hy-y)**2
                    if d<bd: bd=d;best=(c,r)
            warn.append(f'{name}: forced onto {grid[best[1]][best[0]]["k"]}')
        c,r=best
        if bd>4: warn.append(f'{name}: off by {math.sqrt(bd):.1f}')
        used[(c,r)]=name;h=grid[r][c]
        if not h['land']: h['land']=True;h['t']='.'
        h['k']=k
        if h['t']=='m': h['t']='.'
        out.append([name,c,r,tier,k,own or COUNTRY[k][1],cap])
    # land with no 1939 nation -> nearest city's nation
    for r in range(ROWS):
        for c in range(COLS):
            h=grid[r][c]
            if h['land'] and not h['k']:
                h['k']=min(out,key=lambda o:(o[1]-c)**2+(o[2]-r)**2)[4]
    codes=[k for k in COUNTRY if any(grid[r][c]['k']==k for r in range(ROWS) for c in range(COLS))]
    SYM='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+-./:;<=>?@[]^_{|}'
    print('nations',len(codes),file=sys.stderr)
    terr=[''.join(grid[r][c]['t'] for c in range(COLS)) for r in range(ROWS)]
    ctry=[''.join(SYM[codes.index(grid[r][c]['k'])] if grid[r][c]['land'] else ' ' for c in range(COLS)) for r in range(ROWS)]
    data={'cols':COLS,'rows':ROWS,'terr':terr,'ctry':ctry,'codes':codes,
          'countries':{k:list(COUNTRY[k]) for k in codes},'cities':out}
    import genvec; data['vec']=genvec.build(grid,COLS,ROWS,OVERRIDE,MAP1939)
    json.dump(data,open('map.json','w'),ensure_ascii=False,separators=(',',':'))
    for w in warn: print(w,file=sys.stderr)
    land=sum(1 for r in range(ROWS) for c in range(COLS) if grid[r][c]['land'])
    print(f'{COLS}x{ROWS}={COLS*ROWS} hexes, {land} land, {len(out)} cities, {len(codes)} nations',file=sys.stderr)
main()
