import asyncio,time,sys
from playwright.async_api import async_playwright
POW=sys.argv[1] if len(sys.argv)>1 else 'GER'
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    for vp,dsf in [({'width':1280,'height':800},1),({'width':390,'height':844},2)]:
      pg=await b.new_page(viewport=vp,device_scale_factor=dsf);await pg.add_init_script("try{localStorage.setItem('ifw-askend','0')}catch(e){}")
      errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' else None)
      await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(900)
      await pg.screenshot(path=f'm_menu_{vp["width"]}.png')
      await pg.click(f'[data-p="{POW}"]');await pg.wait_for_timeout(200)
      await pg.click('#mstart');await pg.wait_for_timeout(500)
      await pg.screenshot(path=f'm_brief_{vp["width"]}.png')
      await pg.click('[data-close]');await pg.wait_for_timeout(1200)
      await pg.screenshot(path=f'm_map_{vp["width"]}.png')
      if vp['width']>500:
        for i in range(3):
          t0=time.time()
          await pg.evaluate("document.getElementById('bEnd').click()")
          for _ in range(900):
            await pg.wait_for_timeout(100)
            if await pg.evaluate("(__G().cur===__G().__p&&!__G().busy)||__G().over||(!__G().busy)"): break
          st=await pg.evaluate("(()=>{const G=__G();const c={};for(const k of G.cities)c[k.owner]=(c[k.owner]||0)+1;return {turn:G.turn,para:G.units.filter(u=>u.type==='para').length,flown:G.cities.filter(k=>k.sortie).length}})()")
          print(f'{time.time()-t0:.1f}s',st)
        await pg.screenshot(path='m_after.png')
      print(vp['width'],'errors',errs[:5])
    await b.close()
asyncio.run(main())
