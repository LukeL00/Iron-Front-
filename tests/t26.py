import asyncio,time
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});await pg.add_init_script("try{localStorage.setItem('ifw-askend','0')}catch(e){}")
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:300]))
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(900)
    await pg.evaluate("localStorage.setItem('ifw-aispeed','3')");await pg.reload();await pg.wait_for_timeout(900)
    await pg.click('[data-p="GBR"]');await pg.click('#mstart');await pg.wait_for_timeout(300);await pg.click('[data-close]')
    t0=time.time()
    for i in range(30):
      await pg.evaluate("document.querySelector('#modal.open [data-close]')&&document.querySelector('#modal.open [data-close]').click()");await pg.evaluate("document.getElementById('bEnd').click()")
      for j in range(400):
        await pg.wait_for_timeout(150)
        if await pg.evaluate("__G().over||(__G().cur==='GBR'&&!__G().busy)"):break
      if await pg.evaluate("__G().over"):print('over');break
      if i%5==4 or i in (7,8,9,20,21,22):
        print(i, round(time.time()-t0), await pg.evaluate("(()=>{const G=__G();const c={};for(const k of G.cities)c[k.owner]=(c[k.owner]||0)+1;const ty={};for(const u of G.units)ty[u.type]=(ty[u.type]||0)+1;return {t:G.turn,wx:G.wx,dorm:Object.keys(G.dormant),bloc:G.bloc,GER:c.GER,SOV:c.SOV,GBR:c.GBR,JPN:c.JPN,oos:G.units.filter(u=>u.oos).length,ty,log:G.log.length,brussels:G.cities.find(k=>k.name==='Brussels').owner,oil:G.fac.GER.oil,joined:Object.keys(G.joined||{}).join(','),alive:Object.keys(G.alive).filter(p=>!G.alive[p]).join(',')}})()"))
    print(errs[:3]);await b.close()
asyncio.run(main())
