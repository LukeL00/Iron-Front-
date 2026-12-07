import asyncio,sys
from playwright.async_api import async_playwright
CEN="""(n)=>{const G=__G(),k=G.cities.find(c=>c.name===n),c=__cam;c.z=c.tz=+(window.__Z||.6);const HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*k.c+HS+PAD,y=HS*S*(k.r+.5*(k.c&1))+HS*S/2+PAD;c.x=195-x*c.z;c.y=420-y*c.z}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(900)
    await pg.click('[data-sc="dday"]');await pg.click('[data-p="USA"]');await pg.click('#mstart');await pg.wait_for_timeout(400);await pg.click('[data-close]')
    await pg.wait_for_timeout(500);await pg.screenshot(path='d1.png')
    await pg.evaluate(CEN,'Paris');await pg.wait_for_timeout(500);await pg.screenshot(path='d2.png')
    print(await pg.evaluate("(()=>{const G=__G();let n=0;for(const u of G.units)if(u.f==='GER')n++;return [n,G.fog]})()"),errs)
    await b.close()
asyncio.run(main())
