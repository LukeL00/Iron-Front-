import asyncio
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':1280,'height':800})
    pg=await ctx.new_page();await pg.add_init_script("try{localStorage.setItem('ifw-askend','0')}catch(e){}");errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(700)
    await pg.click('[data-p="GER"]');await pg.click('#mstart');await pg.wait_for_timeout(300);await pg.click('[data-close]')
    for _ in range(2):
      await pg.evaluate("document.getElementById('bEnd').click()")
      for _ in range(600):
        await pg.wait_for_timeout(100)
        if await pg.evaluate("!__G().busy&&__G().cur==='GER'"): break
    before=await pg.evaluate("(()=>{const G=__G();return {turn:G.turn,gold:G.fac.GER.gold,units:G.units.length,u0:[G.units[5].c,G.units[5].r,G.units[5].hp],own:G.cities.map(c=>c.owner).join(',')}})()")
    await pg.screenshot(path='s_hp.png')
    await pg.reload();await pg.wait_for_timeout(800)
    await pg.screenshot(path='s_menu.png')
    await pg.click('[data-load="auto"]');await pg.wait_for_timeout(500)
    after=await pg.evaluate("(()=>{const G=__G();return {turn:G.turn,gold:G.fac.GER.gold,units:G.units.length,u0:[G.units[5].c,G.units[5].r,G.units[5].hp],own:G.cities.map(c=>c.owner).join(',')}})()")
    print('match',before==after,before['turn'],before['units'],after['units'])
    # code round trip
    await pg.evaluate("document.querySelector('#modal.open [data-close]')&&document.querySelector('#modal.open [data-close]').click()");await pg.click('#bHelp');await pg.wait_for_timeout(200);await pg.click('#toSave');await pg.wait_for_timeout(200)
    await pg.click('[data-slot="0"]');await pg.click('#copyCode');await pg.wait_for_timeout(200)
    code=await pg.evaluate("document.getElementById('codeBox').value")
    await pg.screenshot(path='s_save.png')
    print('code len',len(code))
    await pg.evaluate("document.querySelector('[data-close]').click()")
    await pg.evaluate("localStorage.clear()")
    await pg.reload();await pg.wait_for_timeout(800)
    await pg.click('#fromCode');await pg.wait_for_timeout(200)
    await pg.fill('#codeIn',code);await pg.click('#codeGo');await pg.wait_for_timeout(500)
    after2=await pg.evaluate("(()=>{const G=__G();return {turn:G.turn,gold:G.fac.GER.gold,units:G.units.length,u0:[G.units[5].c,G.units[5].r,G.units[5].hp],own:G.cities.map(c=>c.owner).join(',')}})()")
    print('code match',before==after2)
    await pg.evaluate("document.getElementById('bEnd').click()")
    for _ in range(600):
      await pg.wait_for_timeout(100)
      if await pg.evaluate("!__G().busy&&__G().cur==='GER'"): break
    print('turn after load+end',await pg.evaluate("__G().turn"),errs)
    await b.close()
asyncio.run(main())
