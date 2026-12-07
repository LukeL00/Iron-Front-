// ---- aircraft, drawn top-down facing +x so they can be rotated along their flight path
function planeCol(st,code){const s=STYLE_OF(code);return{GER:'#7a8088',SOV:'#5f6b46',USA:'#6b7558',GBR:'#6f6a4e',JPN:'#9aa08a',ITA:'#8a7d5a',FRA:'#6f7563',CHN:'#7a7f68'}[s]||st.tank}
function roundel(g,code,x,y,r){const s=STYLE_OF(code);
  if(s==='GER'){g.fillStyle='#fff';g.fillRect(x-r,y-r*.32,r*2,r*.64);g.fillRect(x-r*.32,y-r,r*.64,r*2);g.fillStyle='#111';g.fillRect(x-r*.8,y-r*.16,r*1.6,r*.32);g.fillRect(x-r*.16,y-r*.8,r*.32,r*1.6);return}
  if(s==='JPN'){g.fillStyle='#fff';g.beginPath();g.arc(x,y,r,0,7);g.fill();g.fillStyle='#c8202a';g.beginPath();g.arc(x,y,r*.78,0,7);g.fill();return}
  if(s==='SOV'||s==='CHN'&&false){g.fillStyle='#c8202a';starAt(g,x,y,r,'#c8202a');return}
  if(s==='USA'){g.fillStyle='#1f3a78';g.beginPath();g.arc(x,y,r,0,7);g.fill();starAt(g,x,y,r*.9,'#fff');return}
  const rings=s==='ITA'?['#1d7a3a','#fff','#c8202a']:s==='FRA'?['#1f3a8a','#fff','#c8202a']:s==='CHN'?['#1f3a8a','#fff','#1f3a8a']:['#1f3a78','#fff','#c8202a'];
  rings.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r*(1-i*.33),0,7);g.fill()})}
function wingShape(g,cx,span,root,tip,sweep,col){g.fillStyle=col;g.beginPath();g.moveTo(cx+root/2,20);g.lineTo(cx+tip/2-sweep,20-span);g.lineTo(cx-tip/2-sweep,20-span);g.lineTo(cx-root/2,20);g.lineTo(cx-tip/2-sweep,20+span);g.lineTo(cx+tip/2-sweep,20+span);g.closePath();g.fill()}
function prop(g,x,y,r){g.fillStyle='rgba(30,30,30,.35)';g.beginPath();g.ellipse(x,y,.9,r,0,0,7);g.fill();g.fillStyle='#2a2a26';g.beginPath();g.arc(x,y,.9,0,7);g.fill()}
function drawFighter(g,st,code){const c=planeCol(st,code);
  wingShape(g,34,15,9,4.5,1.5,shade(c,-12));
  g.fillStyle=shade(c,-20);poly(g,[[13,20],[17,13.5],[20,13.5],[19,20],[20,26.5],[17,26.5]]);g.fill(); // tailplane
  g.fillStyle=lin(g,0,16,0,24,shade(c,18),shade(c,-30));g.beginPath();g.ellipse(32,20,20,3.4,0,0,7);g.fill();
  g.fillStyle='#2e3a48';g.beginPath();g.ellipse(36,20,4,1.9,0,0,7);g.fill();g.fillStyle='rgba(255,255,255,.5)';g.fillRect(35,19,3,.6);
  g.fillStyle=STYLE_OF(code)==='GER'?'#d8c040':shade(c,-40);g.beginPath();g.ellipse(51.5,20,2,2.6,0,0,7);g.fill();prop(g,53.6,20,7);
  roundel(g,code,30,9.5,2.6);roundel(g,code,30,30.5,2.6);
  g.fillStyle='rgba(255,255,255,.14)';g.fillRect(14,17.6,36,.8)}
function drawBomber(g,st,code){const c=planeCol(st,code),four=['USA','GBR','SOV'].includes(STYLE_OF(code));
  wingShape(g,34,19,12,5,2,shade(c,-10));
  g.fillStyle=shade(c,-20);poly(g,[[6,20],[9,12],[13,12],[12,20],[13,28],[9,28]]);g.fill();
  if(STYLE_OF(code)==='USA'||STYLE_OF(code)==='GBR'){g.fillStyle=shade(c,-35);g.fillRect(8,11,4,2);g.fillRect(8,27,4,2)}
  g.fillStyle=lin(g,0,15,0,25,shade(c,16),shade(c,-30));g.beginPath();g.ellipse(32,20,27,3.8,0,0,7);g.fill();
  g.fillStyle='rgba(180,220,235,.75)';g.beginPath();g.ellipse(57,20,2.6,2.4,0,0,7);g.fill();g.fillStyle='#2e3a48';g.fillRect(44,18.6,4,2.8);
  const eng=four?[[37,8.5],[38,14],[38,26],[37,31.5]]:[[38,12],[38,28]];
  for(const[x,y]of eng){g.fillStyle=shade(c,-35);g.beginPath();g.ellipse(x+1,y,4.2,1.5,0,0,7);g.fill();prop(g,x+5.6,y,4)}
  roundel(g,code,28,6,2.6);roundel(g,code,28,34,2.6)}
function drawTransport(g,st,code){const c=STYLE_OF(code)==='GER'?'#7d7e72':planeCol(st,code);
  wingShape(g,36,18,11,5,0,shade(c,-8));
  if(STYLE_OF(code)==='GER'){g.strokeStyle='rgba(0,0,0,.25)';g.lineWidth=.4;for(let y=3;y<38;y+=1.6){g.beginPath();g.moveTo(31,y);g.lineTo(41,y);g.stroke()}}
  g.fillStyle=shade(c,-20);poly(g,[[8,20],[11,13],[15,13],[14,20],[15,27],[11,27]]);g.fill();
  g.fillStyle=lin(g,0,15,0,25,shade(c,14),shade(c,-30));g.beginPath();g.ellipse(32,20,24,4.3,0,0,7);g.fill();
  g.fillStyle='#2e3a48';g.beginPath();g.ellipse(51,20,2.4,2.4,0,0,7);g.fill();
  const eng=STYLE_OF(code)==='GER'?[[40,11],[54,20],[40,29]]:[[40,11],[40,29]];
  for(const[x,y]of eng){g.fillStyle=shade(c,-35);g.beginPath();g.ellipse(x,y,3.4,1.6,0,0,7);g.fill();prop(g,x+3.8,y,3.8)}
  roundel(g,code,34,5,2.4);roundel(g,code,34,35,2.4)}
function drawParatrooper(g,st){g.save();g.translate(0,4);
  g.fillStyle='rgba(30,30,25,.25)';g.beginPath();g.ellipse(34,33,8,2,0,0,7);g.fill();
  g.fillStyle='#e8e2cc';g.beginPath();g.arc(34,10,11,Math.PI,0);g.quadraticCurveTo(39,9,34,10);g.quadraticCurveTo(29,9,23,10);g.fill();
  g.fillStyle='rgba(120,110,80,.35)';for(const x of[26.5,30.5,37.5,41.5]){g.beginPath();g.moveTo(x,10);g.lineTo(x+1.5,1);g.lineTo(x+2.5,1.5);g.lineTo(x+2,10);g.fill()}
  g.strokeStyle='rgba(60,60,50,.7)';g.lineWidth=.45;g.beginPath();for(const x of[23,28,34,40,45]){g.moveTo(x,10);g.lineTo(34,22)}g.stroke();g.restore();
  g.save();g.translate(22,13);g.scale(.62,.62);drawInfantry(g,st);g.restore()}
// ---- late-war ground units
function drawAT(g,st){
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(30,35.5,18,2.4,0,0,7);g.fill();
  g.strokeStyle=st.dark;g.lineWidth=2.2;g.lineCap='round';g.beginPath();g.moveTo(26,31);g.lineTo(9,35);g.moveTo(28,31);g.lineTo(14,36);g.stroke();
  g.fillStyle='#3d3d36';g.fillRect(24,24.6,36,2.2);g.fillRect(56,23.8,5,3.8);
  g.fillStyle=st.tank;poly(g,[[22,17],[30,17],[31,30],[21,31]]);g.fill();g.strokeStyle='rgba(0,0,0,.4)';g.lineWidth=.7;g.stroke();
  g.fillStyle='rgba(255,255,255,.18)';g.fillRect(22.5,18,1,11);
  g.fillStyle='#2b2a25';g.beginPath();g.arc(27,31,4.6,0,7);g.fill();g.fillStyle=st.tank;g.beginPath();g.arc(27,31,1.4,0,7);g.fill()}
function drawRocket(g,st,code){const c=st.tank,s=STYLE_OF(code);
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(32,35.6,26,2.6,0,0,7);g.fill();
  g.fillStyle=shade(c,-30);g.fillRect(8,27,48,4);
  g.fillStyle=c;rrect(g,40,18,15,10,2);g.fill();g.fillStyle='#2e3644';g.fillRect(47,20,6,4);
  g.fillStyle=shade(c,-10);g.fillRect(9,24,31,4);
  g.save();g.translate(14,24);g.rotate(-.42);
  for(let i=0;i<4;i++){g.fillStyle=i%2?shade(c,-45):shade(c,-25);g.fillRect(-2,-3-i*2.4,30,2)}
  if(s==='SOV'||s==='GEN'||s==='USA'){g.fillStyle='#c8c0a8';for(let i=0;i<4;i++){g.beginPath();g.moveTo(28,-2-i*2.4);g.lineTo(31,-2.9-i*2.4+.9);g.lineTo(28,-3.8-i*2.4+.9);g.fill()}}
  g.restore();
  for(const x of[14,24,48]){g.fillStyle='#2b2a25';g.beginPath();g.arc(x,32,4,0,7);g.fill();g.fillStyle=shade(c,-20);g.beginPath();g.arc(x,32,1.5,0,7);g.fill()}
  if(s==='SOV')starAt(g,47,25.5,2.4,'#c8202a')}
function bigTankSpec(s){return{...s,L:Math.min(56,s.L+8),H:s.H+2,gun:s.gun+5,gw:s.gw+.5,tw:s.tw+4,th:s.th+1.6,wr:s.wr+.2,brake:1}}
