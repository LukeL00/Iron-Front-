// ================= ART: flags, unit sprites, city sprites (all procedural) =================
const STYLES={
  GER:{tank:'#6c7178',dark:'#474b52',uni:'#6d705c',trou:'#5c5f4e',helm:'stahl',hc:'#585b52',emb:'cross',ship:'#858b92',
    lt:{L:40,H:8,sf:4,sb:3,tx:0,tw:15,th:7,ts:'box',gun:13,gw:1.8,wheels:6,wr:2.8,cup:1},
    ht:{L:48,H:10,sf:3,sb:2,tx:0,tw:20,th:8.5,ts:'box',gun:22,gw:2.6,brake:1,wheels:8,wr:3.2,cup:1}},
  SOV:{tank:'#5d6b3a',dark:'#3f4a27',uni:'#8a8456',trou:'#6c6743',helm:'ssh',hc:'#55613a',emb:'redstar',ship:'#8e9499',
    lt:{L:44,H:9,sf:13,sb:5,tx:5,tw:16,th:7,ts:'cast',gun:16,gw:2.2,wheels:5,wr:3.9},
    ht:{L:46,H:11,sf:5,sb:4,tx:0,tw:19,th:9,ts:'box',gun:16,gw:2.4,wheels:6,wr:3.2,cup:1}},
  USA:{tank:'#5f6638',dark:'#434826',uni:'#7a7550',trou:'#665f43',helm:'m1',hc:'#5c6136',emb:'whitestar',ship:'#7f8a94',
    lt:{L:34,H:11,sf:6,sb:3,tx:1,tw:13,th:7,ts:'round',gun:11,gw:1.6,wheels:4,wr:3.6},
    ht:{L:42,H:12,sf:8,sb:4,tx:0,tw:18,th:8,ts:'cast',gun:17,gw:2.2,wheels:6,wr:3.4,cup:1}},
  GBR:{tank:'#6e7350',dark:'#4c5036',uni:'#8a7a52',trou:'#756846',helm:'brodie',hc:'#66664a',emb:'flash',ship:'#9aa0a4',
    lt:{L:46,H:7,sf:5,sb:3,tx:0,tw:17,th:7,ts:'sloped',gun:14,gw:1.8,wheels:5,wr:4.2},
    ht:{L:50,H:7,sf:2,sb:2,tx:-2,tw:16,th:8,ts:'box',gun:12,gw:2,wheels:11,wr:2,hi:1}},
  FRA:{tank:'#6f7656',dark:'#4c533b',uni:'#7c8da4',trou:'#68788e',helm:'adrian',hc:'#687890',emb:'roundel',ship:'#94a0a8',
    lt:{L:32,H:10,sf:5,sb:5,tx:-1,tw:12,th:8,ts:'round',gun:7,gw:2.2,wheels:5,wr:2.8,cup:1},
    ht:{L:50,H:8,sf:4,sb:3,tx:5,tw:12,th:8,ts:'round',gun:9,gw:2,wheels:9,wr:2.4,hi:1,hg:1,cup:1}},
  JPN:{tank:'#7a7048',dark:'#544e2e',uni:'#9a8a50',trou:'#857643',helm:'jpn',hc:'#7a7243',emb:'ystar',ship:'#8b8f92',
    lt:{L:36,H:9,sf:6,sb:3,tx:-3,tw:12,th:6,ts:'round',gun:9,gw:1.6,wheels:4,wr:3.4},
    ht:{L:42,H:10,sf:6,sb:3,tx:-1,tw:15,th:7,ts:'round',gun:12,gw:2,wheels:6,wr:3,cup:1}},
  ITA:{tank:'#8a8460',dark:'#625e3e',uni:'#7a7c5c',trou:'#666848',helm:'ita',hc:'#696b4e',emb:null,ship:'#a0a4a8',
    lt:{L:34,H:8,sf:5,sb:3,tx:1,tw:13,th:6,ts:'sloped',gun:10,gw:1.6,wheels:4,wr:3},
    ht:{L:42,H:10,sf:6,sb:4,tx:0,tw:15,th:7,ts:'sloped',gun:14,gw:2,wheels:8,wr:2.4}},
  CHN:{tank:'#64705a',dark:'#45503d',uni:'#6e7c8c',trou:'#5c6876',helm:'stahl',hc:'#58606e',emb:'sun',ship:'#8e9498',
    lt:{L:36,H:9,sf:5,sb:4,tx:0,tw:12,th:7,ts:'box',gun:9,gw:1.8,wheels:4,wr:3},
    ht:{L:40,H:10,sf:5,sb:4,tx:0,tw:15,th:7,ts:'round',gun:13,gw:2,wheels:5,wr:3.2}},
  POL:{tank:'#6a6e48',dark:'#4a4d32',uni:'#7c7656',trou:'#686246',helm:'pol',hc:'#686a4c',emb:'pol',ship:'#94989a',
    lt:{L:30,H:8,sf:6,sb:3,tx:2,tw:9,th:5,ts:'box',gun:7,gw:1.4,wheels:4,wr:2.6},
    ht:{L:40,H:10,sf:5,sb:4,tx:0,tw:14,th:7,ts:'box',gun:12,gw:1.8,wheels:4,wr:3.2,cup:1}},
  GEN:{tank:'#7a7658',dark:'#55523b',uni:'#86805c',trou:'#6c684b',helm:'m1',hc:'#6c684b',emb:null,ship:'#9a9a96',
    lt:{L:36,H:9,sf:5,sb:3,tx:0,tw:13,th:7,ts:'box',gun:10,gw:1.6,wheels:4,wr:3},
    ht:{L:42,H:10,sf:6,sb:4,tx:0,tw:16,th:7,ts:'round',gun:14,gw:2,wheels:6,wr:3}},
};
// ---- flags (simplified 1939-era designs; Germany shown in its black-white-red national colours)
function band(g,x,y,w,h,cols,vertical){cols.forEach((c,i)=>{g.fillStyle=c;if(vertical)g.fillRect(x+w*i/cols.length,y,w/cols.length+.3,h);else g.fillRect(x,y+h*i/cols.length,w,h/cols.length+.3)})}
function nordic(g,x,y,w,h,bg,cr,inner){g.fillStyle=bg;g.fillRect(x,y,w,h);g.fillStyle=cr;g.fillRect(x+w*.28,y,w*.16,h);g.fillRect(x,y+h*.4,w,h*.2);if(inner){g.fillStyle=inner;g.fillRect(x+w*.31,y,w*.1,h);g.fillRect(x,y+h*.44,w,h*.12)}}
function starAt(g,x,y,r,col){g.fillStyle=col;g.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;g.lineTo(x+rr*Math.cos(a),y+rr*Math.sin(a))}g.closePath();g.fill()}
function unionJack(g,x,y,w,h){
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
  g.fillStyle='#22377a';g.fillRect(x,y,w,h);
  g.strokeStyle='#fff';g.lineWidth=h*.24;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y+h);g.moveTo(x+w,y);g.lineTo(x,y+h);g.stroke();
  g.strokeStyle='#c8102e';g.lineWidth=h*.08;g.beginPath();g.moveTo(x,y);g.lineTo(x+w,y+h);g.moveTo(x+w,y);g.lineTo(x,y+h);g.stroke();
  g.fillStyle='#fff';g.fillRect(x+w*.4,y,w*.2,h);g.fillRect(x,y+h*.33,w,h*.34);
  g.fillStyle='#c8102e';g.fillRect(x+w*.44,y,w*.12,h);g.fillRect(x,y+h*.4,w,h*.2);g.restore();
}
// Germany 1935-45 national flag: red field, white disc, black hooked cross turned 45 degrees
function gerFlag(g,x,y,w,h){
  g.fillStyle='#d4202a';g.fillRect(x,y,w,h);
  const cx=x+w/2,cy=y+h/2,r=h*.36;g.fillStyle='#f4f4f0';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();
  const u=r*.25;g.save();g.translate(cx,cy);g.rotate(Math.PI/4);g.fillStyle='#111';
  const R=(a,b,c,d)=>g.fillRect(a*u,b*u,(c-a)*u,(d-b)*u);
  R(-.5,-2.5,.5,2.5);R(-2.5,-.5,2.5,.5);R(.5,-2.5,2.5,-1.5);R(1.5,.5,2.5,2.5);R(-2.5,1.5,-.5,2.5);R(-2.5,-2.5,-1.5,-.5);
  g.restore()}
function drawFlag(g,code,x,y,w,h){
  g.save();
  switch(code){
    case'GBR':case'IND':case'EGY':case'BEA':case'NGA':case'RHO':case'MEA':case'MAL':unionJack(g,x,y,w,h);break;
    case'CAN':g.fillStyle='#c8102e';g.fillRect(x,y,w,h);unionJack(g,x,y,w*.5,h*.5);g.fillStyle='#e8d9a0';g.fillRect(x+w*.7,y+h*.4,w*.12,h*.25);break;
    case'AUS':case'NZL':g.fillStyle='#22377a';g.fillRect(x,y,w,h);unionJack(g,x,y,w*.5,h*.5);starAt(g,x+w*.25,y+h*.75,h*.13,'#fff');starAt(g,x+w*.75,y+h*.3,h*.08,'#fff');starAt(g,x+w*.8,y+h*.7,h*.08,'#fff');break;
    case'SAF':band(g,x,y,w,h,['#e07a2c','#fff','#1f3f8a'],false);break;
    case'FRA':case'FNA':case'FWA':case'FEA':case'ICH':case'MAD':band(g,x,y,w,h,['#1f3f9a','#fff','#d52b1e'],true);break;
    case'USA':case'PHI':for(let i=0;i<7;i++){g.fillStyle=i%2?'#fff':'#b22234';g.fillRect(x,y+h*i/7,w,h/7+.3)}g.fillStyle='#3c3b6e';g.fillRect(x,y,w*.42,h*.57);g.fillStyle='#fff';for(let i=0;i<3;i++)for(let j=0;j<4;j++)g.fillRect(x+w*(.05+j*.1),y+h*(.08+i*.17),w*.04,h*.06);break;
    case'CHN':g.fillStyle='#d21f26';g.fillRect(x,y,w,h);g.fillStyle='#1d3b8f';g.fillRect(x,y,w*.5,h*.5);g.fillStyle='#fff';g.beginPath();g.arc(x+w*.25,y+h*.25,h*.13,0,7);g.fill();break;
    case'POL':band(g,x,y,w,h,['#fff','#dc143c'],false);break;
    case'GER':gerFlag(g,x,y,w,h);break;
    case'ITA':case'LBY':case'IEA':band(g,x,y,w,h,['#1f8a4c','#fff','#ce2b37'],true);break;
    case'JPN':case'KOR':case'MAN':g.fillStyle='#fff';g.fillRect(x,y,w,h);g.fillStyle='#bc002d';g.beginPath();g.arc(x+w/2,y+h/2,h*.3,0,7);g.fill();break;
    case'SOV':g.fillStyle='#cc1f1f';g.fillRect(x,y,w,h);starAt(g,x+w*.2,y+h*.28,h*.16,'#ffd700');break;
    case'MON':band(g,x,y,w,h,['#c4272f','#015197','#c4272f'],true);starAt(g,x+w/6,y+h*.35,h*.12,'#f9cf02');break;
    case'ESP':band(g,x,y,w,h,['#aa151b','#f1bf00','#f1bf00','#aa151b'],false);break;
    case'POR':g.fillStyle='#da291c';g.fillRect(x,y,w,h);g.fillStyle='#046a38';g.fillRect(x,y,w*.4,h);g.fillStyle='#ffe900';g.beginPath();g.arc(x+w*.4,y+h/2,h*.2,0,7);g.fill();break;
    case'IRL':band(g,x,y,w,h,['#169b62','#fff','#ff883e'],true);break;
    case'CHE':g.fillStyle='#d52b1e';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.fillRect(x+w*.42,y+h*.2,w*.16,h*.6);g.fillRect(x+w*.3,y+h*.4,w*.4,h*.2);break;
    case'LOW':band(g,x,y,w,h,['#ae1c28','#fff','#21468b'],false);break;
    case'DEN':case'GRL':case'ICE':nordic(g,x,y,w,h,'#c8102e','#fff');break;
    case'NOR':nordic(g,x,y,w,h,'#ba0c2f','#fff','#00205b');break;
    case'SWE':nordic(g,x,y,w,h,'#006aa7','#fecc00');break;
    case'FIN':nordic(g,x,y,w,h,'#fff','#002f6c');break;
    case'BAL':band(g,x,y,w,h,['#9e3039','#fff','#9e3039'],false);break;
    case'HUN':band(g,x,y,w,h,['#ce2939','#fff','#477050'],false);break;
    case'ROM':band(g,x,y,w,h,['#002b7f','#fcd116','#ce1126'],true);break;
    case'YUG':band(g,x,y,w,h,['#0c4076','#fff','#c6363c'],false);break;
    case'BUL':band(g,x,y,w,h,['#fff','#00966e','#d62612'],false);break;
    case'GRE':for(let i=0;i<9;i++){g.fillStyle=i%2?'#fff':'#0d5eaf';g.fillRect(x,y+h*i/9,w,h/9+.3)}g.fillStyle='#0d5eaf';g.fillRect(x,y,w*.38,h*.56);g.fillStyle='#fff';g.fillRect(x+w*.15,y,w*.08,h*.56);g.fillRect(x,y+h*.22,w*.38,h*.12);break;
    case'TUR':g.fillStyle='#e30a17';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.beginPath();g.arc(x+w*.36,y+h/2,h*.25,0,7);g.fill();g.fillStyle='#e30a17';g.beginPath();g.arc(x+w*.41,y+h/2,h*.2,0,7);g.fill();starAt(g,x+w*.58,y+h/2,h*.1,'#fff');break;
    case'IRN':band(g,x,y,w,h,['#239f40','#fff','#da0000'],false);break;
    case'AFG':band(g,x,y,w,h,['#000','#d32011','#007a36'],true);break;
    case'SAU':g.fillStyle='#165d31';g.fillRect(x,y,w,h);g.fillStyle='#fff';g.fillRect(x+w*.2,y+h*.62,w*.6,h*.06);break;
    case'SIA':band(g,x,y,w,h,['#a51931','#f4f5f8','#2d2a4a','#2d2a4a','#f4f5f8','#a51931'],false);break;
    case'DEI':band(g,x,y,w,h,['#ae1c28','#fff','#21468b'],false);break;
    case'MEX':band(g,x,y,w,h,['#006847','#fff','#ce1126'],true);break;
    case'BRA':g.fillStyle='#009c3b';g.fillRect(x,y,w,h);g.fillStyle='#ffdf00';g.beginPath();g.moveTo(x+w*.5,y+h*.12);g.lineTo(x+w*.9,y+h*.5);g.lineTo(x+w*.5,y+h*.88);g.lineTo(x+w*.1,y+h*.5);g.fill();g.fillStyle='#002776';g.beginPath();g.arc(x+w/2,y+h/2,h*.2,0,7);g.fill();break;
    case'ARG':band(g,x,y,w,h,['#74acdf','#fff','#74acdf'],false);g.fillStyle='#f6b40e';g.beginPath();g.arc(x+w/2,y+h/2,h*.1,0,7);g.fill();break;
    case'CHL':g.fillStyle='#fff';g.fillRect(x,y,w,h/2);g.fillStyle='#d52b1e';g.fillRect(x,y+h/2,w,h/2);g.fillStyle='#0039a6';g.fillRect(x,y,w*.33,h/2);starAt(g,x+w*.165,y+h*.25,h*.12,'#fff');break;
    case'AND':band(g,x,y,w,h,['#fcd116','#fcd116','#003893','#ce1126'],false);break;
    case'CAM':band(g,x,y,w,h,['#0073cf','#fff','#0073cf'],false);break;
    case'CAR':band(g,x,y,w,h,['#002a8f','#fff','#cf142b'],false);break;
    case'CON':g.fillStyle='#000';g.fillRect(x,y,w/3,h);g.fillStyle='#fdda24';g.fillRect(x+w/3,y,w/3,h);g.fillStyle='#ef3340';g.fillRect(x+2*w/3,y,w/3+.3,h);break;
    case'ANG':case'MOZ':g.fillStyle='#da291c';g.fillRect(x,y,w,h);g.fillStyle='#046a38';g.fillRect(x,y,w*.4,h);break;
    case'LBR':for(let i=0;i<6;i++){g.fillStyle=i%2?'#fff':'#bf0a30';g.fillRect(x,y+h*i/6,w,h/6+.3)}g.fillStyle='#002868';g.fillRect(x,y,w*.35,h*.5);starAt(g,x+w*.175,y+h*.25,h*.14,'#fff');break;
    case'TIB':g.fillStyle='#c8102e';g.fillRect(x,y,w,h);g.fillStyle='#1f3f9a';g.beginPath();g.moveTo(x,y+h);g.lineTo(x+w*.5,y+h*.35);g.lineTo(x+w,y+h);g.fill();g.fillStyle='#ffd100';g.beginPath();g.arc(x+w/2,y+h*.4,h*.16,0,7);g.fill();break;
    default:g.fillStyle='#c9c1a0';g.fillRect(x,y,w,h);g.fillStyle='#8a8268';g.fillRect(x,y+h*.4,w,h*.2);
  }
  g.restore();g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=Math.max(.6,h*.06);g.strokeRect(x,y,w,h);
}
// ---- helpers
function rrect(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function poly(g,pts){g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath()}
function emblem(g,kind,x,y,s){
  if(!kind)return;
  if(kind==='cross'){g.fillStyle='#fff';g.fillRect(x-s,y-s*.32,s*2,s*.64);g.fillRect(x-s*.32,y-s,s*.64,s*2);g.fillStyle='#111';g.fillRect(x-s*.8,y-s*.16,s*1.6,s*.32);g.fillRect(x-s*.16,y-s*.8,s*.32,s*1.6)}
  else if(kind==='redstar')starAt(g,x,y,s,'#c4161c');
  else if(kind==='whitestar')starAt(g,x,y,s,'#f2f2f2');
  else if(kind==='ystar')starAt(g,x,y,s*.8,'#e9c23b');
  else if(kind==='roundel'){for(const[c,r]of[['#1f3f9a',1],['#fff',.66],['#d52b1e',.33]]){g.fillStyle=c;g.beginPath();g.arc(x,y,s*r,0,7);g.fill()}}
  else if(kind==='flash'){g.fillStyle='#fff';g.fillRect(x-s,y-s*.5,s*.66,s);g.fillStyle='#c8102e';g.fillRect(x-s*.34,y-s*.5,s*.66,s);g.fillStyle='#fff';g.fillRect(x+s*.32,y-s*.5,s*.66,s)}
  else if(kind==='sun'){g.fillStyle='#1d3b8f';g.beginPath();g.arc(x,y,s,0,7);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y,s*.5,0,7);g.fill()}
  else if(kind==='pol'){g.fillStyle='#fff';g.fillRect(x-s,y-s,s*2,s);g.fillStyle='#dc143c';g.fillRect(x-s,y,s*2,s)}
}
// ---- tanks (side view, facing right) in a 64x40 box
function drawTank(g,st,s){
  const L=s.L,x0=32-L/2-2,gy=35,wr=s.wr,trH=s.hi?wr*2+6+s.H*.55:wr*2+3,ty=gy-trH;
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(32,gy+1.6,L/2+5,2.6,0,0,7);g.fill();
  // track run
  g.fillStyle='#2a2a26';rrect(g,x0,ty,L,trH,Math.min(trH/2,wr+1.5));g.fill();
  g.fillStyle='#3b3a34';for(let i=0;i<L;i+=2.4)g.fillRect(x0+i,gy-1.3,1.2,1.3);
  const n=s.wheels,cy=gy-wr-1.5;
  for(let i=0;i<n;i++){const cx=x0+wr+1.5+i*(L-2*wr-3)/(n-1);g.fillStyle='#57564d';g.beginPath();g.arc(cx,cy,wr,0,7);g.fill();g.fillStyle='#3a3932';g.beginPath();g.arc(cx,cy,wr*.38,0,7);g.fill()}
  // hull
  if(s.hi){ // all-round tracks (Churchill / Char B1): guard plates with mud chutes along the top run
    g.fillStyle=st.dark;rrect(g,x0+1,ty+1,L-2,trH*.42,3);g.fill();
    g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<6;i++)g.fillRect(x0+6+i*(L-12)/5,ty+trH*.25,2.2,trH*.14);
    g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x0+3,ty+1.6,L-6,1);
  }
  const hb=s.hi?ty+2:ty+1.5,ht=hb-s.H;
  const hullPts=[[x0+2,hb],[x0+L-1,hb],[x0+L+2,hb-s.H*.42],[x0+L-s.sf,ht],[x0+s.sb,ht],[x0-2,hb-s.H*.5]];
  poly(g,hullPts);g.fillStyle=st.tank;g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.8;g.stroke();
  g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x0+s.sb,ht,L-s.sb-s.sf,1.2);
  g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x0,hb-1.6,L,1.6);
  if(s.hg){g.fillStyle=st.dark;g.fillRect(x0+L-2,hb-s.H*.4,6,2.4)}
  // turret
  const tcx=x0+L/2+s.tx,tb=ht,tt=ht-s.th,tw=s.tw;
  g.fillStyle=st.tank;g.strokeStyle='rgba(0,0,0,.45)';
  if(s.ts==='round'||s.ts==='cast'){g.beginPath();g.moveTo(tcx-tw/2,tb);g.bezierCurveTo(tcx-tw/2,tt-1,tcx+tw/2,tt-1,tcx+tw/2+(s.ts==='cast'?1.5:0),tb);g.closePath()}
  else if(s.ts==='sloped')poly(g,[[tcx-tw/2,tb],[tcx+tw/2+1,tb],[tcx+tw/2-2,tt],[tcx-tw/2+3,tt]]);
  else poly(g,[[tcx-tw/2,tb],[tcx+tw/2,tb],[tcx+tw/2-.8,tt],[tcx-tw/2+.8,tt]]);
  g.fill();g.stroke();
  g.fillStyle='rgba(255,255,255,.15)';g.fillRect(tcx-tw/2+2,tt+.6,tw-4,1);
  // gun
  const gyy=tt+s.th*.45,gx=tcx+tw/2-1;
  g.fillStyle=st.dark;g.fillRect(gx-1,gyy-s.gw*.9,3,s.gw*1.8);
  g.fillStyle='#3d3d36';g.fillRect(gx,gyy-s.gw/2,s.gun,s.gw);
  if(s.brake)g.fillRect(gx+s.gun-2.5,gyy-s.gw*.85,3,s.gw*1.7);
  if(s.cup){g.fillStyle=st.dark;g.fillRect(tcx-tw*.3,tt-2,tw*.32,2.2)}
  emblem(g,st.emb,s.hi?tcx:x0+L*.32,s.hi?tt+s.th*.55:ht+s.H*.5,s.hi?2.4:2.8);
}
// ---- infantry: a two-man squad advancing, rifles at the ready
function soldier(g,x,y,sc,st){
  g.save();g.translate(x,y);g.scale(sc,sc);g.lineCap='round';
  g.strokeStyle=st.trou;g.lineWidth=2.6;g.beginPath();g.moveTo(0,-11);g.lineTo(-3.5,-1);g.moveTo(.5,-11);g.lineTo(3.8,-2.5);g.stroke();
  g.fillStyle='#2b2620';g.fillRect(-5.2,-1.6,3.4,1.8);g.fillRect(2.6,-3,3.4,1.8);
  g.fillStyle=st.uni;rrect(g,-3.4,-21.5,7,11.5,2);g.fill();
  g.fillStyle='rgba(0,0,0,.25)';g.fillRect(-3.4,-12.6,7,1.4);
  g.fillStyle='#4a3a26';g.fillRect(-5.5,-19.5,2.6,7); // pack
  g.strokeStyle='#4b3621';g.lineWidth=1.4;g.beginPath();g.moveTo(-4,-12.5);g.lineTo(10,-20);g.stroke();
  g.strokeStyle='#2a2a26';g.lineWidth=.9;g.beginPath();g.moveTo(9,-19.4);g.lineTo(13.5,-21.8);g.stroke();
  g.strokeStyle=st.uni;g.lineWidth=2.2;g.beginPath();g.moveTo(1.5,-19.5);g.lineTo(5.2,-16.4);g.stroke();
  g.fillStyle='#d6b48c';g.beginPath();g.arc(.8,-24.2,2.5,0,7);g.fill();
  const hc=st.hc;g.fillStyle=hc;
  switch(st.helm){
    case'stahl':g.beginPath();g.arc(.6,-25,3.3,Math.PI,0);g.lineTo(3.6,-24.2);g.lineTo(-2.6,-22.6);g.lineTo(-2.9,-24.8);g.closePath();g.fill();break;
    case'brodie':g.beginPath();g.ellipse(.8,-25.6,5,1.2,0,0,7);g.fill();g.beginPath();g.arc(.8,-25.8,2.6,Math.PI,0);g.fill();break;
    case'm1':g.beginPath();g.arc(.8,-25,3.4,Math.PI,0);g.lineTo(4.3,-24.2);g.lineTo(-2.7,-24.2);g.closePath();g.fill();g.fillRect(-2.8,-24.6,7.2,.9);break;
    case'adrian':g.beginPath();g.arc(.8,-25,3,Math.PI,0);g.fill();g.fillRect(-2.6,-25.2,7,.9);g.fillRect(-.2,-28.8,2,1.2);break;
    case'ssh':g.beginPath();g.arc(.8,-25,3.3,Math.PI,0);g.lineTo(4,-23.8);g.lineTo(-2.4,-23.8);g.closePath();g.fill();break;
    case'jpn':g.beginPath();g.arc(.8,-25,3,Math.PI,0);g.fill();g.fillStyle='#b9a874';g.fillRect(-2.6,-25,1.8,3.4);starAt(g,1.6,-26.4,.9,'#e9c23b');break;
    case'ita':g.beginPath();g.arc(.8,-25,3.2,Math.PI,0);g.lineTo(4,-24.4);g.lineTo(-2.4,-24.4);g.closePath();g.fill();break;
    case'pol':g.beginPath();g.arc(.8,-25,3.2,Math.PI,0);g.lineTo(4.4,-24);g.lineTo(-2.6,-24.6);g.closePath();g.fill();break;
  }
  g.restore();
}
function drawInfantry(g,st){
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(32,35.5,17,2.6,0,0,7);g.fill();
  soldier(g,24,34,1.05,st);soldier(g,38,35.5,1.18,st);
}
// ---- artillery: field gun with shield and split trail
function drawArtillery(g,st){
  g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.ellipse(32,35.5,20,2.6,0,0,7);g.fill();
  g.strokeStyle=st.dark;g.lineWidth=2.6;g.lineCap='round';g.beginPath();g.moveTo(30,28);g.lineTo(10,34);g.stroke();
  g.fillStyle='#3d3d36';g.save();g.translate(30,22);g.rotate(-.42);g.fillRect(0,-1.6,25,3.2);g.fillRect(21,-2.2,4,4.4);g.restore();
  g.fillStyle=st.tank;poly(g,[[25,14],[33,12],[34,27],[25,28]]);g.fill();g.strokeStyle='rgba(0,0,0,.45)';g.lineWidth=.8;g.stroke();
  g.fillStyle=st.dark;g.fillRect(26,22,10,5);
  g.fillStyle='#2b2a25';g.beginPath();g.arc(30,29,6.4,0,7);g.fill();g.strokeStyle=st.tank;g.lineWidth=1;
  for(let i=0;i<6;i++){const a=i*Math.PI/3;g.beginPath();g.moveTo(30,29);g.lineTo(30+5.5*Math.cos(a),29+5.5*Math.sin(a));g.stroke()}
  g.fillStyle=st.tank;g.beginPath();g.arc(30,29,1.6,0,7);g.fill();
}
// ---- battleship: hull, superstructure (pagoda mast for Japan), turrets, ensign
function drawShip(g,st,code){
  g.fillStyle='rgba(20,40,50,.35)';g.beginPath();g.ellipse(32,34,29,3,0,0,7);g.fill();
  const c=st.ship;
  g.fillStyle=shade(c,-30);poly(g,[[3,26],[61,26],[57,34],[8,34]]);g.fill();
  g.fillStyle=shade(c,-55);g.fillRect(6,32,50,2);
  g.fillStyle=c;g.fillRect(17,21,26,5);
  if(STYLE_OF(code)==='JPN'){g.fillRect(27,9,7,12);g.fillRect(25,13,11,2);g.fillRect(26,9,9,2)}
  else{g.fillRect(25,15,10,6);g.strokeStyle=shade(c,-40);g.lineWidth=1.2;g.beginPath();g.moveTo(30,15);g.lineTo(30,6);g.moveTo(27,15);g.lineTo(30,8);g.moveTo(33,15);g.lineTo(30,8);g.stroke()}
  g.fillStyle=shade(c,-25);g.fillRect(37,15,4,6);
  for(const[tx,dir]of[[12,-1],[19,-1],[48,1],[54,1]]){g.fillStyle=shade(c,-15);rrect(g,tx-3,22,6,4,1.5);g.fill();g.fillStyle='#3d3d36';g.fillRect(dir>0?tx+2:tx-9,23.2,7,1.2)}
  drawFlag(g,code,4,16,8,5.5);g.strokeStyle='#2a2a26';g.lineWidth=.8;g.beginPath();g.moveTo(4,16);g.lineTo(4,26);g.stroke();
}
// ---- WC4-style towns on a stone plinth, growing with the city's level
function drawTown(g,tier,capital){
  const roofs=['#a4462f','#8e3b2a','#6e6a66','#b8553a'];
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(32,41,27,6,0,0,7);g.fill();
  g.fillStyle='#8c8470';g.beginPath();g.ellipse(32,39,26,6.5,0,0,7);g.fill();
  g.fillStyle='#b3aa90';g.beginPath();g.ellipse(32,37.5,25,6,0,0,7);g.fill();
  if(tier>=2||capital){g.strokeStyle='#7c7462';g.lineWidth=2.4;g.beginPath();g.ellipse(32,36.5,23,5.4,0,Math.PI*1.05,Math.PI*1.95);g.stroke();
    for(const x of[11,53]){g.fillStyle='#958d76';g.fillRect(x-3,26,6,11);g.fillStyle='#6d6656';poly(g,[[x-3.6,26],[x+3.6,26],[x,21]]);g.fill()}}
  const house=(x,y,w,h,roof,i)=>{g.fillStyle='#e3dac2';g.fillRect(x,y-h,w,h);g.fillStyle='#bfb59b';g.fillRect(x+w*.62,y-h,w*.38,h);
    g.fillStyle=roof;poly(g,[[x-1.2,y-h],[x+w+1.2,y-h],[x+w*.5,y-h-w*.55]]);g.fill();
    g.fillStyle='#4e5560';for(let j=0;j<Math.max(1,Math.floor(h/5));j++)g.fillRect(x+w*.22,y-h+2+j*4.5,1.6,2);};
  const list=tier===1?[[18,37,9,7],[29,36,10,9],[41,38,8,6]]:[[14,38,8,6],[22,36,9,9],[40,36,9,9],[48,38,7,6],[32,39,8,6]];
  list.forEach((b,i)=>house(b[0],b[1],b[2],b[3],roofs[i%roofs.length],i));
  if(tier>=2&&!capital){g.fillStyle='#d6ccb2';g.fillRect(30,18,6,17);g.fillStyle='#8e3b2a';poly(g,[[29,18],[37,18],[33,10]]);g.fill();g.fillStyle='#4e5560';g.fillRect(32,22,2,3)}
  if(capital){g.fillStyle='#e8dfc6';g.fillRect(25,22,15,14);g.fillStyle='#cfc4a6';g.fillRect(25,30,15,6);
    for(let i=0;i<4;i++){g.fillStyle='#fff';g.fillRect(26+i*3.6,24,1.4,6)}
    g.fillStyle='#7f9aa0';g.beginPath();g.arc(32.5,22,6,Math.PI,0);g.fill();g.fillStyle='#b9a24a';g.fillRect(32,12.5,1.2,4)}
  if(tier>=3&&!capital){g.fillStyle='#d6ccb2';g.fillRect(30,16,6,19);g.fillStyle='#6e6a66';poly(g,[[29,16],[37,16],[33,7]]);g.fill()}
}
// sprite caches (2x resolution)
const SPRITE_SCALE=2,spriteCache=new Map();
function sprite(kind,code,draw,w=64,h=40){
  const k=kind+'|'+code;let c=spriteCache.get(k);if(c)return c;
  c=document.createElement('canvas');c.width=w*SPRITE_SCALE;c.height=h*SPRITE_SCALE;const g=c.getContext('2d');g.scale(SPRITE_SCALE,SPRITE_SCALE);g.lineJoin='round';draw(g);spriteCache.set(k,c);return c;
}
function unitSprite(type,code){
  const sty=STYLE_OF(code),st=STYLES[sty];
  return sprite(type,code,g=>{
    if(type==='inf')drawInfantry(g,st);else if(type==='art')drawArtillery(g,st);else if(type==='bb')drawShip(g,st,code);else if(type==='dd')drawDestroyer(g,st,code);else if(type==='ss')drawSub(g,st,code);else if(type==='ca')drawCruiser(g,st,code);else if(type==='cv')drawCarrier(g,st,code);else if(type==='ftr')drawFighter(g,st,code);else if(type==='bmb')drawBomber(g,st,code);else if(type==='tpt')drawTransport(g,st,code);else if(type==='at')drawAT(g,st);else if(type==='rkt')drawRocket(g,st,code);else if(type==='tht')drawTank(g,st,bigTankSpec(st.ht));else if(type==='chute')drawParatrooper(g,st);else if(type==='para')drawInfantry(g,st);else drawTank(g,st,st[type]);
  });
}
function flagSprite(code){return sprite('flag',code,g=>drawFlag(g,code,0,0,24,16),24,16)}

// ---- unit badge emblems (WC4-style round badges)
function drawBadgeEmblem(g,code,cx,cy,r){
  const sty=STYLE_OF(code);
  g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();
  const ring=(cols)=>cols.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.arc(cx,cy,r*(1-i/cols.length),0,7);g.fill()});
  switch(sty){
    case'GER':g.fillStyle='#f2f2ee';g.fillRect(cx-r,cy-r,r*2,r*2);g.fillStyle='#111';g.fillRect(cx-r*.75,cy-r*.2,r*1.5,r*.4);g.fillRect(cx-r*.2,cy-r*.75,r*.4,r*1.5);break;
    case'SOV':g.fillStyle='#c4161c';g.fillRect(cx-r,cy-r,r*2,r*2);starAt(g,cx,cy+r*.05,r*.72,'#ffd23a');break;
    case'USA':g.fillStyle='#22377a';g.fillRect(cx-r,cy-r,r*2,r*2);starAt(g,cx,cy+r*.05,r*.75,'#fff');break;
    case'GBR':ring(['#22377a','#fff','#c8102e']);break;
    case'FRA':ring(['#d52b1e','#fff','#1f3f9a']);break;
    case'ITA':ring(['#ce2b37','#fff','#1f8a4c']);break;
    case'JPN':g.fillStyle='#fff';g.fillRect(cx-r,cy-r,r*2,r*2);g.fillStyle='#bc002d';g.beginPath();g.arc(cx,cy,r*.55,0,7);g.fill();break;
    case'CHN':g.fillStyle='#1d3b8f';g.fillRect(cx-r,cy-r,r*2,r*2);g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r*.45,0,7);g.fill();break;
    case'POL':for(let i=0;i<4;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?'#dc143c':'#fff';g.fillRect(cx-r+i*r/2,cy-r+j*r/2,r/2,r/2)}break;
    default:drawFlag(g,code,cx-r*1.4,cy-r,r*2.8,r*2);
  }
  g.restore();
}
function badgeSprite(code,ringCol){return sprite('badge',code+ringCol,g=>{
  g.fillStyle='rgba(0,0,0,.4)';g.beginPath();g.arc(12.6,12.8,11,0,7);g.fill();
  g.fillStyle=ringCol;g.beginPath();g.arc(12,12,11,0,7);g.fill();
  g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.arc(12,12,11,Math.PI*1.1,Math.PI*1.9);g.lineTo(12,12);g.fill();
  drawBadgeEmblem(g,code,12,12,7.6);
  g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=.8;g.beginPath();g.arc(12,12,7.6,0,7);g.stroke();
},24,24)}
// ---- general portrait medallions: national uniform, cap and rank; the face is a shaded silhouette (no likeness)
const CAPS={GER:{cap:'#5a5f55',band:'#2f3a2e',piping:'#d8b648',uni:'#59604f',tab:'#c8102e'},SOV:{cap:'#55603b',band:'#c4161c',piping:'#c4161c',uni:'#6a6a48',tab:'#c4161c'},
  USA:{cap:'#6b6447',band:'#4a432c',piping:'#d8b648',uni:'#6e6546',tab:'#d8b648'},GBR:{cap:'#7a6a48',band:'#b3262b',piping:'#b3262b',uni:'#7c6c4a',tab:'#b3262b'},
  FRA:{cap:'#2a2f4a',band:'#2a2f4a',piping:'#d8b648',uni:'#5e6650',tab:'#d8b648',kepi:1},JPN:{cap:'#6e6a44',band:'#b3262b',piping:'#e9c23b',uni:'#7a7347',tab:'#b3262b'},
  ITA:{cap:'#5f6650',band:'#4f553f',piping:'#d8b648',uni:'#626a52',tab:'#d8d8d0'},CHN:{cap:'#5a6474',band:'#3f4858',piping:'#d8b648',uni:'#5c6676',tab:'#c8102e'},
  POL:{cap:'#6a6a4c',band:'#4a4a34',piping:'#d8b648',uni:'#6c6a4c',tab:'#d8d8d0',square:1},GEN:{cap:'#6a654a',band:'#4a4632',piping:'#d8b648',uni:'#6c674c',tab:'#b3262b'}};
function drawPortrait(g,code,rank,naval){
  const sty=STYLE_OF(code),C=CAPS[sty]||CAPS.GEN;
  const cap=naval?'#f2efe6':C.cap,band=naval?'#1c2a4a':C.band,uni=naval?'#1c2a4a':C.uni;
  g.save();g.beginPath();g.arc(32,32,30,0,7);g.clip();
  const bg=g.createRadialGradient(32,24,4,32,32,34);bg.addColorStop(0,shade(fcol(code),40));bg.addColorStop(1,shade(fcol(code),-60));g.fillStyle=bg;g.fillRect(0,0,64,64);
  // shoulders & tunic
  g.fillStyle=uni;g.beginPath();g.moveTo(4,64);g.quadraticCurveTo(8,44,24,41);g.lineTo(40,41);g.quadraticCurveTo(56,44,60,64);g.closePath();g.fill();
  g.fillStyle='rgba(0,0,0,.25)';poly(g,[[32,41],[26,64],[38,64]]);g.fill();
  g.fillStyle=naval?'#f2efe6':'#d8d2c0';poly(g,[[27,41],[32,50],[37,41]]);g.fill();
  g.fillStyle='#2a2a2a';poly(g,[[30.5,43],[32,50],[33.5,43]]);g.fill();
  g.fillStyle=C.tab;g.fillRect(19,44,7,4);g.fillRect(38,44,7,4);
  for(let i=0;i<Math.min(5,rank);i++)starAt(g,13+i*2.2-(rank-1)*.4,52+i%2,1.5,'#f0cf5a'),starAt(g,51-i*2.2+(rank-1)*.4,52+i%2,1.5,'#f0cf5a');
  g.fillStyle=shade(uni,-25);g.fillRect(29.5,33,5,9);
  // head: shaded silhouette, no features
  const hg=g.createLinearGradient(22,18,42,42);hg.addColorStop(0,'#5d5a54');hg.addColorStop(1,'#26241f');
  g.fillStyle=hg;g.beginPath();g.ellipse(32,29,8.6,10.6,0,0,7);g.fill();
  g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(32,23,9,4,0,0,7);g.fill();
  // cap
  if(C.kepi&&!naval){g.fillStyle=cap;poly(g,[[23,22],[41,22],[40,10],[24,10]]);g.fill();g.fillStyle='#b3262b';g.fillRect(24,10,16,3);g.fillStyle=C.piping;g.fillRect(23,19,18,2);g.fillStyle='#151515';poly(g,[[22,22],[42,22],[38,25],[24,25]]);g.fill()}
  else if(C.square&&!naval){g.fillStyle=cap;poly(g,[[22,21],[42,21],[45,13],[19,13]]);g.fill();g.fillStyle=band;g.fillRect(22,19,20,3);g.fillStyle='#151515';poly(g,[[21,22],[43,22],[39,25],[25,25]]);g.fill()}
  else{g.fillStyle=cap;g.beginPath();g.moveTo(20,19);g.quadraticCurveTo(22,9,32,9);g.quadraticCurveTo(44,8,46,16);g.lineTo(42,21);g.lineTo(22,21);g.closePath();g.fill();
    g.fillStyle=band;g.fillRect(22,18,20,3.4);g.fillStyle=C.piping;g.fillRect(22,17.6,20,.8);
    g.fillStyle='#151515';poly(g,[[21,21],[43,21],[39,25],[25,25]]);g.fill();
    g.fillStyle=naval?'#d8b648':C.piping;g.beginPath();g.arc(32,15,2,0,7);g.fill()}
  g.restore();
  g.lineWidth=3;g.strokeStyle='#c9a54a';g.beginPath();g.arc(32,32,30,0,7);g.stroke();
  g.lineWidth=1;g.strokeStyle='#5a4510';g.beginPath();g.arc(32,32,31.5,0,7);g.stroke();
}
function portraitSprite(code,rank,naval,id){return sprite('portrait',id,g=>drawPortrait(g,code,rank,naval),64,64)}

