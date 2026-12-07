// ===== HQ overrides for town & landmark art (loaded after towns.js / landmarks.js) =====
function lin(g,x0,y0,x1,y1,a,b){const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,a);gr.addColorStop(1,b);return gr}
box=function(g,x,y,w,d,h,c){
  const dx=d*DX,dy=d*DY;
  // cast shadow on the ground (sun from the upper left)
  g.fillStyle='rgba(30,24,14,.22)';poly(g,[[x+w,y],[x+w+dx,y+dy],[x+w+dx+h*.32,y+dy+h*.04],[x+w+h*.32,y+h*.06],[x+w*.6,y+.8]]);g.fill();
  // side
  g.fillStyle=lin(g,0,y-h,0,y,shade(c,-34),shade(c,-52));poly(g,[[x+w,y],[x+w+dx,y+dy],[x+w+dx,y+dy-h],[x+w,y-h]]);g.fill();
  // front
  g.fillStyle=lin(g,0,y-h,0,y,shade(c,10),shade(c,-12));g.fillRect(x,y-h,w,h);
  // masonry texture
  g.strokeStyle='rgba(0,0,0,.07)';g.lineWidth=.18;g.beginPath();for(let yy=y-1.1;yy>y-h;yy-=1.1){g.moveTo(x,yy);g.lineTo(x+w,yy);g.moveTo(x+w,yy);g.lineTo(x+w+dx,yy+dy)}g.stroke();
  // top
  g.fillStyle=shade(c,26);poly(g,[[x,y-h],[x+w,y-h],[x+w+dx,y-h+dy],[x+dx,y-h+dy]]);g.fill();
  // cornice + plinth + edge light
  if(h>3){g.fillStyle=shade(c,32);g.fillRect(x-.25,y-h,w+.5,.55);g.fillStyle='rgba(0,0,0,.16)';g.fillRect(x,y-h+.55,w,.4);g.fillStyle=shade(c,-24);g.fillRect(x,y-.8,w,.8)}
  g.fillStyle='rgba(255,255,255,.22)';g.fillRect(x,y-h,.35,h);
  g.strokeStyle='rgba(20,14,8,.45)';g.lineWidth=.3;g.beginPath();g.moveTo(x,y);g.lineTo(x,y-h);g.lineTo(x+w,y-h);g.lineTo(x+w,y);g.lineTo(x+w+dx,y+dy);g.lineTo(x+w+dx,y+dy-h);g.lineTo(x+w,y-h);g.stroke();
};
windows=function(g,x,y,w,h,rows,cols,seed,lit){
  const pw=w/(cols*2+1),ph=h/(rows*2+1.2);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const v=Math.sin((seed+r*7+c*13)*12.9898)*43758.5;const on=lit&&(v-Math.floor(v))<.25;
    const wx=x+pw*(1+c*2),wy=y-h+ph*(1+r*2),ww=pw*.95,wh=ph*.95;
    g.fillStyle='rgba(255,250,235,.55)';g.fillRect(wx-.2,wy-.2,ww+.4,wh+.4);
    g.fillStyle=on?lin(g,0,wy,0,wy+wh,'#fff2b8','#e8b850'):lin(g,0,wy,0,wy+wh,'#3a4658','#1e2632');g.fillRect(wx,wy,ww,wh);
    if(!on&&ww>.8){g.fillStyle='rgba(180,210,240,.35)';g.fillRect(wx+ww*.15,wy+wh*.1,ww*.25,wh*.45)}
    if(ww>1.1){g.fillStyle='rgba(255,250,235,.5)';g.fillRect(wx+ww/2-.08,wy,.16,wh)}
    g.fillStyle='rgba(255,255,255,.45)';g.fillRect(wx-.3,wy+wh,ww+.6,.3);
  }
};
gable=function(g,x,y,w,d,h,roof,rh){
  const dx=d*DX,dy=d*DY,t=y-h;
  g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x,t,w,.9); // eave shadow on the wall
  g.fillStyle=lin(g,x+w/2,t-rh,x+w,t,shade(roof,-24),shade(roof,-44));poly(g,[[x+w/2,t-rh],[x+w/2+dx,t-rh+dy],[x+w+dx+.7,t+dy],[x+w+.7,t]]);g.fill();
  g.fillStyle=lin(g,x,t,x+w/2,t-rh,shade(roof,8),shade(roof,-6));poly(g,[[x-.7,t],[x+w/2,t-rh],[x+w/2+dx,t-rh+dy],[x+dx-.7,t+dy]]);g.fill();
  // tile courses
  g.strokeStyle='rgba(0,0,0,.18)';g.lineWidth=.2;g.beginPath();for(let i=1;i<5;i++){const f=i/5;g.moveTo(x-.7+(w/2+.7)*f,t-rh*f);g.lineTo(x-.7+(w/2+.7)*f+dx,t-rh*f+dy)}g.stroke();
  g.fillStyle=lin(g,0,t-rh,0,t,shade(roof,30),shade(roof,10));poly(g,[[x-.7,t],[x+w+.7,t],[x+w/2,t-rh]]);g.fill();
  g.strokeStyle=shade(roof,-50);g.lineWidth=.45;g.beginPath();g.moveTo(x+w/2,t-rh);g.lineTo(x+w/2+dx,t-rh+dy);g.stroke();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.3;poly(g,[[x-.7,t],[x+w+.7,t],[x+w/2,t-rh]]);g.stroke();
  if(w>6){g.fillStyle='#2e3644';g.beginPath();g.arc(x+w/2,t-rh*.4,Math.min(.9,rh*.18),0,7);g.fill()}
};
dome=function(g,cx,y,r,c){
  const gr=g.createRadialGradient(cx-r*.35,y-r*.65,r*.1,cx,y-r*.3,r*1.1);gr.addColorStop(0,shade(c,45));gr.addColorStop(.6,c);gr.addColorStop(1,shade(c,-45));
  g.fillStyle=gr;g.beginPath();g.arc(cx,y,r,Math.PI,0);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.2)';g.lineWidth=.25;for(let i=1;i<6;i++){const a=Math.PI+i*Math.PI/6;g.beginPath();g.moveTo(cx,y-r);g.quadraticCurveTo(cx+Math.cos(a)*r*.9,y+Math.sin(a)*r*.5,cx+Math.cos(a)*r,y);g.stroke()}
  g.fillStyle=shade(c,-30);g.fillRect(cx-r,y-.5,r*2,.9);
  g.fillStyle=shade(c,10);g.fillRect(cx-r*.18,y-r-1.6,r*.36,1.6);g.fillStyle=GOLD;g.fillRect(cx-.3,y-r-3.6,.6,2.2);g.beginPath();g.arc(cx,y-r-3.8,.6,0,7);g.fill();
};
tree=function(g,x,y,s,palm){
  if(palm){g.strokeStyle='#6a5032';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+1,y-s*1.2,x+.5,y-s*2.2);g.stroke();
    for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.66;g.strokeStyle=i%2?'#4f7a32':'#6a9a42';g.lineWidth=1.1;g.beginPath();g.moveTo(x+.5,y-s*2.2);g.quadraticCurveTo(x+.5+Math.cos(a)*s,y-s*2.2+Math.sin(a)*s*.6-1,x+.5+Math.cos(a)*s*1.6,y-s*2.2+Math.sin(a)*s*.9+1.6);g.stroke()}return}
  g.fillStyle='rgba(20,30,10,.25)';g.beginPath();g.ellipse(x+s*.5,y+.2,s*1.1,s*.4,0,0,7);g.fill();
  g.fillStyle='#5a4028';g.fillRect(x-.3,y-s*.8,.6,s*.8);
  for(const[ox,oy,r,c]of[[0,-1.05,1,'#3e5a2a'],[-.35,-1.25,.72,'#4e6e34'],[.3,-1.3,.62,'#5e8240'],[-.15,-1.55,.42,'#7a9e52']]){g.fillStyle=c;g.beginPath();g.arc(x+ox*s,y+oy*s,r*s,0,7);g.fill()}
};
plaza=function(g,tier,style){
  const sand=style==='me',rx=tier===1?24:tier===2?29:33,ry=rx*.34,cx=36,cy=42;
  g.fillStyle='rgba(0,0,0,.28)';g.beginPath();g.ellipse(cx+1,cy+2.6,rx+3,ry+2.4,0,0,7);g.fill();
  g.fillStyle=sand?'#a88c5c':'#6f6a58';g.beginPath();g.ellipse(cx,cy+1.4,rx+2,ry+1.6,0,0,7);g.fill();
  g.fillStyle=sand?'#c8b080':style==='tr'?'#7a9a4a':'#6e8a48';g.beginPath();g.ellipse(cx,cy,rx+1.4,ry+1,0,0,7);g.fill(); // verge
  const pv=g.createRadialGradient(cx-rx*.3,cy-ry*.6,2,cx,cy,rx);pv.addColorStop(0,sand?'#efe0b8':'#d6cfba');pv.addColorStop(1,sand?'#d8c090':'#aea690');
  g.fillStyle=pv;g.beginPath();g.ellipse(cx,cy-.2,rx-.6,ry-.5,0,0,7);g.fill();
  g.save();g.beginPath();g.ellipse(cx,cy-.2,rx-.6,ry-.5,0,0,7);g.clip();
  g.strokeStyle='rgba(0,0,0,.06)';g.lineWidth=.2;g.beginPath();for(let i=-40;i<40;i+=1.6){g.moveTo(cx+i,cy-ry);g.lineTo(cx+i+ry*1.6,cy+ry)}g.stroke();
  g.strokeStyle=sand?'rgba(140,110,60,.55)':'rgba(70,66,58,.5)';g.lineWidth=2.2;g.beginPath();g.moveTo(cx-rx,cy+ry*.3);g.lineTo(cx+rx,cy-ry*.3);g.moveTo(cx-rx*.35,cy-ry);g.lineTo(cx+rx*.3,cy+ry);g.stroke();
  g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=.25;g.setLineDash([.8,.8]);g.beginPath();g.moveTo(cx-rx,cy+ry*.3);g.lineTo(cx+rx,cy-ry*.3);g.stroke();g.setLineDash([]);
  g.restore();
  for(const[a,b]of[[-.7,.2],[.75,-.25],[-.15,.85]]){const lx=cx+rx*a,ly=cy+ry*b;g.fillStyle='#2a2a2a';g.fillRect(lx-.15,ly-2.6,.3,2.6);g.fillStyle='#ffe9a0';g.beginPath();g.arc(lx,ly-2.7,.45,0,7);g.fill()}
};
// higher-resolution, drop-shadowed sprites for towns & landmarks
function spriteHQ(kind,code,draw,w,h){
  const k=kind+'|'+code;let c=spriteCache.get(k);if(c)return c;
  const S=4,a=document.createElement('canvas');a.width=w*S;a.height=h*S;const g=a.getContext('2d');g.scale(S,S);g.lineJoin='round';draw(g);
  c=document.createElement('canvas');c.width=a.width;c.height=a.height;const g2=c.getContext('2d');
  g2.shadowColor='rgba(10,6,2,.5)';g2.shadowBlur=5*S;g2.shadowOffsetY=1.2*S;g2.drawImage(a,0,0);g2.shadowColor='transparent';
  spriteCache.set(k,c);return c;
}
townSprite=function(tier,capital,style){return spriteHQ('town3',tier+(capital?'c':'')+style,g=>drawTownV2(g,tier,capital,style||'eu'),72,52)};
landmarkSprite=function(city,style){return spriteHQ('lm2',city.name,g=>landmarkTown(g,city,style),72,52)};
// ---- extra detail for the headline landmarks
function lancets(g,x,y,w,h,n,col){const sw=w/n;for(let i=0;i<n;i++){const wx=x+sw*i+sw*.3,ww=sw*.4;g.fillStyle=col;g.fillRect(wx,y-h,ww,h);g.beginPath();g.moveTo(wx,y-h);g.lineTo(wx+ww/2,y-h-ww*.9);g.lineTo(wx+ww,y-h);g.fill()}}
function buttresses(g,x,y,w,h,n,c){for(let i=0;i<=n;i++){const bx=x+w*i/n;g.fillStyle=shade(c,22);g.fillRect(bx-.35,y-h,.7,h);g.fillStyle=shade(c,-30);g.fillRect(bx+.35,y-h,.3,h);tri(g,[bx-.5,y-h],[bx+.5,y-h],[bx,y-h-2.4],shade(c,10))}}
LANDMARKS.London=g=>{
  const SST='#cdb27a';
  // Victoria Tower (left)
  box(g,7,42,7,5,18,SST);buttresses(g,7,42,7,18,3,SST);lancets(g,7.6,30,6,6,3,'#3a3426');pinnacles(g,7,14,24,4,3,shade(SST,-10));
  // Parliament river front
  box(g,14,43,28,6,9,SST);buttresses(g,14,43,28,9,12,SST);lancets(g,14.4,41,27,5,12,'#2e3040');pinnacles(g,14,42,34,13,2.6,shade(SST,-8));
  g.fillStyle='#4f6a7a';g.fillRect(4,43.4,64,2.4);g.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<10;i++)g.fillRect(6+i*6,44.2,3,.3);
  // Elizabeth Tower (Big Ben)
  box(g,43,42,6.4,5,22,SST);buttresses(g,43,42,6.4,22,2,SST);lancets(g,43.6,34,5.4,8,3,'#2e3040');
  box(g,42.6,20,7.2,5.4,5.2,'#d8c08a');
  g.fillStyle='#f6f0d8';g.beginPath();g.arc(46.3,17.2,2.5,0,7);g.fill();g.strokeStyle='#2a2418';g.lineWidth=.35;g.stroke();
  for(let i=0;i<12;i++){const a=i*Math.PI/6;g.beginPath();g.moveTo(46.3+Math.cos(a)*2.1,17.2+Math.sin(a)*2.1);g.lineTo(46.3+Math.cos(a)*2.4,17.2+Math.sin(a)*2.4);g.stroke()}
  g.lineWidth=.4;g.beginPath();g.moveTo(46.3,17.2);g.lineTo(46.3,15.6);g.moveTo(46.3,17.2);g.lineTo(47.5,17.8);g.stroke();
  box(g,43.2,14.6,6,4.6,3,'#d8c08a');arches(g,43.4,14.6,5.6,2.6,3,'#2e3040');
  g.fillStyle=lin(g,43,12,50,4,'#5a6670','#2e3640');poly(g,[[42.8,11.6],[50,11.6],[48.8,7.6],[44,7.6]]);g.fill();
  g.fillStyle='#3a4450';poly(g,[[44,7.6],[48.8,7.6],[46.4,1.2]]);g.fill();g.fillStyle=GOLD;g.fillRect(46.1,-.6,.6,2);
};
LANDMARKS.Paris=g=>{
  for(const[x,w]of[[6,13],[52,13]]){box(g,x,44,w,6,10,'#ece0c4');windows(g,x,44,w,8.6,3,4,x,false);
    g.fillStyle=lin(g,0,30,0,34,'#7a8088','#545a62');poly(g,[[x-.6,34],[x+w+.6,34],[x+w-1.2,30.6],[x+1.2,30.6]]);g.fill();for(let i=0;i<3;i++){g.fillStyle='#e8e0d0';g.fillRect(x+2+i*4,31.4,1.4,1.6)}}
  const IRON='#5a4430';g.strokeStyle=IRON;g.lineJoin='miter';
  const leg=(s)=>{g.lineWidth=1.3;g.beginPath();g.moveTo(35+s*12,44);g.quadraticCurveTo(35+s*6,32,35+s*.9,6);g.stroke();g.lineWidth=.9;g.beginPath();g.moveTo(35+s*8,44);g.quadraticCurveTo(35+s*4.2,33,35+s*.6,8);g.stroke()};
  leg(-1);leg(1);
  g.lineWidth=.3;g.beginPath();for(let y=43;y>9;y-=1.7){const t=(44-y)/36,o=12*(1-t)**1.8+.9,o2=12*(1-(t+.047))**1.8+.9;g.moveTo(35-o,y);g.lineTo(35-o2*.3,y-1.7);g.moveTo(35+o,y);g.lineTo(35+o2*.3,y-1.7);g.moveTo(35-o*.35,y);g.lineTo(35-o2,y-1.7);g.moveTo(35+o*.35,y);g.lineTo(35+o2,y-1.7)}g.stroke();
  g.lineWidth=1;g.beginPath();g.arc(35,44,6.4,Math.PI,0);g.stroke();
  g.fillStyle=IRON;g.fillRect(26.6,33,16.8,1.8);g.fillStyle='rgba(255,230,170,.35)';g.fillRect(26.6,33,16.8,.5);
  g.fillStyle=IRON;g.fillRect(30.6,22,8.8,1.4);g.fillRect(33.6,8.4,2.8,2.2);g.fillRect(34.6,2,.8,6.6);g.lineJoin='round';
};
LANDMARKS.Berlin=g=>{
  house(g,6,42,10,6,9,'#d9c7a2','#5f6670',2);house(g,54,42,10,6,9,'#e6dcc4','#a4462f',3);
  const SAND2='#e6dcc6';box(g,18,45,34,6,3,SAND2);
  for(let i=0;i<6;i++){const cx=19.6+i*5.9;g.fillStyle=lin(g,cx,0,cx+2.6,0,'#fbf6ea','#cfc4ac');g.fillRect(cx,31.6,2.6,10.6);
    g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=.15;g.beginPath();for(let j=1;j<4;j++){g.moveTo(cx+j*.65,31.6);g.lineTo(cx+j*.65,42.2)}g.stroke();g.fillStyle=SAND2;g.fillRect(cx-.3,31.2,3.2,.8);g.fillRect(cx-.3,41.8,3.2,.8)}
  box(g,18,31.4,34,6,5,SAND2);g.fillStyle='rgba(0,0,0,.12)';for(let i=0;i<12;i++)g.fillRect(19+i*2.8,27.6,1.6,2);
  box(g,28,26.4,14,4,3.4,SAND2);
  g.fillStyle='#3e6a52';g.fillRect(30.6,21.4,8.8,3.4);for(let i=0;i<4;i++){g.beginPath();g.moveTo(31.2+i*2.2,21.6);g.lineTo(31.6+i*2.2,18.6);g.lineTo(32.6+i*2.2,18);g.lineTo(32.4+i*2.2,21.6);g.fill()}
  g.fillRect(34.4,15.6,1.2,4);g.beginPath();g.arc(35,15.2,1.1,0,7);g.fill();
};
LANDMARKS.Moscow=g=>{
  const R='#b03a2e';g.fillStyle=lin(g,0,35,0,43,'#c04a3a','#8a2a20');g.fillRect(4,35.6,62,7.4);for(let i=0;i<21;i++){g.fillStyle='#a8382c';poly(g,[[4+i*3,35.6],[5.8+i*3,35.6],[5.8+i*3,34.2],[4.9+i*3,33.4],[4+i*3,34.2]]);g.fill()}
  g.strokeStyle='rgba(0,0,0,.12)';g.lineWidth=.2;g.beginPath();for(let y=37;y<43;y+=1){g.moveTo(4,y);g.lineTo(66,y)}g.stroke();
  box(g,10,40,8,5,16,R);box(g,10.8,24,6.4,4.4,6,R);lancets(g,11.2,36,7,4,3,'#2e2420');
  g.fillStyle='#f6f0d8';g.beginPath();g.arc(14,28.6,1.9,0,7);g.fill();g.strokeStyle='#2a2418';g.lineWidth=.3;g.stroke();
  g.fillStyle=lin(g,10,18,18,10,'#4f8a5e','#2a5a3a');poly(g,[[10.4,18],[17.6,18],[14,6]]);g.fill();starAt(g,14,4.6,1.9,'#e8402a');
  box(g,34,41,24,6,9,'#c8a070');lancets(g,34.6,39,23,4,8,'#5a3a28');
  const ON=(cx,y,r,a,b)=>{g.fillStyle=shade(a,-20);g.fillRect(cx-r*.7,y,r*1.4,3.2);g.save();g.beginPath();g.moveTo(cx-r,y);g.bezierCurveTo(cx-r*1.35,y-r*1.4,cx-r*.2,y-r*1.6,cx,y-r*2.4);g.bezierCurveTo(cx+r*.2,y-r*1.6,cx+r*1.35,y-r*1.4,cx+r,y);g.closePath();g.fillStyle=a;g.fill();g.clip();
    g.strokeStyle=b;g.lineWidth=r*.32;for(let i=-3;i<4;i++){g.beginPath();g.moveTo(cx+i*r*.55-r,y+1);g.quadraticCurveTo(cx+i*r*.55,y-r*1.2,cx+i*r*.55+r*.4,y-r*2.6);g.stroke()}
    g.fillStyle='rgba(255,255,255,.25)';g.beginPath();g.ellipse(cx-r*.35,y-r*.9,r*.25,r*.6,0,0,7);g.fill();g.restore();g.fillStyle=GOLD;g.fillRect(cx-.25,y-r*2.4-2.4,.5,2.6);g.fillRect(cx-.9,y-r*2.4-1.8,1.8,.4)};
  ON(46,29,5.2,'#d23a2a','#f4d040');ON(37.4,32.4,3.6,'#2f8a5a','#f4f0d0');ON(54.6,32.4,3.6,'#3a5ab0','#f4f0d0');ON(41.6,34.6,2.7,'#e0b030','#2f8a5a');ON(50.4,34.6,2.7,'#2f8a5a','#d23a2a');
};
LANDMARKS.Washington=g=>{
  g.fillStyle=lin(g,58,0,62,0,'#fbf8ee','#cfcab8');poly(g,[[57.6,44],[62.4,44],[60.6,8],[59.4,8]]);g.fill();tri(g,[59.3,8],[60.7,8],[60,5.2],'#e8e4d8');
  tree(g,6,44,2.6,false);tree(g,12,45,2.2,false);
  box(g,10,45,40,7,8,WHITE);for(let i=0;i<12;i++){g.fillStyle=lin(g,11+i*3.3,0,12.4+i*3.3,0,'#ffffff','#d8d4c8');g.fillRect(11+i*3.3,38,1.3,6.4)}
  box(g,21,37,18,6,5.2,WHITE);g.fillStyle='#e8e4d8';poly(g,[[21,31.8],[39,31.8],[30,28.6]]);g.fill();
  g.fillStyle=WHITE;g.fillRect(24.6,22,10.8,7);for(let i=0;i<8;i++){g.fillStyle=i%2?'#fff':'#d8d4c8';g.fillRect(24.9+i*1.32,22.6,.7,6)}
  g.fillStyle='#ece8dc';g.fillRect(24.2,21,11.6,1.2);dome(g,30,21,6.6,'#f4f2ea');g.fillStyle='#e8e4d8';g.fillRect(29.2,9.4,1.6,3.6);g.fillStyle='#bfb8a4';g.fillRect(29.6,7.6,.8,2);
};
LANDMARKS.Sydney=g=>{
  g.fillStyle=lin(g,0,40,0,46,'#5f8a9a','#3f6a7a');g.fillRect(4,40,64,5.4);g.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<9;i++)g.fillRect(6+i*7,42.6,3.4,.3);
  const ay=t=>(1-t)**2*41+2*t*(1-t)*4+t*t*41; // arch: quadratic from (16,41) via (36,4) to (56,41)
  g.strokeStyle='#5e646c';g.lineWidth=1.7;g.beginPath();g.moveTo(16,41);g.quadraticCurveTo(36,4,56,41);g.stroke();
  g.lineWidth=1;g.beginPath();g.moveTo(17.5,41);g.quadraticCurveTo(36,10,54.5,41);g.stroke();
  g.lineWidth=.35;g.beginPath();for(let i=1;i<20;i++){const t=i/20,x=16+40*t,y=ay(t);if(y<33){g.moveTo(x,y);g.lineTo(x,33.4)}}g.stroke();
  g.beginPath();for(let i=0;i<20;i++){const t=i/20,t2=(i+1)/20;g.moveTo(16+40*t,ay(t)+1.6);g.lineTo(16+40*t2,ay(t2)+3.2)}g.stroke();
  g.fillStyle='#5e646c';g.fillRect(6,33.2,60,1.8);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(6,33.2,60,.4);
  for(const x of[11,55])box(g,x,41,6,4,14,'#d4c8a8');
  house(g,0,45,6,4,5,'#e0d4b8','#a4462f',2);skyscraper(g,62,45,6,4,12,'#b8b0a0',5);
};
LANDMARKS.Beijing=g=>{
  tree(g,8,44,2.6,false);tree(g,62,44,2.6,false);
  box(g,14,46,42,8,2.4,WHITE);box(g,18,43.4,34,7,2.4,WHITE);box(g,22,40.8,26,6,2.4,WHITE);
  for(let i=0;i<14;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(14.6+i*3,44,.4,2)}
  const tier=(y,rw,wallH,roofH)=>{ // red drum + conical blue roof
    g.fillStyle=lin(g,35-rw*.7,0,35+rw*.7,0,'#d05a40','#8a2a1e');g.fillRect(35-rw*.7,y-wallH,rw*1.4,wallH);
    g.fillStyle='rgba(255,230,160,.35)';for(let i=0;i<6;i++)g.fillRect(35-rw*.7+.4+i*rw*.23,y-wallH+.4,.25,wallH-.8);
    g.fillStyle=lin(g,35-rw,0,35+rw,0,'#4a74c0','#1e3a78');g.beginPath();g.moveTo(35-rw-1,y-wallH+.4);g.quadraticCurveTo(35-rw*.4,y-wallH-roofH*.4,35,y-wallH-roofH);g.quadraticCurveTo(35+rw*.4,y-wallH-roofH*.4,35+rw+1,y-wallH+.4);g.closePath();g.fill();
    g.fillStyle='#f0d070';g.fillRect(35-rw-1,y-wallH,rw*2+2,.5);};
  tier(40.8,10,4.6,4.2);tier(32,7.4,3.8,3.8);tier(24.4,5,3.4,4.2);
  g.fillStyle=GOLD;g.beginPath();g.arc(35,15.6,1.4,0,7);g.fill();g.fillRect(34.7,12,.6,3);
};
LANDMARKS.Paris=g=>{
  // Champ de Mars lawns and Parisian blocks to the sides
  for(const[x,w]of[[3,11],[58,11]]){box(g,x,44,w,6,9,'#ece0c4');windows(g,x,44,w,7.6,3,3,x,false);
    g.fillStyle=lin(g,0,30,0,35,'#7a8088','#545a62');poly(g,[[x-.6,35],[x+w+.6,35],[x+w-1.2,31.8],[x+1.2,31.8]]);g.fill();for(let i=0;i<2;i++){g.fillStyle='#e8e0d0';g.fillRect(x+2.4+i*4.4,32.6,1.4,1.6)}}
  g.fillStyle='#6e9048';poly(g,[[22,48],[48,48],[45,44],[25,44]]);g.fill();g.fillStyle='#86a858';poly(g,[[27,47.4],[43,47.4],[41.5,45],[28.5,45]]);g.fill();
  for(const x of[23,47,20,50])tree(g,x,45.6,1.7,false);
  const B=44,T=3.4,H=B-T,cx=35;                       // base line, top of cabin
  const hw=t=>.42+8.9*Math.pow(1-t,2.55);              // half-width at height fraction t (Eiffel profile)
  const Y=t=>B-H*t;
  // silhouette: outer profile with the great arch cut out between the legs
  const sil=new Path2D();
  sil.moveTo(cx-hw(0),B);for(let i=1;i<=40;i++){const t=i/40*.9;sil.lineTo(cx-hw(t),Y(t))}
  for(let i=40;i>=0;i--){const t=i/40*.9;sil.lineTo(cx+hw(t),Y(t))}sil.closePath();
  const legW=3.1,archTop=Y(.135);
  sil.moveTo(cx-hw(0)+legW,B);sil.bezierCurveTo(cx-hw(0)+legW+.6,archTop-1.5,cx+hw(0)-legW-.6,archTop-1.5,cx+hw(0)-legW,B);sil.closePath();
  const IRON='#5c4632',IRON2='#7a5f44',HL='#a8865e';
  g.save();g.clip(sil,'evenodd');
  g.fillStyle='rgba(92,70,50,.16)';g.fillRect(20,0,30,46); // faint fill so the lattice reads as one mass
  g.strokeStyle=IRON;g.lineWidth=.22;g.beginPath();
  for(let k=-60;k<60;k+=.95){g.moveTo(cx+k,B);g.lineTo(cx+k+H*.55,T);g.moveTo(cx+k,B);g.lineTo(cx+k-H*.55,T)}g.stroke();
  g.lineWidth=.3;g.beginPath();for(let t=0;t<.9;t+=.045){g.moveTo(cx-hw(t),Y(t));g.lineTo(cx+hw(t),Y(t))}g.stroke();
  g.restore();
  // leg and shaft edges (heavy members) with a lit left flank
  g.lineJoin='round';
  const edge=(s,inner)=>{g.beginPath();for(let i=0;i<=40;i++){const t=i/40*.9;const x=cx+s*(hw(t)-(inner?Math.max(0,legW*(1-t/.2)):0));i?g.lineTo(x,Y(t)):g.moveTo(x,Y(t))}g.stroke()};
  g.strokeStyle=IRON;g.lineWidth=.9;edge(-1,false);edge(1,false);g.lineWidth=.55;edge(-1,true);edge(1,true);
  g.strokeStyle=HL;g.lineWidth=.3;g.beginPath();for(let i=0;i<=30;i++){const t=i/30*.9;const x=cx-hw(t)+.35;i?g.lineTo(x,Y(t)):g.moveTo(x,Y(t))}g.stroke();
  g.strokeStyle=IRON;g.lineWidth=.8;g.beginPath();g.moveTo(cx-hw(0)+legW,B);g.bezierCurveTo(cx-hw(0)+legW+.6,archTop-1.5,cx+hw(0)-legW-.6,archTop-1.5,cx+hw(0)-legW,B);g.stroke();
  // platforms
  const plat=(t,ext,th)=>{const y=Y(t),w=hw(t)+ext;g.fillStyle=IRON;g.fillRect(cx-w,y-th,w*2,th);g.fillStyle=IRON2;g.fillRect(cx-w,y-th,w*2,th*.4);
    g.strokeStyle=IRON;g.lineWidth=.18;g.beginPath();for(let x=cx-w;x<=cx+w;x+=.7){g.moveTo(x,y-th);g.lineTo(x,y-th-.9)}g.moveTo(cx-w,y-th-.9);g.lineTo(cx+w,y-th-.9);g.stroke()};
  plat(.19,1.1,1.5);plat(.39,.8,1.1);
  // top: cabin, lantern, mast
  const yt=Y(.9);g.fillStyle=IRON;g.fillRect(cx-1.1,yt-1.6,2.2,1.8);g.fillStyle=IRON2;g.fillRect(cx-1.1,yt-1.6,2.2,.5);
  g.fillRect(cx-.5,yt-3,1,1.4);g.strokeStyle=IRON;g.lineWidth=.35;g.beginPath();g.moveTo(cx,yt-3);g.lineTo(cx,.4);g.stroke();
  g.fillStyle='#d8c070';g.beginPath();g.arc(cx,yt-2.3,.35,0,7);g.fill();
};
