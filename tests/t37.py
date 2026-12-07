import asyncio
from playwright.async_api import async_playwright
XY="""([c,r])=>{const c2=__cam,HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*c+HS+PAD,y=HS*S*(r+.5*(c&1))+HS*S/2+PAD;return [x*c2.z+c2.x,y*c2.z+c2.y]}"""
CENT="""([c,r])=>{const cm=__cam,HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*c+HS+PAD,y=HS*S*(r+.5*(c&1))+HS*S/2+PAD;cm.z=cm.tz=1;cm.x=195-x;cm.y=300-y}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:200]))
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(900)
    await pg.click('[data-p="GER"]');await pg.click('#edB');await pg.wait_for_timeout(400)
    ks=await pg.evaluate("""(()=>{const G=__G();for(const k of G.cities){if(k.owner!=='POL')continue;const n=__nbrs(k.c,k.r).find(n=>!__unitAt(n.c,n.r)&&__tileT(n.c,n.r)!=='sea'&&__tileT(n.c,n.r)!=='mountain'&&!__cityAt(n.c,n.r));if(n)return {k:[k.c,k.r,k.name,k.hp],u:[n.c,n.r]}}})()""")
    async def tap(h):
      xy=await pg.evaluate(XY,h);await pg.mouse.click(*xy);await pg.wait_for_timeout(250)
    await pg.evaluate(CENT,ks['k'][:2]);await pg.wait_for_timeout(200)
    await pg.click('[data-et="del"]');await tap(ks['k'][:2])
    await pg.select_option('#edP','GER');await pg.click('[data-et="ht"]');await tap(ks['u'])
    await pg.select_option('#edPlay','GER');await pg.click('#edGo');await pg.wait_for_timeout(300)
    info=ks
    print('setup',info)
    await pg.evaluate(CENT,info['u']);await pg.wait_for_timeout(200)
    await tap(info['u']);await tap(info['k'][:2]);await pg.wait_for_timeout(1500)
    print('city owner now',await pg.evaluate(f"__G().cities.find(c=>c.name==='{info['k'][2]}').owner"))
    # redirect test: pick a fresh German unit with >=3 reachable ends
    mv=await pg.evaluate("""(()=>{const G=__G();for(const u of G.units){if(u.f!=='GER'||u.moved||__UT[u.type].naval)continue;const R=__reach(u);const e=[...R.values()].filter(n=>n.end&&(n.c!==u.c||n.r!==u.r)&&!__cityAt(n.c,n.r)&&!__unitAt(n.c,n.r)&&n.r<=u.r&&Math.abs(n.c-u.c)<=2);if(e.length>=3)return {id:u.id,o:[u.c,u.r],a:[e[0].c,e[0].r],b:[e[e.length-1].c,e[e.length-1].r]}}})()""")
    await pg.evaluate("document.getElementById('drawer')&&0");await pg.evaluate(CENT,mv['o']);await pg.wait_for_timeout(200)
    await tap(mv['o']);await tap(mv['a']);await pg.wait_for_timeout(1200)
    pos=lambda: pg.evaluate(f"(()=>{{const u=__G().units.find(u=>u.id=={mv['id']});return [u.c,u.r,u.moved]}})()")
    print('after first move',await pos(),'target a',mv['a'])
    await pg.evaluate(CENT,mv['o']);await pg.wait_for_timeout(200)
    await pg.screenshot(path='rd1.png');await tap(mv['b']);await pg.wait_for_timeout(1200)
    print('after redirect',await pos(),'target b',mv['b'])
    await pg.evaluate(CENT,mv['o']);await pg.wait_for_timeout(200);await tap(mv['o']);await pg.wait_for_timeout(300)
    print('after tapping origin',await pos(),'origin',mv['o'])
    # artillery: move then fire allowed?
    print('art canAttack after move',await pg.evaluate("(()=>{const u=__G().units.find(u=>u.f==='GER'&&u.type==='art');u.moved=true;return __G().units.length&&!u.attacked})()"))
    print(errs);await b.close()
asyncio.run(main())
