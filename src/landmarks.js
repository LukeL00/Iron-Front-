// ---- city landmarks (as they stood in 1939), drawn into the town sprite
const STONE='#ddd2b6',SAND='#cdb88a',GOLD='#d8b03a',COPPER='#6f9a8a',BRICK='#b03a2e',WHITE='#f2eee2';
function tri(g,a,b,c,col){g.fillStyle=col;poly(g,[a,b,c]);g.fill()}
function pinnacles(g,x0,x1,y,n,h,col){for(let i=0;i<n;i++){const x=x0+(x1-x0)*i/(n-1);tri(g,[x-1,y],[x+1,y],[x,y-h],col)}}
function arches(g,x,y,w,h,n,col){g.fillStyle=col;const aw=w/(n*2+1);for(let i=0;i<n;i++){const ax=x+aw*(1+2*i);g.fillRect(ax,y-h*.75,aw,h*.75);g.beginPath();g.arc(ax+aw/2,y-h*.75,aw/2,Math.PI,0);g.fill()}}
function onion(g,cx,y,r,col,stripe){g.fillStyle=col;g.beginPath();g.moveTo(cx-r,y);g.bezierCurveTo(cx-r*1.3,y-r*1.4,cx-r*.2,y-r*1.6,cx,y-r*2.4);g.bezierCurveTo(cx+r*.2,y-r*1.6,cx+r*1.3,y-r*1.4,cx+r,y);g.closePath();g.fill();
  if(stripe){g.strokeStyle=stripe;g.lineWidth=.7;g.beginPath();g.moveTo(cx-r*.6,y-r*.2);g.quadraticCurveTo(cx,y-r*1.4,cx+r*.6,y-r*.2);g.stroke()}g.fillStyle=GOLD;g.fillRect(cx-.3,y-r*2.4-2,.6,2)}
const LANDMARKS={
  London:g=>{ // Palace of Westminster + Big Ben
    box(g,14,42,30,6,9,'#c9b07a');for(let i=0;i<7;i++)g.fillStyle='#8a7040',g.fillRect(16+i*4,35,1,6);pinnacles(g,14,44,33,8,3,'#b89a60');
    box(g,44,41,7,6,24,'#c9b07a');g.fillStyle='#f4ecd0';g.beginPath();g.arc(47.5,22,2.6,0,7);g.fill();g.strokeStyle='#3a3020';g.lineWidth=.5;g.stroke();
    g.beginPath();g.moveTo(47.5,22);g.lineTo(47.5,20.4);g.moveTo(47.5,22);g.lineTo(48.7,22.6);g.stroke();
    tri(g,[43.6,17],[51.4,17],[47.5,8],'#5a5a5a');g.fillStyle=GOLD;g.fillRect(47.2,6,.6,2.4);
    box(g,8,40,6,5,14,'#c9b07a');tri(g,[7.6,26],[14.4,26],[11,21],'#5a5a5a');},
  Paris:g=>{ // Eiffel Tower over Haussmann blocks
    for(const[x,w]of[[10,12],[48,13]]){box(g,x,43,w,6,9,'#e8dcc0');windows(g,x,43,w,8,2,3,x,false);g.fillStyle='#6a7078';poly(g,[[x-.5,34],[x+w+.5,34],[x+w-1,31],[x+1,31]]);g.fill()}
    g.strokeStyle='#6a4a32';g.lineWidth=1.2;g.lineJoin='miter';
    g.beginPath();g.moveTo(24,44);g.quadraticCurveTo(31,30,34.6,6);g.moveTo(46,44);g.quadraticCurveTo(39,30,35.4,6);g.stroke();
    g.lineWidth=.6;g.beginPath();for(let y=40;y>10;y-=3.2){const t=(44-y)/38,o=11*(1-t)**1.6+.6;g.moveTo(35-o,y);g.lineTo(35+o,y-3.2);g.moveTo(35+o,y);g.lineTo(35-o,y-3.2)}g.stroke();
    g.fillStyle='#6a4a32';g.fillRect(27,32,16,1.6);g.fillRect(31,21,8,1.4);g.beginPath();g.arc(35,44,6,Math.PI,0);g.lineWidth=1;g.stroke();g.fillRect(34.6,2.5,.8,4);g.lineJoin='round';},
  Berlin:g=>{ // Brandenburg Gate
    house(g,8,42,9,6,8,'#d9c7a2','#5f6670',2);house(g,52,42,9,6,8,'#e6dcc4','#a4462f',3);
    box(g,19,45,32,6,3,'#e4dcc8');for(let i=0;i<6;i++){g.fillStyle='#eee8d8';g.fillRect(20.5+i*5.6,32,2.4,10);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(22.3+i*5.6,32,.6,10)}
    box(g,19,32,32,6,5,'#e4dcc8');box(g,29,27,12,4,3,'#e4dcc8');
    g.fillStyle='#4f7a5c';g.fillRect(31,22,8,3);for(let i=0;i<4;i++)g.fillRect(31.4+i*2,20,1.2,2.4);g.fillRect(34.4,17.5,1.2,3);},
  Rome:g=>{ // Colosseum + St Peter's dome
    box(g,44,40,14,7,8,STONE);dome(g,54,31,7,'#8aa0a0');g.fillStyle=STONE;g.fillRect(53.4,22,1.2,3);
    g.fillStyle='#c9a978';g.beginPath();g.ellipse(28,40,16,5,0,0,7);g.fill();
    g.fillStyle='#d8bc8a';g.beginPath();g.moveTo(12,40);g.lineTo(12,29);g.quadraticCurveTo(28,23,44,29);g.lineTo(44,36);g.quadraticCurveTo(28,42,12,40);g.fill();
    g.fillStyle='#7a6040';for(let r=0;r<3;r++)for(let i=0;i<8;i++){const x=14+i*3.6,y=38-r*3.4-(Math.abs(i-3.5)<2?1:0);g.fillRect(x,y-2.4,1.8,2.4)}
    g.fillStyle='#b89a68';poly(g,[[38,29],[44,29],[44,36],[40,33]]);g.fill();},
  Moscow:g=>{ // Kremlin wall + Spasskaya Tower + St Basil's
    g.fillStyle=BRICK;g.fillRect(6,36,58,7);for(let i=0;i<20;i++){g.fillRect(6+i*3,34.6,1.8,1.6)}g.fillStyle='rgba(0,0,0,.2)';g.fillRect(6,41,58,2);
    box(g,12,40,7,5,20,BRICK);tri(g,[11.4,20],[19.6,20],[15.5,8],'#3f6a4a');starAt(g,15.5,6,2,'#e03a2a');g.fillStyle='#f4ecd0';g.beginPath();g.arc(15.5,26,1.8,0,7);g.fill();
    box(g,34,40,22,6,9,'#c8a070');
    onion(g,45,30,5,'#d23a2a','#f4d040');onion(g,37,33,3.4,'#2f8a5a','#f4d040');onion(g,53,33,3.4,'#3a5ab0','#f4d040');onion(g,41,35,2.6,'#e0b030','#2f8a5a');onion(g,49.5,35,2.6,'#2f8a5a','#d23a2a');},
  Washington:g=>{ // Capitol + Washington Monument
    g.fillStyle=WHITE;poly(g,[[58,44],[62,44],[60.6,8],[59.4,8]]);g.fill();tri(g,[59.3,8],[60.7,8],[60,5.5],'#e8e4d8');g.fillStyle='rgba(0,0,0,.12)';poly(g,[[60,44],[62,44],[60.6,8],[60,8]]);g.fill();
    box(g,10,45,40,7,8,WHITE);for(let i=0;i<10;i++){g.fillStyle='#fff';g.fillRect(11.5+i*3.9,38,1.2,6)}
    box(g,22,37,16,6,5,WHITE);g.fillStyle=WHITE;g.fillRect(25,25,10,7);for(let i=0;i<5;i++){g.fillStyle='rgba(0,0,0,.15)';g.fillRect(25.6+i*2,26,.7,6)}
    dome(g,30,25,6.5,'#f4f2ea');g.fillStyle='#e8e4d8';g.fillRect(29.3,14,1.4,4);g.fillStyle=GOLD;g.fillRect(29.6,12,.8,2);},
  'New York':g=>{ // Empire State, Chrysler, Statue of Liberty
    skyscraper(g,38,42,7,6,22,'#8e949c',3);skyscraper(g,50,43,6,5,16,'#a8a49a',4);
    box(g,24,44,10,7,20,'#b8b4a8');windows(g,24,44,10,20,6,3,9,true);box(g,25.5,24,7,5,8,'#b8b4a8');box(g,27,16,4,3,5,'#b8b4a8');g.fillStyle='#ccc';g.fillRect(28.6,6,.9,6);
    box(g,40,20,4,4,6,'#c8c4b8');tri(g,[39.6,20],[44.4,20],[42,9],'#d8d8d0');
    g.fillStyle='#7a9a8a';g.fillRect(8,40,6,4);g.fillRect(10,30,2.4,10);g.fillRect(12,26,1,6);g.beginPath();g.arc(11.2,29,1.4,0,7);g.fill();g.fillStyle=GOLD;g.beginPath();g.arc(12.5,25.5,1,0,7);g.fill();},
  Tokyo:g=>{ // Japanese castle keep
    box(g,14,44,42,6,4,'#8a8a80');for(let i=0;i<14;i++){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(14+i*3,40,.5,4)}
    box(g,22,40,24,6,7,WHITE);pagodaRoof(g,22,33,24,6,'#3f4a4a',4);box(g,26,30,16,5,6,WHITE);pagodaRoof(g,26,24,16,5,'#3f4a4a',3.6);
    box(g,29,21,10,4,5,WHITE);pagodaRoof(g,29,16,10,4,'#3f4a4a',3.2);g.fillStyle=GOLD;g.fillRect(29,13,1,2);g.fillRect(39,13,1,2);
    tree(g,10,42,2.4,false);tree(g,60,42,2.4,false);},
  Osaka:g=>LANDMARKS.Tokyo(g),
  Cairo:g=>{ // Pyramids + minaret
    g.fillStyle='#d8bc7a';poly(g,[[8,43],[32,43],[20,22]]);g.fill();g.fillStyle='#b89a58';poly(g,[[20,22],[32,43],[26,43]]);g.fill();
    g.fillStyle='#d8bc7a';poly(g,[[26,44],[44,44],[35,28]]);g.fill();g.fillStyle='#b89a58';poly(g,[[35,28],[44,44],[39.5,44]]);g.fill();
    box(g,46,44,10,6,6,'#efe6cf');dome(g,52,38,4,'#dcc8a0');g.fillStyle='#efe6cf';g.fillRect(57,22,2.2,18);dome(g,58.1,22,1.4,'#3f8a8a');tree(g,44,44,2,true);},
  Delhi:g=>{ // India Gate
    box(g,8,43,10,6,6,'#efe6cf');box(g,52,43,10,6,6,'#efe6cf');tree(g,20,43,2.2,true);tree(g,50,43,2.2,true);
    box(g,26,45,18,5,22,'#d8a878');g.fillStyle='#5a4030';g.fillRect(31,30,8,15);g.beginPath();g.arc(35,30,4,Math.PI,0);g.fill();
    box(g,28,23,14,4,3,'#d8a878');dome(g,35,20,3,'#d8a878');},
  Bombay:g=>{ // Gateway of India
    box(g,22,45,26,6,16,'#d8c098');g.fillStyle='#5a4a3a';g.fillRect(31,33,8,12);g.beginPath();g.arc(35,33,4,Math.PI,0);g.fill();
    for(const x of[24,44]){g.fillStyle='#d8c098';g.fillRect(x-1,22,4,8);dome(g,x+1,22,2.2,'#d8c098')}dome(g,35,29,4,'#d8c098');tree(g,14,44,2.2,true);tree(g,56,44,2.2,true);},
  Calcutta:g=>{ // Victoria Memorial
    box(g,14,45,40,7,9,WHITE);for(let i=0;i<8;i++){g.fillStyle='#fff';g.fillRect(16+i*4.8,38,1.2,6)}dome(g,34,30,8,'#f4f2ea');g.fillStyle=GOLD;g.fillRect(33.4,19,1.2,4);
    for(const x of[18,50])dome(g,x,36,3,'#f4f2ea');tree(g,8,44,2.2,true);tree(g,62,44,2.2,true);},
  Beijing:g=>{ // Temple of Heaven
    box(g,16,45,36,7,3,WHITE);box(g,21,42,26,6,3,WHITE);
    g.fillStyle='#b24a3a';g.fillRect(26,30,16,9);g.fillStyle='#2f4f8a';
    for(const[y,w]of[[30,22],[24,16],[18,10]]){g.beginPath();g.ellipse(34,y,w/2,2.4,0,0,7);g.fill();g.beginPath();g.moveTo(34-w/2,y);g.quadraticCurveTo(34,y-5,34+w/2,y);g.fill();g.fillStyle='#b24a3a';if(y>18)g.fillRect(34-w/2+3,y-6,w-6,4);g.fillStyle='#2f4f8a'}
    g.fillStyle=GOLD;g.beginPath();g.arc(34,12.6,1.4,0,7);g.fill();g.fillRect(33.6,9,.8,3);},
  Shanghai:g=>{ // The Bund
    for(const[x,w,h]of[[8,9,12],[18,10,15],[29,12,18],[42,10,13],[53,9,11]]){box(g,x,44,w,6,h,'#d8ccb0');windows(g,x,44,w,h,Math.floor(h/3),3,x,true)}
    box(g,32,26,6,4,6,'#d8ccb0');tri(g,[31.6,20],[38.4,20],[35,14],'#7f9aa0');g.fillStyle='#f4ecd0';g.beginPath();g.arc(35,22.5,1.6,0,7);g.fill();},
  Sydney:g=>{ // Harbour Bridge (1932)
    g.fillStyle='#4f7a8a';g.fillRect(6,40,60,5);
    g.strokeStyle='#6a7078';g.lineWidth=1.6;g.beginPath();g.moveTo(16,40);g.quadraticCurveTo(36,10,56,40);g.stroke();g.lineWidth=.6;
    g.beginPath();for(let i=1;i<10;i++){const x=16+i*4,t=(x-16)/40,yy=40-30*4*t*(1-t)*.83;g.moveTo(x,yy);g.lineTo(x,34)}g.stroke();
    g.fillStyle='#6a7078';g.fillRect(8,33,52,1.6);for(const x of[12,56]){box(g,x-2,40,5,4,12,'#c8bca0')}
    house(g,2,44,6,4,5,'#e0d4b8','#a4462f',2);skyscraper(g,61,44,6,4,12,'#b8b0a0',5);},
  'San Francisco':g=>{ // Golden Gate (1937)
    g.fillStyle='#4f7a8a';g.fillRect(4,40,64,5);const RED='#c0482e';
    for(const x of[20,50]){g.fillStyle=RED;g.fillRect(x-1.6,10,1.4,32);g.fillRect(x+.6,10,1.4,32);g.fillRect(x-1.6,14,3.6,1.2);g.fillRect(x-1.6,22,3.6,1.2);g.fillRect(x-1.6,30,3.6,1.2)}
    g.strokeStyle=RED;g.lineWidth=.8;g.beginPath();g.moveTo(4,30);g.quadraticCurveTo(12,34,20,11);g.quadraticCurveTo(35,38,50,11);g.quadraticCurveTo(58,34,66,30);g.stroke();
    g.fillStyle=RED;g.fillRect(4,33,64,1.6);},
  Chicago:g=>{for(const[x,w,h,c]of[[10,7,16,'#a8a49a'],[19,8,22,'#c4b8a0'],[29,9,26,'#8e949c'],[40,7,19,'#b8b0a0'],[49,8,14,'#a8a49a']])skyscraper(g,x,44,w,6,h,c,x);tri(g,[29,18],[38,18],[33.5,10],'#c4b8a0');},
  'Los Angeles':g=>{house(g,8,43,9,6,6,'#f0e0c0','#b0583a',1);house(g,50,43,10,6,6,'#e8c9a0','#a4462f',2);box(g,28,44,14,7,10,WHITE);box(g,31,34,8,5,14,WHITE);windows(g,31,34,8,14,4,2,3,true);tri(g,[30.6,20],[39.4,20],[35,12],'#e8e4d8');tree(g,22,44,2.4,true);tree(g,46,44,2.4,true);},
  Istanbul:g=>{ // Hagia Sophia
    box(g,18,44,30,8,10,'#d8a888');dome(g,33,30,8,'#9a9aa0');dome(g,24,33,3.6,'#9a9aa0');dome(g,42,33,3.6,'#9a9aa0');
    for(const x of[14,52,19,47]){g.fillStyle='#e8d8c0';g.fillRect(x,x<30&&x>15||x>40&&x<50?18:14,2,x<30&&x>15||x>40&&x<50?26:30);}
    for(const x of[14,52])tri(g,[x-.3,14],[x+2.3,14],[x+1,8],'#7a7a80');for(const x of[19,47])tri(g,[x-.3,18],[x+2.3,18],[x+1,12],'#7a7a80');},
  Athens:g=>{ // Acropolis
    g.fillStyle='#b8a888';poly(g,[[6,45],[64,45],[54,34],[16,34]]);g.fill();g.fillStyle='#9a8a6a';poly(g,[[46,34],[54,34],[64,45],[56,45]]);g.fill();
    box(g,20,34,30,6,2,'#ece4d0');for(let i=0;i<8;i++){g.fillStyle='#f2ecdc';g.fillRect(21+i*3.8,24,2,8);g.fillStyle='rgba(0,0,0,.15)';g.fillRect(22.4+i*3.8,24,.5,8)}
    box(g,20,24,30,6,2.4,'#ece4d0');g.fillStyle='#e4dcc8';poly(g,[[20,21.6],[50,21.6],[35,17]]);g.fill();},
  Jerusalem:g=>{ // Dome of the Rock
    box(g,8,44,12,6,6,'#e6d6b2');box(g,52,44,10,6,7,'#e6d6b2');tree(g,22,44,2,false);
    box(g,24,44,22,6,10,'#3f7aa8');for(let i=0;i<5;i++){g.fillStyle='#e8e0c8';g.fillRect(25+i*4.2,36,2,6)}box(g,28,34,14,4,3,'#3f7aa8');dome(g,35,31,7,GOLD);},
  Amsterdam:g=>{ // canal houses + windmill
    g.fillStyle='#4f7a8a';g.fillRect(6,42,60,3);
    for(let i=0;i<6;i++){const x=10+i*7,h=14+(i%3)*2,c=['#7a3a2a','#5a3a2a','#8a5a3a','#6a4a3a','#7a4a2a','#5a2a20'][i];box(g,x,42,6,4,h,c);windows(g,x,42,6,h,Math.floor(h/3.5),2,i,false);
      g.fillStyle=c;poly(g,[[x,42-h],[x+6,42-h],[x+4.5,42-h-2],[x+4.5,42-h-3.4],[x+1.5,42-h-3.4],[x+1.5,42-h-2]]);g.fill()}
    g.fillStyle='#6a5a48';poly(g,[[56,44],[62,44],[60.5,30],[57.5,30]]);g.fill();g.strokeStyle='#e8dcc0';g.lineWidth=1.4;g.beginPath();g.moveTo(59,30);g.lineTo(52,23);g.moveTo(59,30);g.lineTo(66,37);g.moveTo(59,30);g.lineTo(66,23);g.moveTo(59,30);g.lineTo(52,37);g.stroke();},
  Leningrad:g=>{ // Admiralty spire + Winter Palace
    box(g,8,44,26,7,9,'#7ab0a0');for(let i=0;i<9;i++){g.fillStyle='#f4ecd8';g.fillRect(9.5+i*2.8,37,1,6)}g.fillStyle='#e8e4d8';g.fillRect(8,35,26,1);
    box(g,40,44,20,6,9,'#f0d8a0');box(g,46,35,8,5,6,'#f0d8a0');g.fillStyle=GOLD;poly(g,[[48.6,29],[51.4,29],[50,6]]);g.fill();g.fillStyle='#f0d8a0';g.fillRect(47.6,27,4.8,2);},
  Stalingrad:g=>{ // tractor works
    for(const x of[8,22,36]){box(g,x,44,13,7,8,'#9a8a78');for(let i=0;i<4;i++)tri(g,[x+i*3.2,36],[x+3.2+i*3.2,36],[x+3.2+i*3.2,33],'#6a5a4a')}
    for(const x of[52,58])chimney(g,x,44,26,true);house(g,48,44,6,4,5,'#e6dcc4','#5f6670',4);},
  Madrid:g=>{box(g,10,44,48,8,10,'#f0ead8');windows(g,10,44,48,9,2,12,4,false);for(const x of[10,52])box(g,x,44,6,6,13,'#f0ead8');box(g,28,36,12,6,6,'#f0ead8');dome(g,34,30,4,'#6a7078');g.fillStyle='#6a7078';g.fillRect(10,33,48,1.2);},
  Vienna:g=>{house(g,8,43,9,6,7,'#e6dcc4','#a4462f',1);house(g,52,43,10,6,7,'#d9c7a2','#5f6670',2);box(g,22,44,24,7,10,'#c9b88a');
    g.fillStyle='#3a6a5a';poly(g,[[21,34],[47,34],[43,26],[25,26]]);g.fill();g.strokeStyle='#e0c050';g.lineWidth=.5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(24+i*4.5,33);g.lineTo(27+i*4.5,27);g.stroke()}
    box(g,40,44,6,5,26,'#c9b88a');tri(g,[39.6,18],[46.4,18],[43,3],'#a89870');},
  Prague:g=>{g.fillStyle='#8a9a6a';poly(g,[[6,45],[64,45],[58,36],[12,36]]);g.fill();box(g,12,38,40,6,7,'#e8e0c8');windows(g,12,38,40,6,1,10,2,false);g.fillStyle='#5f6670';g.fillRect(12,30.6,40,1.4);
    for(const x of[40,46]){box(g,x,30,4,3,14,'#7a7468');tri(g,[x-.4,16],[x+4.4,16],[x+2,6],'#3a5a50')}},
  Budapest:g=>{g.fillStyle='#4f7a8a';g.fillRect(4,41,64,4);box(g,10,41,50,7,9,'#f0ead8');pinnacles(g,10,60,32,12,3.2,'#e0d8c0');dome(g,35,30,7,BRICK);g.fillStyle=WHITE;g.fillRect(34.4,18,1.2,6);},
  Warsaw:g=>{house(g,8,43,8,6,8,'#e8c090','#a4462f',1);house(g,50,43,8,6,8,'#d8b080','#a4462f',2);box(g,20,44,26,7,9,'#d8885a');windows(g,20,44,26,8,2,6,3,false);
    box(g,30,35,6,5,9,'#d8885a');g.fillStyle='#3a5a50';onion(g,33,26,3,'#3a5a50');g.fillStyle='#c8c0a8';g.fillRect(14,24,1.6,19);g.fillStyle=GOLD;g.beginPath();g.arc(14.8,23,1.4,0,7);g.fill();},
  Rio:g=>{g.fillStyle='#5f8a4a';poly(g,[[4,45],[66,45],[44,22],[38,8],[32,20]]);g.fill();g.fillStyle='#4a7038';poly(g,[[38,8],[44,22],[66,45],[50,45]]);g.fill();
    g.fillStyle='#f2eee2';g.fillRect(37.3,2,1.6,7);g.fillRect(34,3.6,8,1.2);g.fillRect(36.8,8.6,2.6,1.2);house(g,6,45,8,5,5,'#e8c9a0','#b0583a',3);house(g,54,45,8,5,5,'#c8d8c0','#a4462f',5);},
  'Rio de Janeiro':g=>LANDMARKS.Rio(g),
  'Mexico City':g=>{box(g,16,44,36,7,9,'#c8b898');for(const x of[17,45]){box(g,x,35,6,5,10,'#c8b898');dome(g,x+3,25,2.8,'#c8b898')}dome(g,34,34,4.4,'#a8a088');arches(g,18,44,32,8,5,'#5a4a3a');},
  'Buenos Aires':g=>{house(g,8,44,10,6,8,'#e8dcc0','#5f6670',1);house(g,50,44,10,6,8,'#f0e0c0','#5f6670',2);g.fillStyle=WHITE;poly(g,[[31,45],[39,45],[36,9],[34,9]]);g.fill();tri(g,[33.8,9],[36.2,9],[35,5],'#e8e4d8');g.fillStyle='rgba(0,0,0,.12)';poly(g,[[35,45],[39,45],[36,9],[35,9]]);g.fill();},
  Ottawa:g=>{box(g,12,44,44,7,9,'#c9b07a');pinnacles(g,12,56,35,10,2.6,'#5f8a7a');box(g,31,35,6,5,16,'#c9b07a');tri(g,[30.6,19],[37.4,19],[34,9],'#5f8a7a');g.fillStyle='#f4ecd0';g.beginPath();g.arc(34,24,1.6,0,7);g.fill();},
  Kiev:g=>{box(g,16,44,36,7,10,WHITE);for(const[x,r]of[[34,4.6],[22,2.8],[46,2.8],[28,2.4],[40,2.4]])onion(g,x,34-(r>4?2:0),r,GOLD);g.fillStyle='#3a7a5a';g.fillRect(16,33,36,1.2);},
  Stockholm:g=>{g.fillStyle='#4f7a8a';g.fillRect(4,41,64,4);box(g,14,41,30,7,8,'#a8442e');windows(g,14,41,30,7,2,8,1,false);box(g,44,41,7,6,26,'#a8442e');g.fillStyle=GOLD;tri(g,[43.6,15],[51.4,15],[47.5,8],GOLD);g.fillRect(47.2,4,.6,4);},
  Rangoon:g=>{g.fillStyle=GOLD;g.beginPath();g.moveTo(22,44);g.quadraticCurveTo(26,36,30,32);g.quadraticCurveTo(34,26,35,6);g.quadraticCurveTo(36,26,40,32);g.quadraticCurveTo(44,36,48,44);g.fill();
    g.fillStyle='rgba(255,255,255,.3)';g.beginPath();g.moveTo(30,32);g.quadraticCurveTo(33,26,34.6,10);g.lineTo(33,32);g.fill();g.fillStyle='#e8d080';g.fillRect(20,42,30,3);tree(g,12,44,2.4,true);tree(g,58,44,2.4,true);},
  Bangkok:g=>{box(g,10,44,10,6,6,'#efe6cf');pagodaRoof(g,10,38,10,6,'#c0683e',3);g.fillStyle='#e8dcc8';g.beginPath();g.moveTo(28,44);g.quadraticCurveTo(30,30,35,8);g.quadraticCurveTo(40,30,42,44);g.fill();
    g.strokeStyle='#b0a088';g.lineWidth=.5;for(let y=40;y>12;y-=4){g.beginPath();g.moveTo(35-(44-y)*.0+(-(y-8)/4.5),y);g.lineTo(35+(y-8)/4.5,y);g.stroke()}tree(g,54,44,2.4,true);},
  Lisbon:g=>{g.fillStyle='#4f7a8a';g.fillRect(4,41,64,4);box(g,28,43,12,7,10,'#ece4d0');box(g,30,33,8,5,10,'#ece4d0');for(let i=0;i<4;i++)g.fillStyle='#ece4d0',g.fillRect(29.4+i*2.6,21.6,1.6,1.6);house(g,8,44,8,5,6,'#f0e0c0','#b0583a',1);house(g,50,44,9,5,6,'#e8c9a0','#a4462f',2);},
  Milan:g=>{box(g,16,44,36,7,12,WHITE);pinnacles(g,16,52,32,13,4.6,WHITE);tri(g,[33,32],[37,32],[35,14],WHITE);g.fillStyle=GOLD;g.beginPath();g.arc(35,13,1.2,0,7);g.fill();arches(g,20,44,28,8,3,'#8a8070');},
  Munich:g=>{house(g,8,43,9,6,7,'#e6dcc4','#a4462f',1);house(g,52,43,9,6,7,'#d9c7a2','#a4462f',2);box(g,22,44,24,7,12,'#a8442e');for(const x of[24,38]){box(g,x,32,6,5,12,'#a8442e');onion(g,x+3,20,3.2,'#3a6a5a')}},
  Hamburg:g=>{g.fillStyle='#4f7a8a';g.fillRect(4,40,64,5);for(let i=0;i<3;i++){box(g,8+i*12,40,10,6,11,'#8a4a30');windows(g,8+i*12,40,10,10,3,3,i,false);gable(g,8+i*12,40,10,6,11,'#5a3a2a',3)}
    for(const x of[50,60]){g.strokeStyle='#3a3a3a';g.lineWidth=1;g.beginPath();g.moveTo(x,40);g.lineTo(x,18);g.lineTo(x-8,22);g.moveTo(x,18);g.lineTo(x+3,22);g.stroke()}},
  Singapore:g=>{box(g,12,44,40,7,9,WHITE);for(let i=0;i<10;i++){g.fillStyle='#fff';g.fillRect(13.5+i*3.8,37,1.2,6)}dome(g,32,35,5,'#4f6a8a');tree(g,8,44,2.4,true);tree(g,58,44,2.4,true);},
  Manila:g=>{box(g,16,44,34,7,9,'#c8b898');box(g,22,35,8,5,10,'#c8b898');tri(g,[21.6,25],[30.4,25],[26,17],'#7a6a58');tree(g,10,44,2.4,true);tree(g,56,44,2.4,true);},
};
function landmarkTown(g,city,style){
  plaza(g,3,style);
  const pal={eu:['#e6dcc4','#a4462f'],la:['#e8c9a0','#b0583a'],me:['#efe6cf',null],as:['#d8ccb0','#3f4a4a'],am:['#cfc6b4','#6a5a4a'],tr:['#efe6cf','#8a6a3a']}[style]||['#e6dcc4','#a4462f'];
  // a few houses at the edges behind the landmark
  for(const[x,y,w,h]of[[4,40,7,6],[61,40,7,6]]){if(pal[1])house(g,x,y,w,4,h,pal[0],pal[1],x);else box(g,x,y,w,4,h,pal[0])}
  LANDMARKS[city.name](g);
}
function landmarkSprite(city,style){return sprite('lm',city.name,g=>landmarkTown(g,city,style),72,52)}
