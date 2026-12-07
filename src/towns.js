// ---- realistic towns: 2.5D buildings with lit/shaded faces, regional architecture, growing with level
const TOWN_STYLE={};
for(const k of['GBR','FRA','GER','ITA','POL','SOV','ESP','POR','LOW','DEN','NOR','SWE','FIN','BAL','HUN','ROM','YUG','BUL','GRE','IRL','CHE','ICE','GRL'])TOWN_STYLE[k]='eu';
for(const k of['EGY','MEA','SAU','IRN','AFG','TUR','FNA','LBY','IND'])TOWN_STYLE[k]='me';
for(const k of['CHN','JPN','KOR','MAN','MON','SIA','ICH','TIB'])TOWN_STYLE[k]='as';
for(const k of['USA','CAN','AUS','NZL','SAF'])TOWN_STYLE[k]='am';
for(const k of['MEX','CAM','CAR','AND','BRA','ARG','CHL','PHI'])TOWN_STYLE[k]='la';
for(const k of['FWA','FEA','NGA','BEA','RHO','CON','ANG','MOZ','LBR','MAD','DEI','MAL','IEA'])TOWN_STYLE[k]='tr';
const townStyleOf=rg=>TOWN_STYLE[rg]||'eu';
const DX=.62,DY=-.42; // depth axis (to the back-right)
function box(g,x,y,w,d,h,c){ // x,y = front-bottom-left corner
  const dx=d*DX,dy=d*DY;
  g.fillStyle=shade(c,-38);poly(g,[[x+w,y],[x+w+dx,y+dy],[x+w+dx,y+dy-h],[x+w,y-h]]);g.fill();
  g.fillStyle=c;g.fillRect(x,y-h,w,h);
  g.fillStyle=shade(c,22);poly(g,[[x,y-h],[x+w,y-h],[x+w+dx,y-h+dy],[x+dx,y-h+dy]]);g.fill();
  g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=.35;g.strokeRect(x,y-h,w,h);
}
function windows(g,x,y,w,h,rows,cols,seed,lit){
  const pw=w/(cols*2+1),ph=h/(rows*2+1.2);
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const v=Math.sin((seed+r*7+c*13)*12.9898)*43758.5;const on=lit&&(v-Math.floor(v))<.22;
    g.fillStyle=on?'#ffe7a0':'rgba(40,46,58,.78)';g.fillRect(x+pw*(1+c*2),y-h+ph*(1+r*2),pw*.95,ph*.95)}
}
function gable(g,x,y,w,d,h,roof,rh){ // pitched roof running back along the depth axis
  const dx=d*DX,dy=d*DY,t=y-h;
  g.fillStyle=shade(roof,-30);poly(g,[[x+w/2,t-rh],[x+w/2+dx,t-rh+dy],[x+w+dx+.6,t+dy],[x+w+.6,t]]);g.fill();
  g.fillStyle=roof;poly(g,[[x-.6,t],[x+w/2,t-rh],[x+w/2+dx,t-rh+dy],[x+dx-.6,t+dy]]);g.fill();
  g.fillStyle=shade(roof,25);poly(g,[[x-.6,t],[x+w+.6,t],[x+w/2,t-rh]]);g.fill();
  g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.35;poly(g,[[x-.6,t],[x+w+.6,t],[x+w/2,t-rh]]);g.stroke();
}
function house(g,x,y,w,d,h,wall,roof,seed){box(g,x,y,w,d,h,wall);windows(g,x,y,w,h*.92,Math.max(1,Math.round(h/4)),Math.max(1,Math.round(w/3.4)),seed,false);
  g.fillStyle='#4a3a2a';g.fillRect(x+w*.42,y-2.4,w*.18,2.4);gable(g,x,y,w,d,h,roof,Math.min(w*.55,5))}
function chimney(g,x,y,h,smoke){g.fillStyle='#7a4a38';g.fillRect(x,y-h,2.2,h);g.fillStyle='#5a3426';g.fillRect(x-.3,y-h,2.8,1);
  if(smoke){g.fillStyle='rgba(120,120,115,.45)';for(let i=0;i<3;i++){g.beginPath();g.arc(x+1+i*2.2,y-h-2-i*2.6,1.6+i*.8,0,7);g.fill()}}}
function dome(g,cx,y,r,c){g.fillStyle=c;g.beginPath();g.arc(cx,y,r,Math.PI,0);g.fill();g.fillStyle=shade(c,30);g.beginPath();g.arc(cx-r*.3,y-r*.35,r*.42,0,7);g.fill();
  g.fillStyle=shade(c,-40);g.fillRect(cx-.5,y-r-2.6,1,2.8);g.beginPath();g.arc(cx,y-r-2.8,.9,0,7);g.fill()}
function spire(g,x,y,w,h,sh,wall,roof){box(g,x,y,w,w*.8,h,wall);windows(g,x,y,w,h*.6,2,1,3,false);const t=y-h,dx=w*.8*DX,dy=w*.8*DY;
  g.fillStyle=shade(roof,-25);poly(g,[[x+w,t],[x+w+dx,t+dy],[x+w/2+dx/2,t-sh]]);g.fill();g.fillStyle=roof;poly(g,[[x,t],[x+w,t],[x+w/2+dx/2,t-sh]]);g.fill()}
function tree(g,x,y,s,palm){
  if(palm){g.strokeStyle='#6a5032';g.lineWidth=.9;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+1,y-s*1.2,x+.5,y-s*2.2);g.stroke();
    g.strokeStyle='#4f7a32';g.lineWidth=1.1;for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.75;g.beginPath();g.moveTo(x+.5,y-s*2.2);g.quadraticCurveTo(x+.5+Math.cos(a)*s,y-s*2.2+Math.sin(a)*s*.6-1,x+.5+Math.cos(a)*s*1.5,y-s*2.2+Math.sin(a)*s*.9+1.4);g.stroke()}return}
  g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(x+1,y,s*.9,s*.35,0,0,7);g.fill();
  g.fillStyle='#4e6b34';g.beginPath();g.arc(x,y-s*.9,s,0,7);g.fill();g.fillStyle='#6b8a45';g.beginPath();g.arc(x-s*.3,y-s*1.2,s*.55,0,7);g.fill()}
function pagodaRoof(g,x,y,w,d,c,rh){const dx=d*DX,dy=d*DY;
  g.fillStyle=shade(c,-25);poly(g,[[x+w+2,y+1],[x+w+dx+2,y+dy+1],[x+w*.5+dx,y-rh+dy],[x+w*.5,y-rh]]);g.fill();
  g.fillStyle=c;g.beginPath();g.moveTo(x-2.5,y-1.2);g.quadraticCurveTo(x+w*.2,y+.4,x+w*.5,y-rh);g.quadraticCurveTo(x+w*.8,y+.4,x+w+2.5,y-1.2);g.lineTo(x+w+1,y+.6);g.lineTo(x-1,y+.6);g.closePath();g.fill();
  g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=.35;g.stroke()}
function skyscraper(g,x,y,w,d,h,c,seed){box(g,x,y,w,d,h,c);windows(g,x,y,w,h,Math.floor(h/3),Math.max(2,Math.floor(w/2.6)),seed,true);
  box(g,x+w*.2,y-h,w*.6,d*.6,h*.18,shade(c,8));g.fillStyle='#555';g.fillRect(x+w*.48,y-h*1.18-4,.8,4)}
function plaza(g,tier,style){
  const sand=style==='me',rx=tier===1?22:tier===2?28:32,ry=rx*.32;
  g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(36,44,rx+2,ry+2,0,0,7);g.fill();
  g.fillStyle=sand?'#b89c6c':'#7f7a68';g.beginPath();g.ellipse(36,42.5,rx+1,ry+1,0,0,7);g.fill();
  g.fillStyle=sand?'#dcc596':style==='tr'?'#a99a6e':'#b7b09a';g.beginPath();g.ellipse(36,41.6,rx,ry,0,0,7);g.fill();
  g.strokeStyle=sand?'#efe0b8':'#d4cdb6';g.lineWidth=1.3;g.beginPath();g.moveTo(36-rx*.85,41.6+ry*.25);g.lineTo(36+rx*.85,41.6-ry*.25);g.moveTo(36-rx*.3,41.6-ry*.8);g.lineTo(36+rx*.25,41.6+ry*.85);g.stroke();
}
function drawTownV2(g,tier,capital,style){
  plaza(g,tier,style);
  const big=tier+(capital?1:0); // 1..4
  const P={
    eu:{walls:['#e6dcc4','#d9c7a2','#cfc2ae','#e8d8b8','#c9b493'],roofs:['#a4462f','#8e3b2a','#5f6670','#b8553a','#6e5a48']},
    la:{walls:['#e8c9a0','#f0e0c0','#d8a890','#c8d8c0','#e8b8a0'],roofs:['#b0583a','#a4462f','#c0683e','#9a4a30','#b8553a']},
    me:{walls:['#efe6cf','#e6d6b2','#f4ecd8','#dcc8a0','#ece0c4'],roofs:[]},
    as:{walls:['#d8ccb0','#c9b896','#e0d4b8','#b8a888','#d0c0a0'],roofs:['#3f4a4a','#5a3a30','#46524e','#6a4436','#3a4040']},
    am:{walls:['#cfc6b4','#b8b0a0','#d8d0bc','#a8a49a','#c4b8a0'],roofs:['#6a5a4a','#5a5048','#7a6450','#4f4a46','#8a5a40']},
    tr:{walls:['#efe6cf','#e0d0a8','#d8c49a','#f0e4c8','#cdb88c'],roofs:['#8a6a3a','#a4462f','#7a5a30','#9a7a48','#b8553a']}}[style];
  const W=P.walls,Rf=P.roofs;
  const trees=(list,palm)=>list.forEach(([x,y,s])=>tree(g,x,y,s,palm));
  const palm=style==='me'||style==='tr';
  // back row first, then front row (painter's order)
  if(style==='eu'||style==='la'){
    trees([[12,38,2.6],[60,37,2.4]],false);
    house(g,14,37,8,6,7,W[1],Rf[0],1);house(g,40,36,9,6,8,W[2],Rf[2],2);
    if(big>=2){spire(g,27,34,5,13,9,W[0],Rf[2]);house(g,48,38,7,5,6,W[3],Rf[3],4)}
    if(big>=3&&style==='eu'){box(g,52,40,9,6,6,'#9a8a78');for(let i=0;i<3;i++){g.fillStyle='#6a5a4a';poly(g,[[52+i*3,34],[55+i*3,34],[55+i*3,32]]);g.fill()}chimney(g,58,34,10,true)}
    if(big>=3&&style==='la'){box(g,26,36,13,7,11,'#f0e6d0');windows(g,26,36,13,9,2,3,7,false);spire(g,25,25,4,6,5,'#f0e6d0','#c0683e');spire(g,36,25,4,6,5,'#f0e6d0','#c0683e')}
    house(g,20,43,9,6,8,W[0],Rf[1],5);house(g,32,44,8,6,7,W[3],Rf[0],6);
    if(big>=2)house(g,43,44,10,6,9,W[4],Rf[3],7);
    if(big>=3)house(g,9,44,8,5,6,W[2],Rf[4],8);
    chimney(g,25,35,4,false);
    if(capital&&style==='eu'){box(g,25,46,20,8,10,'#ece4cc');for(let i=0;i<6;i++){g.fillStyle='#fff';g.fillRect(26.4+i*3.2,38,1.2,7)}g.fillStyle='#d8ceb4';poly(g,[[25,36],[45,36],[35,32.5]]);g.fill();dome(g,35+3,31,5,'#7f9aa0')}
    if(capital&&style==='la'){box(g,27,47,16,7,9,'#f4ecd8');dome(g,35+2,37,4.5,'#c0683e')}
  }else if(style==='me'){
    trees([[10,38,2.4],[61,38,2.4]],true);
    box(g,15,36,9,7,6,W[1]);box(g,40,35,10,7,7,W[2]);
    if(big>=2){dome(g,33,33,5,'#dcc8a0');box(g,28,37,10,7,4,W[0]);g.fillStyle='#e6d6b2';g.fillRect(49,20,2.4,16);dome(g,50.2,20,1.6,'#3f8a8a')}
    box(g,20,43,10,6,6,W[0]);windows(g,20,43,10,5,1,2,3,false);box(g,33,44,9,6,5,W[3]);windows(g,33,44,9,4,1,2,5,false);
    if(big>=2)box(g,44,44,9,6,7,W[4]);if(big>=3){box(g,8,44,8,5,5,W[1]);g.fillStyle='#e6d6b2';g.fillRect(14,24,2.2,15);dome(g,15.1,24,1.5,'#3f8a8a')}
    if(capital){box(g,26,47,18,8,8,'#f4ecd8');dome(g,37,39,7,'#3f8a8a');g.fillStyle='#f4ecd8';g.fillRect(24,26,2.4,14);g.fillRect(45,26,2.4,14);dome(g,25.2,26,1.6,'#3f8a8a');dome(g,46.2,26,1.6,'#3f8a8a')}
  }else if(style==='as'){
    trees([[11,38,2.6],[60,38,2.4]],false);
    box(g,15,37,9,6,5,W[1]);pagodaRoof(g,15,32,9,6,Rf[0],3);box(g,40,36,10,6,6,W[2]);pagodaRoof(g,40,30,10,6,Rf[1],3.4);
    if(big>=2){box(g,29,36,7,6,6,'#b24a3a');pagodaRoof(g,29,30,7,6,Rf[2],2.4);box(g,30,30,5,4,4,'#b24a3a');pagodaRoof(g,30,26,5,4,Rf[2],2.2);box(g,31,26,3,3,3,'#b24a3a');pagodaRoof(g,31,23,3,3,Rf[2],2)}
    box(g,20,43,10,6,5,W[0]);pagodaRoof(g,20,38,10,6,Rf[3],3);box(g,34,44,9,6,5,W[3]);pagodaRoof(g,34,39,9,6,Rf[4],3);
    if(big>=3){box(g,46,44,8,6,9,'#a8a090');windows(g,46,44,8,8,2,2,9,false);box(g,8,44,8,5,5,W[2]);pagodaRoof(g,8,39,8,5,Rf[1],2.6)}
    if(capital){box(g,24,47,20,8,6,'#b24a3a');pagodaRoof(g,24,41,20,8,'#c8a040',4.5);box(g,29,37,10,5,4,'#b24a3a');pagodaRoof(g,29,33,10,5,'#c8a040',3.4)}
  }else if(style==='am'){
    trees([[10,38,2.6],[61,38,2.4]],false);
    house(g,14,37,8,6,6,W[0],Rf[0],1);
    if(big>=2){skyscraper(g,28,35,7,6,18,'#a8a49a',3);skyscraper(g,39,36,6,5,13,'#c4b8a0',4)}else house(g,40,36,9,6,7,W[2],Rf[2],2);
    if(big>=3){skyscraper(g,48,38,6,5,22,'#8e949c',5);skyscraper(g,21,38,6,5,15,'#b8b0a0',6)}
    box(g,20,43,10,6,6,W[1]);windows(g,20,43,10,6,1,3,7,true);box(g,34,44,9,6,7,W[3]);windows(g,34,44,9,7,2,2,8,true);
    if(big>=2)house(g,45,44,9,6,6,W[4],Rf[3],9);
    if(capital){box(g,25,47,20,8,8,'#f4f2ea');for(let i=0;i<6;i++){g.fillStyle='#fff';g.fillRect(26.4+i*3.2,40,1.2,6)}dome(g,37,38,6,'#f4f2ea');g.fillStyle='#e8e4d8';g.fillRect(36.4,29,1.4,3)}
  }else{ // tropical
    trees([[10,38,2.4],[61,37,2.6],[24,36,2]],true);
    box(g,14,37,8,6,5,W[0]);gable(g,14,37,8,6,5,Rf[0],3);box(g,40,36,10,7,7,W[2]);gable(g,40,36,10,7,7,Rf[1],3.4);
    if(big>=2){box(g,28,36,10,7,8,'#f0e8d4');windows(g,28,36,10,7,2,3,4,false);gable(g,28,36,10,7,8,'#8e3b2a',3)}
    // thatched huts in front
    for(const[x,y]of[[19,44],[33,45]]){g.fillStyle='#b89a6a';g.fillRect(x,y-4,6,4);g.fillStyle='#8a6a3a';g.beginPath();g.moveTo(x-1.5,y-4);g.lineTo(x+3,y-9);g.lineTo(x+7.5,y-4);g.closePath();g.fill()}
    if(big>=2)house(g,44,44,9,6,6,W[3],Rf[2],8);
    if(capital){box(g,25,47,20,8,8,'#f4ecd8');windows(g,25,47,20,7,2,6,5,false);gable(g,25,47,20,8,8,'#a4462f',4)}
  }
}
function townSprite(tier,capital,style){return sprite('town2',tier+(capital?'c':'')+style,g=>drawTownV2(g,tier,capital,style||'eu'),72,52)}
