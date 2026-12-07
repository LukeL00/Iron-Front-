import asyncio,sys
from playwright.async_api import async_playwright
CEN=open('t24.py').read().split('CEN="""')[1].split('"""')[0]
XY="""([c,r])=>{const c2=__cam,HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*c+HS+PAD,y=HS*S*(r+.5*(c&1))+HS*S/2+PAD;return [x*c2.z+c2.x,y*c2.z+c2.y]}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);await pg.add_init_script("try{localStorage.setItem('ifw-askend','0')}catch(e){}")
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' @ '+(e.stack or '')[:600]))
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(900)
    await pg.click('[data-sc="grand"]');await pg.click('[data-p="GER"]');await pg.click('#mstart');await pg.wait_for_timeout(400);await pg.click('[data-close]')
    await pg.evaluate("()=>{const G=__G();G.fac.GER.gold=5000;G.fac.GER.ind=5000;G.fac.GER.tl.atom=1;G.fac.GER.tl.hvy=1}")
    # city panel Berlin
    async def openCity(n):
      await pg.evaluate("window.__Z=1");await pg.evaluate(CEN,n);await pg.wait_for_timeout(300)
      k=await pg.evaluate(f"(()=>{{const k=__G().cities.find(c=>c.name==='{n}');return [k.c,k.r]}})()")
      xy=await pg.evaluate(XY,k);await pg.mouse.click(*xy);await pg.wait_for_timeout(250)
      if await pg.evaluate("!!document.getElementById('openCity')"): await pg.click('#openCity');await pg.wait_for_timeout(250)
    await openCity('Berlin')
    await pg.click('[data-bld="fort"]');await pg.wait_for_timeout(200)
    print('fort max',await pg.evaluate("(()=>{const k=__G().cities.find(c=>c.name==='Berlin');return [k.max,k.hp,Object.keys(k.b)]})()"))
    await pg.evaluate("document.getElementById('drawer').scrollTop=400");await pg.wait_for_timeout(150);await pg.screenshot(path='e_panel1.png')
    await pg.evaluate("document.getElementById('drawer').scrollTop=9999");await pg.wait_for_timeout(150);await pg.screenshot(path='e_panel2.png')
    # nuke Warsaw
    await pg.click('[data-air="nuke"]');await pg.wait_for_timeout(150)
    k=await pg.evaluate("(()=>{const k=__G().cities.find(c=>c.name==='Warsaw');return [k.c,k.r]})()")
    await pg.evaluate("window.__Z=.8");await pg.evaluate(CEN,'Berlin');await pg.evaluate("__cam.y-=180;__cam.x-=150");await pg.wait_for_timeout(200)
    xy=await pg.evaluate(XY,k);await pg.mouse.click(*xy);await pg.wait_for_timeout(1900);await pg.screenshot(path='e_nuke.png');await pg.wait_for_timeout(2500)
    print('warsaw',await pg.evaluate("__G().cities.find(c=>c.name==='Warsaw').hp"))
    # promotion: give a unit xp
    print('promo',await pg.evaluate("(()=>{const G=__G();const u=G.units.find(u=>u.f==='ITA'&&u.gen);const g=G.gens.ITA.find(g=>g.id===u.gen);const r0=g.rank,l0=u.lv||0;u.xp=1;g.xp=3*g.rank-1;__gx(u,1);return [l0,u.lv,r0,g.rank,u.hp]})()"))
    # war record & diplomacy
    await pg.click('#bWorld');await pg.wait_for_timeout(300);await pg.screenshot(path='e_world.png')
    await pg.click('[data-war="USA"]');await pg.wait_for_timeout(300)
    print('usa dormant',await pg.evaluate("JSON.stringify(__G().dormant)"))
    await pg.evaluate("document.querySelector('#mbox [data-close]').click()")
    await pg.evaluate("document.querySelector('#modal.open [data-close]')&&document.querySelector('#modal.open [data-close]').click()");await pg.click('#bHelp');await pg.wait_for_timeout(200);await pg.click('#toRec');await pg.wait_for_timeout(200);await pg.screenshot(path='e_rec.png')
    await pg.evaluate("document.querySelector('#mbox [data-close]').click()")
    # winter: jump to turn 4
    await pg.evaluate("()=>{const G=__G();G.turn=4;G.wx='winter'}");await pg.evaluate("window.__Z=.35");await pg.evaluate(CEN,'Warsaw');await pg.wait_for_timeout(600);await pg.screenshot(path='e_winter.png')
    print(errs);await b.close()
asyncio.run(main())
