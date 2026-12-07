// ---- naval classes: destroyer, submarine, cruiser, aircraft carrier (battleship is drawShip)
function hull(g,x0,x1,yt,yb,c,bow){g.fillStyle=lin(g,0,yt,0,yb,shade(c,-18),shade(c,-50));poly(g,[[x0,yt],[x1,yt],[x1+bow,yt-1.2],[x1-2,yb],[x0+3,yb],[x0-1,yt+1]]);g.fill();
  g.fillStyle=shade(c,-62);g.fillRect(x0+2,yb-1.2,x1-x0-3,1.2);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x0,yt,x1-x0,.5)}
function wake(g,x0,x1,y){g.fillStyle='rgba(20,40,50,.32)';g.beginPath();g.ellipse((x0+x1)/2,y+1.6,(x1-x0)/2+3,2.4,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.4)';g.beginPath();g.moveTo(x1+2,y-1);g.lineTo(x1+6,y+1);g.lineTo(x1+1,y+1);g.fill();g.fillRect(x0-6,y+.4,5,.5)}
function turret(g,x,y,c,dir,len){g.fillStyle=shade(c,-12);rrect(g,x-2.4,y-2.4,4.8,2.6,1.1);g.fill();g.fillStyle='#3d3d36';g.fillRect(dir>0?x+1.6:x-1.6-len,y-1.8,len,.9)}
function funnel(g,x,y,h,c){g.fillStyle=shade(c,-28);poly(g,[[x,y],[x+2.6,y],[x+3.4,y-h],[x+.8,y-h]]);g.fill();g.fillStyle='#2a2a26';g.fillRect(x+.8,y-h,2.6,.8)}
function ensign(g,code,x,y){g.strokeStyle='#2a2a26';g.lineWidth=.7;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-8);g.stroke();drawFlag(g,code,x,y-8,6.4,4.3)}
function drawDestroyer(g,st,code){const c=st.ship;wake(g,8,58,31);hull(g,8,58,26,31,c,4);
  g.fillStyle=c;g.fillRect(36,21,7,5);g.fillRect(38,18,4,3);g.fillStyle='#2e3644';g.fillRect(38.6,19,2.8,.9);
  funnel(g,27,26,6,c);funnel(g,31.5,26,5.5,c);turret(g,49,26,c,1,5);turret(g,17,26,c,-1,4);turret(g,22,26,c,-1,3);
  g.strokeStyle=shade(c,-40);g.lineWidth=.6;g.beginPath();g.moveTo(40,18);g.lineTo(40,11);g.moveTo(38,13);g.lineTo(42,13);g.stroke();ensign(g,code,9,26)}
function drawSub(g,st,code){const c=shade(st.ship,-25);wake(g,8,58,31);
  g.fillStyle=lin(g,0,26,0,33,shade(c,10),shade(c,-40));g.beginPath();g.ellipse(33,29.6,25,3.6,0,0,7);g.fill();
  g.fillStyle=c;poly(g,[[28,26.6],[39,26.6],[38,20.4],[30.4,20.4]]);g.fill();g.fillStyle=shade(c,20);g.fillRect(30.4,20.4,7.6,.6);
  g.strokeStyle='#3d3d36';g.lineWidth=.6;g.beginPath();g.moveTo(34,20.4);g.lineTo(34,15);g.lineTo(35.6,15);g.moveTo(36.4,20.4);g.lineTo(36.4,17);g.stroke();
  g.fillStyle='#3d3d36';g.fillRect(43,25.4,1.2,1.4);g.fillRect(43.6,24.8,4,.7);
  g.fillStyle='rgba(60,100,120,.55)';g.fillRect(4,30,60,4);g.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<6;i++)g.fillRect(8+i*9,30.2,4,.4);
  ensign(g,code,30.6,20.6)}
function drawCruiser(g,st,code){const c=st.ship;wake(g,5,60,31);hull(g,5,60,25,31,c,4);
  g.fillStyle=c;g.fillRect(25,19,16,6);g.fillRect(31,14,8,5);g.fillStyle='#2e3644';g.fillRect(32,15,6,.9);
  funnel(g,26,19,6,c);funnel(g,41,19,5,c);turret(g,48,25,c,1,6);turret(g,54,25,c,1,5);turret(g,13,25,c,-1,5);turret(g,19,25,c,-1,4);
  g.strokeStyle=shade(c,-40);g.lineWidth=.7;g.beginPath();g.moveTo(35,14);g.lineTo(35,5);g.moveTo(32,8);g.lineTo(38,8);g.stroke();ensign(g,code,6,25)}
function drawCarrier(g,st,code){const c=st.ship;wake(g,4,60,31);hull(g,6,58,23,31,c,3);
  g.fillStyle=STYLE_OF(code)==='JPN'||STYLE_OF(code)==='USA'?'#8a7a5a':'#6a6e70';poly(g,[[2,23],[62,23],[60,20.6],[4,20.6]]);g.fill();
  g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=.35;g.setLineDash([2,1.6]);g.beginPath();g.moveTo(5,21.8);g.lineTo(59,21.8);g.stroke();g.setLineDash([]);
  g.fillStyle=shade(c,-30);g.fillRect(2,23,60,.8);
  g.fillStyle=c;g.fillRect(44,13,6,7.6);g.fillRect(45,10,4,3);g.fillStyle='#2e3644';g.fillRect(45.4,14,5,.8);funnel(g,46,13,3.6,c);
  for(const x of[10,17,24,31]){g.fillStyle='#4a5048';g.fillRect(x,20.2,5,.9);g.fillRect(x+1.8,19.2,1.2,2.8);g.fillRect(x+4.2,19.8,.9,1.6)}
  ensign(g,code,3,20.6)}
