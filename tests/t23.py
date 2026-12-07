import asyncio,sys
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);await pg.add_init_script("try{localStorage.setItem('ifw-askend','0')}catch(e){}")
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(900)
    for sc,nat in [('grand','GER'),('france','GER'),('barbarossa','SOV'),('pacific','JPN'),('dday','USA')]:
      await pg.click(f'[data-sc="{sc}"]');await pg.click(f'[data-p="{nat}"]');await pg.click('#mstart');await pg.wait_for_timeout(400);await pg.click('[data-close]')
      info=await pg.evaluate("(()=>{const G=__G();const c={};for(const k of G.cities)c[k.owner]=(c[k.owner]||0)+1;return {turn:G.turn,wx:G.wx,dorm:G.dormant,bloc:G.bloc,obj:document.getElementById('hObj').textContent,GER:c.GER,SOV:c.SOV,JPN:c.JPN,units:G.units.length}})()")
      print(sc,info)
      await pg.screenshot(path=f'sc_{sc}.png')
      await pg.click('#bEnd')
      for i in range(120):
        await pg.wait_for_timeout(500)
        if await pg.evaluate("__G().cur===__G().player||(__G().cur==='"+nat+"'&&!__G().busy)"):break
      print('  after turn',await pg.evaluate("__G().turn"),errs[-3:])
      await pg.evaluate("()=>{}");await pg.evaluate("document.querySelector('#modal.open [data-close]')&&document.querySelector('#modal.open [data-close]').click()");await pg.click('#bHelp');await pg.wait_for_timeout(200);await pg.click('#toMenu');await pg.wait_for_timeout(300)
    print(errs);await b.close()
asyncio.run(main())
