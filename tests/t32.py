import asyncio
from playwright.async_api import async_playwright
CEN="""(n)=>{const G=__G(),k=G.cities.find(c=>c.name===n),c=__cam;c.z=c.tz=1;const HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*k.c+HS+PAD,y=HS*S*(k.r+.5*(k.c&1))+HS*S/2+PAD;c.x=195-x;c.y=300-y}"""
XY="""([c,r])=>{const c2=__cam,HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*c+HS+PAD,y=HS*S*(r+.5*(c&1))+HS*S/2+PAD;return [x*c2.z+c2.x,y*c2.z+c2.y]}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)+' '+(e.stack or '')[:300]))
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","index.html"))+'');await pg.wait_for_timeout(900)
    # ---- tutorial
    await pg.click('#tutB');await pg.wait_for_timeout(500);await pg.screenshot(path='q_tut1.png')
    print('tut',await pg.evaluate("__G().tut"))
    # select nearest German unit via NEXT
    await pg.click('#bNext');await pg.wait_for_timeout(400)
    print('tut after select',await pg.evaluate("__G().tut"))
    # move: tap a reachable hex (pick from reach via hooks)
    mv=await pg.evaluate("(()=>{const G=__G();const u=G.units.find(u=>u.f==='GER'&&!u.moved&&!u.attacked&&__reach(u).size>1);const R=__reach(u);for(const n of R.values())if(n.end&&(n.c!==u.c||n.r!==u.r)&&!__cityAt(n.c,n.r))return [u.id,n.c,n.r,u.c,u.r];})()")
    await pg.evaluate(f"(()=>{{}})()")
    # select that unit by tapping it
    await pg.evaluate(f"(()=>{{const c=__cam,HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*{mv[3]}+HS+PAD,y=HS*S*({mv[4]}+.5*({mv[3]}&1))+HS*S/2+PAD;c.x=195-x;c.y=300-y}})()")
    await pg.wait_for_timeout(200);xy=await pg.evaluate(XY,[mv[3],mv[4]]);await pg.mouse.click(*xy);await pg.wait_for_timeout(300)
    xy=await pg.evaluate(XY,[mv[1],mv[2]]);await pg.mouse.click(*xy);await pg.wait_for_timeout(1200)
    print('tut after move',await pg.evaluate("__G().tut"),'undo visible',await pg.evaluate("document.getElementById('bUndo').classList.contains('on')"))
    await pg.screenshot(path='q_undo.png')
    await pg.click('#undoP');await pg.wait_for_timeout(300)
    print('after undo pos',await pg.evaluate(f"(()=>{{const u=__G().units.find(u=>u.id=={mv[0]});return [u.c,u.r,u.moved]}})()"),'orig',mv[3:])
    # battle preview: select unit with targets
    t=await pg.evaluate("(()=>{const G=__G();for(const u of G.units){if(u.f!=='GER')continue;for(const n of __nbrs(u.c,u.r)){const o=__unitAt(n.c,n.r);if(o&&o.f==='POL')return [u.c,u.r,n.c,n.r]}}})()")
    print('attack pair',t)
    if t:
      await pg.evaluate(f"(()=>{{const c=__cam,HS=30,PAD=40,S=Math.sqrt(3);const x=HS*1.5*{t[0]}+HS+PAD,y=HS*S*({t[1]}+.5*({t[0]}&1))+HS*S/2+PAD;c.x=195-x;c.y=300-y}})()")
      await pg.wait_for_timeout(200);xy=await pg.evaluate(XY,t[:2]);await pg.mouse.click(*xy);await pg.wait_for_timeout(400);await pg.screenshot(path='q_preview.png')
      xy=await pg.evaluate(XY,t[2:]);await pg.mouse.click(*xy);await pg.wait_for_timeout(1500)
      print('tut after attack',await pg.evaluate("__G().tut"))
    # unit list
    await pg.click('#bHelp');await pg.wait_for_timeout(200);await pg.click('#toUnits');await pg.wait_for_timeout(300);await pg.screenshot(path='q_units.png')
    await pg.evaluate("document.querySelector('#modal.open [data-close]').click()")
    # save slot 2
    await pg.click('#bHelp');await pg.wait_for_timeout(200);await pg.click('#toSave');await pg.wait_for_timeout(200);await pg.click('[data-slot="1"]');await pg.wait_for_timeout(200)
    print('slot2',await pg.evaluate("!!localStorage.getItem('ironfront-save2')"));await pg.evaluate("document.querySelector('#modal.open [data-close]').click()")
    # end turn (confirm dialog) and newspaper
    await pg.evaluate("document.getElementById('bEnd').click()");await pg.wait_for_timeout(200);await pg.click('#yesEnd')
    for i in range(160):
      await pg.wait_for_timeout(500)
      if await pg.evaluate("__G().cur==='GER'&&!__G().busy"):break
    await pg.wait_for_timeout(1500);await pg.screenshot(path='q_news.png')
    print('turn',await pg.evaluate("__G().turn"),'oil',await pg.evaluate("document.getElementById('hOil').textContent"),'tut',await pg.evaluate("__G().tut"))
    # ---- hot-seat
    await pg.evaluate("document.querySelector('#modal.open [data-close]')&&document.querySelector('#modal.open [data-close]').click()")
    await pg.click('#bHelp');await pg.wait_for_timeout(200);await pg.click('#toMenu');await pg.wait_for_timeout(300)
    await pg.click('[data-sc="grand"]');await pg.click('#plT');await pg.click('[data-p="GBR"]');await pg.click('[data-p="GER"]');await pg.click('#mstart');await pg.wait_for_timeout(400)
    await pg.evaluate("document.querySelector('#modal.open [data-close]')&&document.querySelector('#modal.open [data-close]').click()")
    print('hot',await pg.evaluate("JSON.stringify(__G().hot)"))
    await pg.evaluate("document.getElementById('bEnd').click()");await pg.wait_for_timeout(200);await pg.click('#yesEnd');await pg.wait_for_timeout(500);await pg.screenshot(path='q_hand.png')
    print('now player cur',await pg.evaluate("__G().cur"))
    await pg.click('#hoGo');await pg.wait_for_timeout(200)
    await pg.evaluate("document.getElementById('bEnd').click()");await pg.wait_for_timeout(200);await pg.click('#yesEnd')
    for i in range(160):
      await pg.wait_for_timeout(500)
      if await pg.evaluate("__G().cur==='GBR'&&!__G().busy"):break
    print('hot round',await pg.evaluate("[__G().turn,__G().cur]"))
    await pg.evaluate("document.getElementById('hoGo')&&document.getElementById('hoGo').click()");await pg.wait_for_timeout(300)
    await pg.evaluate("document.querySelector('#modal.open [data-close]')&&document.querySelector('#modal.open [data-close]').click()")
    # ---- editor
    await pg.click('#bHelp');await pg.wait_for_timeout(200);await pg.click('#toMenu');await pg.wait_for_timeout(300)
    await pg.click('#plT');await pg.click('[data-p="FRA"]');await pg.click('#edB');await pg.wait_for_timeout(500)
    await pg.evaluate(CEN,'Brussels');await pg.wait_for_timeout(300)
    await pg.select_option('#edP','FRA')
    k=await pg.evaluate("(()=>{const k=__G().cities.find(c=>c.name==='Brussels');return [k.c,k.r]})()")
    xy=await pg.evaluate(XY,k);await pg.mouse.click(*xy);await pg.wait_for_timeout(200)
    await pg.click('[data-et="ht"]');xy2=await pg.evaluate(XY,[k[0],k[1]+1]);await pg.mouse.click(*xy2);await pg.wait_for_timeout(200)
    await pg.screenshot(path='q_edit.png')
    print('brussels',await pg.evaluate("__G().cities.find(c=>c.name==='Brussels').owner"),'units at',await pg.evaluate(f"(()=>{{const u=__unitAt({k[0]},{k[1]+1});return u&&[u.type,u.f]}})()"))
    await pg.select_option('#edPlay','FRA');await pg.click('#edGo');await pg.wait_for_timeout(300)
    print('edit done',await pg.evaluate("[!!__G().edit,document.body.classList.contains('editing')]"))
    print(errs);await b.close()
asyncio.run(main())
