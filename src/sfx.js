// ================= SOUND (synthesised with Web Audio — no files) =================
const SFX=(()=>{
  let ac=null,master=null,noiseBuf=null,on=true,mode=2,last={},mus=null,musGain=null,duck=1;
  try{const v=localStorage.getItem('ifw-sound');mode=v===null?2:v==='1'?(localStorage.getItem('ifw-sound-v2')?1:2):+v;on=mode>0}catch(e){}
  function init(){
    if(ac)return ac;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;
    ac=new AC();const comp=ac.createDynamicsCompressor();comp.threshold.value=-14;comp.ratio.value=4;comp.connect(ac.destination);
    master=ac.createGain();master.gain.value=.55;master.connect(comp);
    noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
    musGain=ac.createGain();musGain.gain.value=0;
    { // music bus: dry + convolution reverb with a synthetic 2.8 s hall impulse
      const len=Math.round(ac.sampleRate*2.8),ir=ac.createBuffer(2,len,ac.sampleRate);
      for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++){const x=i/len;d[i]=(Math.random()*2-1)*Math.pow(1-x,2.6)*(i<ac.sampleRate*.012?i/(ac.sampleRate*.012):1)}}
      const rev=ac.createConvolver();rev.buffer=ir;const wet=ac.createGain();wet.gain.value=.42;const dry=ac.createGain();dry.gain.value=.8;
      const lo=ac.createBiquadFilter();lo.type='highshelf';lo.frequency.value=5000;lo.gain.value=-6; // soften the top end
      musGain.connect(lo);lo.connect(dry);dry.connect(master);lo.connect(rev);rev.connect(wet);wet.connect(master)}
    return ac}
  const unlock=()=>{init();if(ac&&ac.state==='suspended')ac.resume();startMusic()};
  ['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,unlock,{passive:true}));
  // Leaving the game (home button, another app, screen off) pauses all sound; coming back carries on from the same note
  const rest=()=>{if(ac&&ac.state==='running')ac.suspend().catch(()=>{})},wake=()=>{if(ac&&!document.hidden&&ac.state!=='running'&&ac.state!=='closed')ac.resume().catch(()=>{})};
  document.addEventListener('visibilitychange',()=>document.hidden?rest():wake());
  addEventListener('pagehide',rest);addEventListener('pageshow',wake);
  const ok=(k,gap=40)=>{if(!on||!ac||ac.state!=='running')return false;const n=performance.now();if(last[k]&&n-last[k]<gap)return false;last[k]=n;return true};
  function env(t,a,peak,dec,dest){const g=ac.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+a+dec);g.connect(dest||master);return g}
  function noise(t,dur,type,freq,q,peak,a=.004,dest){const s=ac.createBufferSource();s.buffer=noiseBuf;s.loop=true;s.loopStart=Math.random();const f=ac.createBiquadFilter();f.type=type;f.frequency.setValueAtTime(freq,t);if(q)f.Q.value=q;
    const g=env(t,a,peak,dur,dest);s.connect(f);f.connect(g);s.start(t,Math.random()*1.5);s.stop(t+a+dur+.05);return{f,g,s}}
  function tone(t,type,f0,f1,dur,peak,a=.005,dest){const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+dur);const g=env(t,a,peak,dur,dest);o.connect(g);o.start(t);o.stop(t+a+dur+.05);return{o,g}}
  const T=()=>ac.currentTime+.01;
  // --- weapons
  function rifle(t,v=1){noise(t,.09,'highpass',1400,0,.55*v,.002);noise(t,.18,'lowpass',700,0,.35*v,.002);tone(t,'square',180,60,.04,.15*v)}
  function cannon(t,v=1){noise(t,.55,'lowpass',900,0,.9*v,.003);tone(t,'sine',110,38,.35,.9*v);noise(t,.06,'highpass',2500,0,.4*v,.001)}
  function boomS(t,v=1,len=1.1){const n=noise(t,len,'lowpass',1200,0,1*v,.006);n.f.frequency.exponentialRampToValueAtTime(140,t+len);tone(t,'sine',70,28,len*.8,1*v);noise(t+.03,.25,'bandpass',2200,1.2,.25*v,.002)}

  // ---- background music: public-domain national tunes, harmonised and orchestrated on the fly.
  // Each song: bpm, beats per bar, tonic (MIDI), scale (maj/min/drone), lead (brass/flute), drums (march/hymn/none), melody [[midi,beats],...] (0 = rest)
  const SONGS={
    march:{name:'Iron Front March',bpm:92,bpb:4,tonic:62,scale:'min',lead:'brass',drums:'march',mel:[[62,2],[65,1],[69,2],[67,2],[65,1],[64,1],[62,2],[64,1],[65,1],[64,4],[65,2],[69,1],[74,1],[72,2],[70,1],[69,1],[67,2],[69,1],[70,1],[69,4],[74,2],[72,1],[70,1],[69,2],[67,1],[65,1],[67,2],[70,1],[69,1],[67,2],[65,1],[64,1],[65,2],[64,1],[62,1],[64,2],[65,1],[67,1],[69,1],[67,1],[65,1],[64,1],[62,4]]},
    GBR:{name:'God Save the King',bpm:72,bpb:3,tonic:67,scale:'maj',lead:'brass',drums:'hymn',mel:[[67,1],[67,1],[69,1],[66,1.5],[67,.5],[69,1],[71,1],[71,1],[72,1],[71,1.5],[69,.5],[67,1],[69,1],[67,1],[66,1],[67,3],
      [74,1],[74,1],[74,1],[74,1.5],[72,.5],[71,1],[72,1],[72,1],[72,1],[72,1.5],[71,.5],[69,1],[71,1],[72,.5],[71,.5],[69,.5],[67,.5],[71,1.5],[72,.5],[74,1],[76,.5],[72,.5],[71,1],[69,1],[67,3]]},
    FRA:{name:'La Marseillaise',bpm:100,bpb:4,tonic:67,scale:'maj',lead:'brass',drums:'march',mel:[[62,.5],[62,.5],[67,1],[67,1],[69,1],[69,1],[74,1.5],[71,.5],[67,.75],[67,.25],[71,.75],[67,.25],[64,1],[72,2],[69,.75],[66,.25],[67,3],[0,1],
      [67,.5],[69,.5],[71,1],[71,1],[71,1],[72,.75],[71,.25],[71,1],[69,2],[0,.5],[69,.5],[71,1],[71,1],[71,1],[72,.75],[71,.25],[71,1],[69,3]]},
    USA:{name:'The Star-Spangled Banner',bpm:84,bpb:3,tonic:60,scale:'maj',lead:'brass',drums:'hymn',mel:[[67,.75],[64,.25],[60,1],[64,1],[67,1],[72,2],[76,.75],[74,.25],[72,1],[64,1],[66,1],[67,2],[67,.5],[67,.5],[76,1.5],[74,.5],[72,1],[71,2],[69,.5],[71,.5],[72,1],[72,1],[67,1],[64,1],[60,2]]},
    GER:{name:'Das Lied der Deutschen (Haydn)',bpm:66,bpb:4,tonic:60,scale:'maj',lead:'brass',drums:'hymn',mel:[[60,1.5],[62,.5],[64,1],[62,1],[65,1],[64,1],[62,.5],[59,.5],[60,1],[69,1],[67,1],[65,1],[64,1],[62,1],[64,.5],[60,.5],[67,2],
      [60,1.5],[62,.5],[64,1],[62,1],[65,1],[64,1],[62,.5],[59,.5],[60,1],[69,1],[67,1],[65,1],[64,1],[62,1],[64,.5],[60,.5],[60,2]]},
    SOV:{name:'The Internationale',bpm:80,bpb:4,tonic:60,scale:'maj',lead:'brass',drums:'march',mel:[[67,1],[72,1.5],[71,.5],[74,.75],[72,.25],[67,.75],[64,.25],[69,2],[65,1],[69,1],[74,1.5],[72,.5],[71,.5],[69,.5],[67,.5],[65,.5],[64,3]]},
    JPN:{name:'Kimigayo',bpm:56,bpb:4,tonic:62,scale:'drone',lead:'flute',drums:'none',mel:[[62,1],[60,1],[62,1],[64,1],[67,1],[64,1],[62,2],[64,1],[67,1],[69,1],[67,.5],[69,.5],[74,1],[71,1],[69,1],[67,1],[64,1],[67,1],[69,2],[74,1],[72,1],[74,2],[64,1],[67,1],[69,1],[67,1],[64,1.5],[67,.5],[62,2]]},
    CHN:{name:'Mo Li Hua (Jasmine Flower)',bpm:64,bpb:4,tonic:60,scale:'drone',lead:'flute',drums:'none',mel:[[64,.5],[64,.25],[67,.25],[69,.25],[72,.25],[72,.25],[69,.25],[67,.5],[67,.25],[69,.25],[67,1],[64,.5],[64,.25],[67,.25],[69,.25],[72,.25],[72,.25],[69,.25],[67,.5],[67,.25],[69,.25],[67,1],
      [67,.5],[67,.5],[67,.5],[64,.25],[67,.25],[69,.5],[69,.5],[67,1],[64,.5],[62,.25],[64,.25],[67,.5],[64,.25],[62,.25],[60,.5],[60,.25],[62,.25],[60,1]]},
    // --- more traditional (public-domain) tunes
    auld:{name:'Auld Lang Syne',bpm:76,bpb:4,tonic:60,scale:'maj',lead:'brass',drums:'hymn',mel:[[55,1],[60,1.5],[60,.5],[60,1],[64,1],[62,1.5],[60,.5],[62,1],[64,.5],[62,.5],[60,1.5],[60,.5],[64,1],[67,1],[69,3],[69,1],[67,1.5],[64,.5],[64,1],[60,1],[62,1.5],[60,.5],[62,1],[64,.5],[62,.5],[60,1.5],[57,.5],[57,1],[55,1],[60,3]]},
    yankee:{name:'Yankee Doodle',bpm:116,bpb:4,tonic:60,scale:'maj',lead:'brass',drums:'march',mel:[[60,.5],[60,.5],[62,.5],[64,.5],[60,.5],[64,.5],[62,1],[60,.5],[60,.5],[62,.5],[64,.5],[60,1],[59,1],[60,.5],[60,.5],[62,.5],[64,.5],[65,.5],[64,.5],[62,.5],[60,.5],[59,.5],[55,.5],[57,.5],[59,.5],[60,1],[60,1]]},
    america:{name:'America the Beautiful',bpm:80,bpb:4,tonic:60,scale:'maj',lead:'brass',drums:'hymn',mel:[[67,1.5],[67,.5],[64,1],[64,1],[67,1.5],[67,.5],[62,1],[62,1],[64,1],[65,1],[67,1],[69,1],[71,1],[67,3],[67,1.5],[67,.5],[64,1],[64,1],[67,1.5],[67,.5],[62,1],[62,1],[72,1],[71,1],[69,1],[74,1],[72,4]]},
    korob:{name:'Korobeiniki',bpm:120,bpb:4,tonic:69,scale:'min',lead:'brass',drums:'march',mel:[[76,1],[71,.5],[72,.5],[74,1],[72,.5],[71,.5],[69,1],[69,.5],[72,.5],[76,1],[74,.5],[72,.5],[71,1.5],[72,.5],[74,1],[76,1],[72,1],[69,1],[69,2],[0,1],[74,1.5],[77,.5],[81,1],[79,.5],[77,.5],[76,1.5],[72,.5],[76,1],[74,.5],[72,.5],[71,1],[71,.5],[72,.5],[74,1],[76,1],[72,1],[69,1],[69,2]]},
    sakura:{name:'Sakura Sakura',bpm:60,bpb:4,tonic:69,scale:'drone',lead:'flute',drums:'none',mel:[[69,1],[69,1],[71,2],[69,1],[69,1],[71,2],[69,1],[71,1],[72,1],[71,1],[69,1],[71,.5],[69,.5],[65,2],[64,1],[60,1],[64,1],[65,1],[64,1],[64,.5],[60,.5],[59,2],[69,1],[69,1],[71,2],[69,1],[69,1],[71,2],[64,1],[65,1],[71,.5],[69,.5],[65,1],[64,4]]},
    // --- original compositions in each nation's style
    poilus:{name:'Marche des Poilus (original)',bpm:116,bpb:4,tonic:67,scale:'maj',lead:'brass',drums:'march',mel:[[67,.5],[71,.5],[74,1],[74,.5],[76,.5],[74,1],[71,1],[72,.5],[74,.5],[76,1],[74,1],[71,1],[69,2],[67,.5],[71,.5],[74,1],[74,.5],[76,.5],[79,1],[78,1],[76,.5],[74,.5],[72,1],[71,1],[69,1],[67,2],[0,1]]},
    prussia:{name:'Prussian Parade March (original)',bpm:108,bpb:4,tonic:65,scale:'maj',lead:'brass',drums:'march',mel:[[65,1],[69,.5],[72,.5],[77,1.5],[76,.5],[74,1],[72,1],[70,1],[69,1],[67,2],[72,2],[67,1],[70,.5],[69,.5],[67,1],[65,1],[64,1],[67,1],[72,2],[65,1],[69,.5],[72,.5],[77,1.5],[79,.5],[81,1],[79,1],[77,1],[76,1],[74,1],[76,1],[77,2],[77,2]]},
    bersa:{name:'Bersaglieri Quickstep (original)',bpm:132,bpb:4,tonic:60,scale:'maj',lead:'brass',drums:'march',mel:[[72,.5],[72,.5],[76,.5],[79,.5],[79,1],[76,1],[77,.5],[77,.5],[74,.5],[77,.5],[79,2],[72,.5],[72,.5],[76,.5],[79,.5],[84,1],[79,1],[77,.5],[76,.5],[74,.5],[71,.5],[72,2],[76,.5],[76,.5],[74,.5],[72,.5],[74,1],[71,1],[72,.5],[74,.5],[76,.5],[77,.5],[79,2],[79,.5],[77,.5],[76,.5],[74,.5],[72,1],[74,1],[72,4]]},
    polonaise:{name:'Polonaise for the Fatherland (original)',bpm:92,bpb:3,tonic:62,scale:'maj',lead:'brass',drums:'hymn',mel:[[69,1],[74,.5],[74,.5],[74,1],[76,1],[78,.5],[76,.5],[74,1],[73,1],[71,1],[69,2],[71,1],[73,1],[74,1],[76,1.5],[74,.5],[73,1],[74,3]]},
    greatwall:{name:'Song of the Great Wall (original)',bpm:72,bpb:4,tonic:60,scale:'drone',lead:'flute',drums:'none',mel:[[67,1],[69,.5],[72,.5],[74,1],[72,.5],[69,.5],[67,2],[64,1],[67,.5],[69,.5],[67,1],[64,.5],[62,.5],[60,2],[62,1],[64,.5],[67,.5],[69,1],[72,1],[74,1.5],[72,.5],[69,1],[67,1],[69,1],[67,.5],[64,.5],[62,1],[64,1],[60,4]]},
    victory:{name:'Victory Parade (original)',bpm:112,bpb:4,tonic:60,scale:'maj',lead:'brass',drums:'march',mel:[[67,1],[72,1],[76,1],[79,1],[77,1.5],[76,.5],[74,2],[72,1],[74,1],[76,1],[72,1],[71,2],[67,2],[69,1],[71,1],[72,1],[74,1],[76,1.5],[74,.5],[72,2],[71,1],[69,1],[71,1],[74,1],[72,4]]},
    fallen:{name:'Hymn for the Fallen (original)',bpm:60,bpb:4,tonic:62,scale:'min',lead:'brass',drums:'hymn',mel:[[62,2],[65,1],[64,1],[62,2],[57,2],[58,2],[62,1],[60,1],[57,4],[65,2],[67,1],[69,1],[70,2],[69,1],[67,1],[65,2],[64,2],[62,4]]}};
  // which tunes each nation's playlist draws from (plus the shared marches)
  const NAT_SONGS={GBR:['GBR','auld'],USA:['USA','yankee','america'],FRA:['FRA','poilus'],GER:['GER','prussia'],SOV:['SOV','korob'],JPN:['JPN','sakura'],CHN:['CHN','greatwall'],ITA:['bersa'],POL:['polonaise'],GEN:[]};
  const SHARED=['march','victory','fallen'];
  const hz=n=>440*Math.pow(2,(n-69)/12);
  const CHORDS={maj:[[0,4,7],[7,11,2],[5,9,0]],min:[[0,3,7],[7,11,2],[5,8,0]]};
  function chordFor(song,n){const pc=((n-song.tonic)%12+12)%12;if(song.scale==='drone'||!n)return 0;const C=CHORDS[song.scale];for(let i=0;i<3;i++)if(C[i].includes(pc))return[0,7,5][i];return 0}
  // turn a song into a list of timed events (seconds from the song's start)
  function arrange(song){
    const B=60/song.bpm,ev=[];let t=0;const notes=[];
    for(const[n,b]of song.mel){if(n)notes.push({t,n,b});t+=b}
    const total=Math.ceil(t/song.bpb)*song.bpb;
    for(const x of notes)ev.push({at:x.t*B,k:'lead',n:x.n,d:x.b*B});
    const noteAt=bt=>{let r=null;for(const x of notes){if(x.t<=bt+1e-6)r=x;else break}return r};
    for(let bar=0;bar*song.bpb<total;bar++){
      const bt=bar*song.bpb,nn=noteAt(bt),root=song.tonic+chordFor(song,nn&&nn.n);const third=song.scale==='min'&&root===song.tonic?3:4;
      const tri=song.scale==='drone'?[0,7,12]:[0,third,7];
      for(const iv of tri)ev.push({at:bt*B,k:'pad',n:root-12+iv,d:song.bpb*B});
      ev.push({at:bt*B,k:'bass',n:root-24,d:B*1.6});if(song.bpb===4&&song.scale!=='drone'){const n2=noteAt(bt+2);ev.push({at:(bt+2)*B,k:'bass',n:song.tonic+chordFor(song,n2&&n2.n)-24+7,d:B*1.5})}
      if(song.drums==='march'){ev.push({at:bt*B,k:'bd'});if(bar%4===0)ev.push({at:bt*B,k:'cym'})}
      if(song.drums==='march')for(let e=0;e<song.bpb*2;e++)if(e===0||e%2===1||e===song.bpb)ev.push({at:(bt+e/2)*B,k:'snare',v:e===0?.09:.045,d:e===0?.16:.07});
      if(song.drums==='hymn')ev.push({at:bt*B,k:'timp',n:(bar%4===0?song.tonic:root)-24});
      if(song.drums==='hymn'&&bar%4===0&&bar>0)ev.push({at:bt*B,k:'cym'});
    }
    if(song.drums!=='none')ev.push({at:(total-song.bpb)*B,k:'roll',d:song.bpb*B*.9});
    ev.sort((a,b)=>a.at-b.at);return{ev,len:total*B}}
  function mtone(t,type,f,dur,vol,cut,att=.02,vib){const o=ac.createOscillator();o.type=type;o.frequency.value=f;
    if(vib){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.2;lg.gain.value=f*.006;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+dur+.05)}
    const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=cut;
    const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+att);g.gain.setValueAtTime(vol,t+Math.max(att,dur*.7));g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(fl);fl.connect(g);g.connect(musGain);o.start(t);o.stop(t+dur+.05)}
  function mnoise(t,dur,f,vol){const s2=ac.createBufferSource();s2.buffer=noiseBuf;const fl=ac.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;fl.Q.value=.9;const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s2.connect(fl);fl.connect(g);g.connect(musGain);s2.start(t,Math.random());s2.stop(t+dur+.02)}
  // ---- orchestral instruments (all synthesised)
  function menv(g,t,att,peak,sus,dur,rel){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(peak,t+att);g.gain.linearRampToValueAtTime(sus,t+att+.08);g.gain.setValueAtTime(sus,t+Math.max(att+.08,dur));g.gain.exponentialRampToValueAtTime(.0001,t+dur+rel)}
  function vib(o,t,f,rate,depth,delay,end){const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=rate;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*depth,t+delay+.25);l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(end)}
  // brass section: three detuned saws through a filter that "opens" as the player blows
  function brass(t,f,dur,vol,dark){const out=ac.createGain();menv(out,t,.045,vol,vol*.78,dur,.18);
    const fl=ac.createBiquadFilter();fl.type='lowpass';fl.Q.value=1.4;const base=dark?2.4:3.4;
    fl.frequency.setValueAtTime(f*1.2,t);fl.frequency.linearRampToValueAtTime(f*base*1.8,t+.06);fl.frequency.linearRampToValueAtTime(f*base,t+.25);fl.connect(out);out.connect(musGain);
    for(const c of[-7,0,6]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f*Math.pow(2,c/1200);o.frequency.setValueAtTime(f*Math.pow(2,c/1200)*.985,t);o.frequency.linearRampToValueAtTime(f*Math.pow(2,c/1200),t+.05);vib(o,t,f,5.1,.004,.28,t+dur+.3);o.connect(fl);o.start(t);o.stop(t+dur+.3)}}
  // string section: five detuned saws, slow bow attack, gentle vibrato, warm filter
  function strings(t,f,dur,vol){const out=ac.createGain();menv(out,t,.28,vol,vol*.9,dur,.45);
    const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=Math.min(4200,f*5);fl.Q.value=.5;const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=110;
    fl.connect(hp);hp.connect(out);out.connect(musGain);
    for(const c of[-12,-5,0,5,11]){const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f*Math.pow(2,c/1200);vib(o,t,f,4.6+Math.random()*1.4,.0035,.15,t+dur+.5);const g=ac.createGain();g.gain.value=.2;o.connect(g);g.connect(fl);o.start(t);o.stop(t+dur+.5)}}
  // flute: soft sine/triangle with breath noise and delayed vibrato
  function flute(t,f,dur,vol){const out=ac.createGain();menv(out,t,.07,vol,vol*.85,dur,.12);out.connect(musGain);
    const o=ac.createOscillator();o.type='sine';o.frequency.value=f;vib(o,t,f,5.3,.007,.2,t+dur+.2);o.connect(out);o.start(t);o.stop(t+dur+.2);
    const o2=ac.createOscillator();o2.type='triangle';o2.frequency.value=f*2;const g2=ac.createGain();g2.gain.value=.12;o2.connect(g2);g2.connect(out);o2.start(t);o2.stop(t+dur+.2);
    const n=ac.createBufferSource();n.buffer=noiseBuf;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=f*1.5;bp.Q.value=2;const ng=ac.createGain();ng.gain.setValueAtTime(vol*.5,t);ng.gain.exponentialRampToValueAtTime(vol*.08,t+.12);ng.gain.setValueAtTime(vol*.08,t+dur);ng.gain.exponentialRampToValueAtTime(.0001,t+dur+.12);n.connect(bp);bp.connect(ng);ng.connect(musGain);n.start(t,Math.random());n.stop(t+dur+.15)}
  // double basses / cellos: bowed low saw, dark filter, sine body
  function bassI(t,f,dur,vol){const out=ac.createGain();menv(out,t,.06,vol,vol*.75,dur*.9,.25);const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.value=520;fl.connect(out);out.connect(musGain);
    const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(fl);o.start(t);o.stop(t+dur+.3);
    const s=ac.createOscillator();s.type='sine';s.frequency.value=f;const sg=ac.createGain();sg.gain.value=.8;s.connect(sg);sg.connect(fl);s.start(t);s.stop(t+dur+.3)}
  // timpani: tuned membrane with pitch glide, inharmonic partial and stick noise
  function timpani(t,f,vol,dur=1.4){const out=ac.createGain();out.gain.setValueAtTime(vol,t);out.gain.exponentialRampToValueAtTime(.0001,t+dur);out.connect(musGain);
    for(const[m,v]of[[1,1],[1.5,.35],[1.99,.18]]){const o=ac.createOscillator();o.type='sine';o.frequency.setValueAtTime(f*m*1.04,t);o.frequency.exponentialRampToValueAtTime(f*m,t+.08);const g=ac.createGain();g.gain.value=v;o.connect(g);g.connect(out);o.start(t);o.stop(t+dur)}
    const n=ac.createBufferSource();n.buffer=noiseBuf;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;const ng=ac.createGain();ng.gain.setValueAtTime(vol*.6,t);ng.gain.exponentialRampToValueAtTime(.0001,t+.09);n.connect(lp);lp.connect(ng);ng.connect(musGain);n.start(t,Math.random());n.stop(t+.12)}
  // field snare: wires (filtered noise) + shell tone
  function snare(t,vol){const n=ac.createBufferSource();n.buffer=noiseBuf;const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=1400;const bp=ac.createBiquadFilter();bp.type='peaking';bp.frequency.value=3800;bp.gain.value=6;
    const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.16);n.connect(hp);hp.connect(bp);bp.connect(g);g.connect(musGain);n.start(t,Math.random());n.stop(t+.18);
    const o=ac.createOscillator();o.type='triangle';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(160,t+.05);const og=ac.createGain();og.gain.setValueAtTime(vol*.9,t);og.gain.exponentialRampToValueAtTime(.0001,t+.07);o.connect(og);og.connect(musGain);o.start(t);o.stop(t+.08)}
  function bassDrum(t,vol){const o=ac.createOscillator();o.type='sine';o.frequency.setValueAtTime(75,t);o.frequency.exponentialRampToValueAtTime(42,t+.25);const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+.6);o.connect(g);g.connect(musGain);o.start(t);o.stop(t+.62)}
  function cymbal(t,vol){const n=ac.createBufferSource();n.buffer=noiseBuf;const hp=ac.createBiquadFilter();hp.type='highpass';hp.frequency.value=5500;const g=ac.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+1.8);n.connect(hp);hp.connect(g);g.connect(musGain);n.start(t,Math.random());n.stop(t+1.85)}
  function play(e,t,song){
    if(e.k==='lead'){if(song.lead==='flute')flute(t,hz(e.n+12),e.d*.95,.16);
      else{brass(t,hz(e.n),e.d*.94,.075,song.drums==='hymn');strings(t,hz(e.n-12),e.d,.05)}}   // horns carry the tune, cellos double it an octave below
    else if(e.k==='pad')strings(t,hz(e.n),e.d,song.lead==='flute'?.03:.035);
    else if(e.k==='bass')bassI(t,hz(e.n),e.d,.16);
    else if(e.k==='snare')snare(t,e.v*1.3);
    else if(e.k==='timp')timpani(t,hz(e.n),.32);
    else if(e.k==='bd')bassDrum(t,.3);
    else if(e.k==='cym')cymbal(t,.07);
    else if(e.k==='roll'){for(let x=0;x<e.d;x+=.055)timpani(t+x,hz(song.tonic-24),.05+.12*x/e.d,.3);timpani(t+e.d,hz(song.tonic-24),.36,2);cymbal(t+e.d,.09)}}
  let seq=null,cur=null,curSong=null,curStart=0,ptr=0,list=['march'],li=0,nation=null,lastId=null;
  function shuffled(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
  function nextSong(t){if(li>=list.length){const pool=nation?[...NAT_SONGS[nation],...NAT_SONGS[nation],...SHARED]:SHARED;let L=shuffled(pool);for(let k=1;k<L.length;k++)if(L[k]===L[k-1]){const j=L.findIndex((x,i)=>i>k&&x!==L[k]);if(j>0)[L[k],L[j]]=[L[j],L[k]]}if(L[0]===lastId&&L.length>1)L.push(L.shift());list=L;li=0}
    const id=list[li++];lastId=id;curSong=SONGS[id];cur=arrange(curSong);curStart=t;ptr=0;api.nowPlaying=curSong.name}
  function schedule(){
    const now=ac.currentTime;if(!cur)nextSong(now+.1);
    while(ptr<cur.ev.length&&curStart+cur.ev[ptr].at<now+.3){const e=cur.ev[ptr++];play(e,Math.max(now,curStart+e.at),curSong)}
    if(ptr>=cur.ev.length&&now>curStart+cur.len+1.2)nextSong(now+.1)}
  function setNation(st){const n=st&&NAT_SONGS[st]?st:null;if(n===nation)return;nation=n;list=n&&NAT_SONGS[n].length?[NAT_SONGS[n][0]]:['march'];li=0;if(ac)nextSong(ac.currentTime+.4)}
  function setMus(){if(!ac||!musGain)return;const v=mode===2?.5*duck:0;musGain.gain.setTargetAtTime(v,ac.currentTime,.4)}
  function startMusic(){if(!ac||seq)return;seq=setInterval(()=>{if(ac.state==='running'&&mode===2)schedule()},90);setMus()}
  const api={
    get on(){return on},
    get mode(){return mode},
    toggle(){mode=(mode+2)%3;on=mode>0;try{localStorage.setItem('ifw-sound',String(mode));localStorage.setItem('ifw-sound-v2','1')}catch(e){}unlock();if(on)api.click();setMus();return mode},
    duck(v){duck=v;setMus()},
    nowPlaying:'',
    nation(st){setNation(st)},
    songs(){return Object.keys(SONGS)},
    test(id){if(!ac)return;list=[id];li=0;nextSong(ac.currentTime+.1)},
    click(){if(!ok('click',30))return;const t=T();tone(t,'triangle',1100,700,.04,.12);noise(t,.02,'highpass',3000,0,.05,.001)},
    attack(type,dist){if(!ok('atk'+type,60))return;const t=T();
      if(type==='inf'||type==='para'){for(let i=0;i<4;i++)rifle(t+i*.075+Math.random()*.03,.8-i*.1)}
      else if(type==='art'){cannon(t,1);const w=noise(t+.1,.55,'bandpass',2400,4,.18,.05);w.f.frequency.exponentialRampToValueAtTime(500,t+.65)}
      else if(type==='ss'){const p=tone(t,'sine',1300,1250,.35,.14,.01);tone(t+.6,'sine',1300,1250,.25,.09,.01);const w=noise(t+.2,.8,'lowpass',500,0,.4,.2);boomS(t+1,.7,.9)}
      else if(UT[type]&&UT[type].naval){cannon(t,1.1);cannon(t+.14,.8);if(type==='bb')cannon(t+.28,1)}
      else cannon(t,type==='ht'?1.1:.85)},
    impact(big){if(!ok('imp',50))return;const t=T();if(big)boomS(t,.9,.9);else{noise(t,.22,'lowpass',1500,0,.6,.003);noise(t,.05,'highpass',3000,0,.25,.001)}},
    explode(){if(!ok('exp',80))return;boomS(T(),1.2,1.4)},
    move(type){if(!ok('mov',120))return;const t=T();
      if(type==='inf'||type==='para'){for(let i=0;i<6;i++)noise(t+i*.16,.07,'lowpass',380,0,.32,.004)}
      else if(UT[type]&&UT[type].naval){const w=noise(t,.9,'lowpass',420,0,.35,.25);tone(t,'sawtooth',55,52,.9,.06,.2)}
      else{const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(38,t);o.frequency.linearRampToValueAtTime(52,t+.3);o.frequency.linearRampToValueAtTime(42,t+.8);
        const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=260;const g=env(t,.08,.4,.8);o.connect(f);f.connect(g);o.start(t);o.stop(t+1);
        const lfo=ac.createOscillator(),lg=ac.createGain();lfo.frequency.value=13;lg.gain.value=.18;lfo.connect(lg);lg.connect(g.gain);lfo.start(t);lfo.stop(t+1);
        noise(t,.7,'bandpass',1800,3,.05,.05)}},
    plane(ms,heavy){if(!ok('plane',150))return;const t=T(),d=ms/1000;
      const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(heavy?.4:.32,t+d*.55);g.gain.exponentialRampToValueAtTime(.0001,t+d+.4);g.connect(master);
      const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=heavy?420:650;f.connect(g);
      for(const det of heavy?[0,3.5]:[0]){const o=ac.createOscillator();o.type='sawtooth';const b=heavy?62:92;o.frequency.setValueAtTime(b*1.08+det,t);o.frequency.linearRampToValueAtTime(b*.9+det,t+d+.4);o.connect(f);o.start(t);o.stop(t+d+.5)}
      const am=ac.createGain();am.gain.value=.0;const lfo=ac.createOscillator();lfo.frequency.value=heavy?18:28;const lg=ac.createGain();lg.gain.value=.35;lfo.connect(lg);lg.connect(g.gain);lfo.start(t);lfo.stop(t+d+.5);
      noise(t,d+.2,'bandpass',900,1,.06,d*.5)},
    bombs(n){if(!ok('bombs',200))return;const t=T();for(let i=0;i<n;i++){const s=t+i*.11;tone(s,'sine',1700-i*60,420,.5,.06,.02);boomS(s+.5,.8,.9)}},
    strafe(){if(!ok('strafe',150))return;const t=T();for(let i=0;i<9;i++)rifle(t+i*.05,.55);boomS(t+.5,.8,.8)},
    chute(){if(!ok('chute',200))return;const t=T();for(let i=0;i<3;i++){const n=noise(t+i*.12,.6,'bandpass',600,2,.22,.08);n.f.frequency.exponentialRampToValueAtTime(1600,t+i*.12+.25)}},
    deploy(){if(!ok('dep',80))return;const t=T();tone(t,'triangle',520,500,.12,.2);tone(t+.07,'triangle',780,760,.16,.16);noise(t,.05,'highpass',2500,0,.15,.001);tone(t+.15,'square',90,60,.08,.06)},
    build(){if(!ok('bld',80))return;const t=T();for(let i=0;i<3;i++){tone(t+i*.13,'triangle',300+i*90,280,.12,.2);noise(t+i*.13,.04,'highpass',3500,0,.2,.001)}},
    brass(notes,step=.16,vol=.22){if(!on||!ac)return;let t=T();for(const[n,len]of notes){if(n){const f=440*Math.pow(2,(n-69)/12);const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*.985,t);o.frequency.linearRampToValueAtTime(f,t+.04);
      const fl=ac.createBiquadFilter();fl.type='lowpass';fl.frequency.setValueAtTime(900,t);fl.frequency.linearRampToValueAtTime(2400,t+.06);const g=ac.createGain();g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.03);g.gain.setValueAtTime(vol,t+step*len*.75);g.gain.exponentialRampToValueAtTime(.0001,t+step*len);
      o.connect(fl);fl.connect(g);g.connect(master);o.start(t);o.stop(t+step*len+.05)}t+=step*len}},
    capture(){if(!ok('cap',300))return;api.brass([[67,1],[72,1],[76,1],[79,2.5]],.13)},
    lost(){if(!ok('lost',300))return;api.brass([[67,1.5],[63,1.5],[60,3]],.18,.18)},
    fall(){if(!ok('fall',600))return;api.brass([[60,1],[60,.5],[60,.5],[67,1],[72,3]],.17,.25);api.drum(.9)},
    drum(len=.7){if(!on||!ac)return;const t=T();let s=0;for(let i=0;s<len;i++){noise(t+s,.06,'bandpass',1900,.8,.16+.2*(s/len),.002);tone(t+s,'triangle',190,150,.04,.05);s+=.075-.03*(s/len)}noise(t+len,.35,'bandpass',1800,.7,.45,.002);tone(t+len,'sine',90,50,.3,.4)},
    turn(){if(!ok('turn',500))return;api.drum(.55)},
    victory(){on&&ac&&api.brass([[60,1],[64,1],[67,1],[72,2],[67,1],[72,4]],.2,.25)},
    defeat(){on&&ac&&api.brass([[67,2],[66,2],[65,2],[64,6]],.28,.2)},
    promote(){if(!ok('promo',200))return;api.brass([[72,.6],[76,.6],[79,1.4]],.11,.16)},
    nuke(){if(!on||!ac)return;const t=T();boomS(t,1.6,3.5);const n=noise(t+.2,4,'lowpass',300,0,.9,.4);tone(t,'sine',45,22,4,.9,.05)},
    war(){if(!ok('war',500))return;api.brass([[62,1],[62,.5],[62,.5],[69,2],[65,1],[62,3]],.2,.25);api.drum(1)},
    research(){if(!ok('res',100))return;const t=T();[880,1175,1568].forEach((f,i)=>tone(t+i*.08,'sine',f,f,.25,.12))}
  };
  return api})();
