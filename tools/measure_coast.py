import asyncio,json
from playwright.async_api import async_playwright
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page()
    await pg.goto('file://'+__import__("os").path.abspath(__import__("os").path.join(__import__("os").path.dirname(__file__),"..","dist","iron-front.html"))+'');await pg.wait_for_timeout(1200)
    fr=await pg.evaluate("""(()=>{const [C,R]=__dims(),L=__LAND(),cx=document.createElement('canvas').getContext('2d'),out=[];
      const S=[[0,0]];for(let i=0;i<6;i++){const a=i*Math.PI/3;S.push([17*Math.cos(a),17*Math.sin(a)])}for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;S.push([9*Math.cos(a),9*Math.sin(a)])}
      for(let r=0;r<R;r++){const row=[];for(let c=0;c<C;c++){const p=__h2p(c,r);let n=0;for(const[dx,dy]of S)if(cx.isPointInPath(L,p.x+dx,p.y+dy))n++;row.push(n)}out.push(row)}return out})()""")
    json.dump(fr,open('landfrac.json','w'));await b.close()
asyncio.run(main())
