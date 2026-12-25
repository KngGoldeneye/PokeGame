// Sound, all made on the spot: instruments, drums, places, effects and glim voices.
import {SONGS,compose,pitch,MOTIF} from './score.js';
export const vol={music:.6,sfx:.8};
let ac=null,out,mus,sfx,amb,verb,echo,muf,noise,live=true;
const hz=m=>440*Math.pow(2,(m-69)/12),rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
// wires everything into a context (tests pass an offline one)
export function setup(ctx){ ac=ctx;const lim=ac.createDynamicsCompressor();lim.threshold.value=-13;lim.ratio.value=5;lim.attack.value=.004;lim.release.value=.18;out=ac.createGain();out.gain.value=.78;lim.connect(out).connect(ac.destination);
  mus=ac.createGain();sfx=ac.createGain();amb=ac.createGain();muf=ac.createBiquadFilter();muf.type='lowpass';muf.frequency.value=19000;mus.connect(muf).connect(lim);sfx.connect(lim);amb.connect(lim);
  const L=ac.sampleRate*2.6|0,b=ac.createBuffer(2,L,ac.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let lp=0;for(let i=0;i<L;i++){const e=Math.pow(1-i/L,3.1),w=Math.random()*2-1;lp+=(w-lp)*(.75-.5*i/L);d[i]=lp*e;}}verb=ac.createConvolver();verb.buffer=b;const vg=ac.createGain();vg.gain.value=.5;verb.connect(vg).connect(muf);
  echo=ac.createDelay(1);echo.delayTime.value=.33;const fb=ac.createGain(),ef=ac.createBiquadFilter(),eg=ac.createGain();fb.gain.value=.34;ef.type='lowpass';ef.frequency.value=2600;eg.gain.value=.3;echo.connect(ef).connect(fb).connect(echo);ef.connect(eg).connect(muf);
  noise=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const n=noise.getChannelData(0);for(let i=0;i<n.length;i++)n[i]=Math.random()*2-1;setVol();beds(); }
export function initAudio(){ if(ac){ac.resume?.();return;}try{setup(new(window.AudioContext||window.webkitAudioContext)());}catch{ac=null;return;}setInterval(tick,80);document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend?.():ac.resume?.();}); }
export function setVol(){if(!ac)return;mus.gain.value=vol.music*2.1;sfx.gain.value=vol.sfx*2;amb.gain.value=vol.sfx*.9;}
const ready=()=>ac&&live&&ac.state!=='closed'&&ac.state!=='suspended';
// ---------- building blocks
const env=(t,a,d,g,s=0,r=.05)=>{const x=ac.createGain(),v=x.gain;v.setValueAtTime(.0001,t);v.linearRampToValueAtTime(g,t+a);if(s){v.exponentialRampToValueAtTime(Math.max(.0002,g*s),t+a+(d-a)*.5);v.setValueAtTime(Math.max(.0002,g*s),t+Math.max(a+.01,d-r));}v.exponentialRampToValueAtTime(.0001,t+d+(s?r:0));return x;};
const osc=(t,type,f,d,to,cents=0)=>{const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(18,to),t+d);o.detune.value=cents;o.start(t);o.stop(t+d+.12);return o;};
const filt=(type,f,q=.8,t,to,d)=>{const x=ac.createBiquadFilter();x.type=type;x.frequency.automationRate=x.Q.automationRate=x.gain.automationRate=x.detune.automationRate='k-rate';x.frequency.value=f;x.Q.value=q;if(to){x.frequency.setValueAtTime(f,t);x.frequency.exponentialRampToValueAtTime(to,t+d);}return x;};
const pan=p=>{if(!ac.createStereoPanner)return ac.createGain();const x=ac.createStereoPanner();x.pan.value=p;return x;};
const send=(n,dst,w=0,e=0)=>{n.connect(dst);if(w){const g=ac.createGain();g.gain.value=w;n.connect(g).connect(verb);}if(e){const g=ac.createGain();g.gain.value=e;n.connect(g).connect(echo);}};
function nz(t,d,g,f,o={}){const s=ac.createBufferSource();s.buffer=noise;s.loop=true;const x=filt(o.type||'bandpass',f,o.q??.9,t,o.to,d),v=env(t,o.a??.004,d,g*1.5),p=pan(o.pan||0);s.connect(x).connect(v).connect(p);send(p,o.dst||sfx,o.wet||0);s.start(t,rnd(1.5));s.stop(t+d+.1);}
function tone(t,m,d,g,o={}){const f=hz(m),v=env(t,o.a??.006,d,g,o.s||0),x=osc(t,o.w||'sine',f,d,o.to!=null?hz(m+o.to):0,o.c||0),p=pan(o.pan||0);(o.f?x.connect(filt('lowpass',o.f,o.q||.8,t,o.ft,d)):x).connect(v).connect(p);send(p,o.dst||sfx,o.wet||0,o.echo||0);return x;}
const fm=(t,m,d,g,ratio,idx,o={})=>{const f=hz(m),c=osc(t,'sine',f,d,o.to!=null?hz(m+o.to):0),md=osc(t,'sine',f*ratio,d),mg=ac.createGain();mg.gain.setValueAtTime(f*idx,t);mg.gain.exponentialRampToValueAtTime(Math.max(.01,f*idx*.02),t+d*(o.md||.6));md.connect(mg).connect(c.frequency);const v=env(t,o.a??.003,d,g),p=pan(o.pan||0);c.connect(v).connect(p);send(p,o.dst||sfx,o.wet||0,o.echo||0);};
// ---------- instruments: (time, midi, length, gain, destination)
const vib=(o,t,d,hzv=5.4,c=16)=>{const l=osc(t,'sine',hzv,d),g=ac.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(c,t+Math.min(.35,d*.6));l.connect(g).connect(o.detune);};
const I={
 flute(t,m,d,g,b){const o=tone(t,m,d,g,{w:'triangle',a:.05,s:.8,dst:b,wet:.45,echo:.3,f:3200});vib(o,t,d);tone(t,m+12,d,g*.12,{a:.07,s:.6,dst:b});nz(t,Math.min(.16,d),g*.22,hz(m)*2.5,{q:2,dst:b,a:.02});},
 whistle(t,m,d,g,b){const o=tone(t,m+12,d,g*.62,{a:.03,s:.75,dst:b,wet:.4,echo:.35});vib(o,t,d,6,20);nz(t,.07,g*.16,hz(m+12),{q:5,dst:b});},
 ocarina(t,m,d,g,b){const o=tone(t,m+12,d,g*.8,{a:.04,s:.7,dst:b,wet:.6,echo:.4});vib(o,t,d,4.6,12);tone(t,m+24,d,g*.07,{a:.05,s:.5,dst:b});},
 reed(t,m,d,g,b){for(const c of[-7,7]){const o=tone(t,m,d,g*.34,{w:'sawtooth',a:.03,s:.8,f:1500,ft:900,q:2.2,c,dst:b,wet:.3,echo:.2});vib(o,t,d,5.8,14);}tone(t,m,d,g*.3,{w:'square',a:.03,s:.7,f:1100,dst:b});},
 bell(t,m,d,g,b){fm(t,m+12,Math.max(1.4,d*1.7),g*.6,3.5,1.5,{dst:b,wet:.7,echo:.45});tone(t,m+24,.7,g*.12,{dst:b,wet:.5});},
 harp(t,m,d,g,b){tone(t,m,Math.max(.8,d*1.3),g*.72,{w:'triangle',a:.003,dst:b,wet:.5,echo:.3,f:4200,ft:700});tone(t,m+12,.4,g*.2,{a:.002,dst:b});},
 brass(t,m,d,g,b){for(const[c,k]of[[-9,1],[8,1],[0,.7]]){const v=env(t,.028,d,g*.26*k,.75),x=filt('lowpass',500,1.4),o=osc(t,'sawtooth',hz(m),d,0,c);x.frequency.setValueAtTime(450,t);x.frequency.linearRampToValueAtTime(2900,t+.07);x.frequency.exponentialRampToValueAtTime(1300,t+d);o.connect(x).connect(v);send(v,b,.3,.14);if(d>.3)vib(o,t,d,5.6,12);}tone(t,m-12,d,g*.2,{w:'triangle',a:.02,s:.8,dst:b});},
 saw(t,m,d,g,b){for(const c of[-13,0,12])tone(t,m,d,g*.25,{w:'sawtooth',a:.008,s:.7,c,f:3400,ft:1500,dst:b,wet:.22,echo:.28});tone(t,m-12,d,g*.18,{w:'square',a:.008,s:.6,f:900,dst:b});},
 choir(t,m,d,g,b){for(const[c,p]of[[-11,-.4],[0,0],[11,.4]]){const v=env(t,.09,d,g*.5,.85,.12),o=osc(t,'sawtooth',hz(m),d,0,c),z=pan(p);vib(o,t,d,4.8,16);for(const[f,q,k]of[[620,5,1],[1080,7,.55],[2600,8,.18]]){const x=filt('bandpass',f,q),w=ac.createGain();w.gain.value=k;o.connect(x).connect(w).connect(v);}v.connect(z);send(z,b,.75,.2);}},
 pluck(t,m,d,g,b,p=0){tone(t,m,.42,g,{w:'triangle',a:.002,f:3800,ft:500,dst:b,wet:.25,echo:.2,pan:p});tone(t,m,.11,g*.35,{w:'sawtooth',a:.001,f:2600,ft:400,dst:b,pan:p});},
 marimba(t,m,d,g,b,p=0){tone(t,m,.4,g*1.1,{a:.002,dst:b,wet:.3,echo:.15,pan:p});tone(t,m+19,.07,g*.4,{a:.001,dst:b,pan:p});nz(t,.025,g*.3,1500,{dst:b,pan:p});},
 glass(t,m,d,g,b,p=0){fm(t,m+12,1.1,g*.5,2.76,.9,{dst:b,wet:.7,echo:.5,pan:p});},
 pulse(t,m,d,g,b,p=0){tone(t,m,.15,g*.55,{w:'square',a:.002,f:2400,ft:600,q:3,dst:b,echo:.22,pan:p});},
};
const D={
 kick(t,g,b){tone(t,41,.24,g,{a:.002,to:-19,dst:b});nz(t,.02,g*.3,2600,{dst:b});}, boom(t,g,b){tone(t,36,.75,g,{a:.003,to:-14,dst:b,wet:.35});nz(t,.24,g*.35,190,{type:'lowpass',dst:b,wet:.3});},
 snare(t,g,b){nz(t,.17,g*.8,1900,{q:.6,dst:b,wet:.18});tone(t,55,.1,g*.5,{w:'triangle',to:-9,dst:b});}, clap(t,g,b){for(const k of[0,.012,.026])nz(t+k,.1,g*.5,1400,{q:1.2,dst:b,wet:.2});},
 hat(t,g,b,o){nz(t,o?.16:.035,g*.5,8600,{type:'highpass',dst:b,pan:.25});}, shake(t,g,b){nz(t,.06,g*.34,5400,{q:1.4,a:.018,dst:b,pan:-.3});}, rim(t,g,b){tone(t,83,.04,g*.5,{w:'triangle',dst:b,wet:.2});nz(t,.03,g*.4,2500,{q:3,dst:b});},
 tom(t,g,b,m=45){tone(t,m,.3,g*.85,{a:.002,to:-8,dst:b,wet:.25});nz(t,.05,g*.16,500,{dst:b});}, block(t,g,b,m=76){tone(t,m,.07,g*.6,{a:.001,dst:b,wet:.35});}, anvil(t,g,b){fm(t,79,.5,g*.3,1.41,3.2,{dst:b,wet:.5});nz(t,.04,g*.3,4200,{q:2,dst:b});},
 sleigh(t,g,b){for(const k of[0,.018])nz(t+k,.09,g*.24,7400,{q:4,dst:b,wet:.25,pan:.3});}, drip(t,g,b,m=84){tone(t,m,.12,g*.5,{a:.002,to:7,dst:b,wet:.8,echo:.6});}, crash(t,g,b){nz(t,1.5,g*.5,5200,{type:'highpass',dst:b,wet:.3});nz(t,.6,g*.24,900,{dst:b});},
};
// kits: sixteenth step -> hits. h is heat 0..1, bar counts from the start
const K={
 folk(t,s,b,h,n){if(s===0||s===10)D.kick(t,.24,b);if(s===4||s===12)D.rim(t,.16,b);if(s%2===0)D.shake(t,s%4?.17:.1,b);}, wood(t,s,b,h,n){if(s===0||s===7)D.tom(t,.17,b,40);if([3,6,11,14].includes(s))D.block(t,.09,b,s%2?72:79);if(s%4===2)D.shake(t,.1,b);},
 shanty(t,s,b,h,n){if(s%8===0)D.kick(t,.28,b);if(s%8===4)D.clap(t,.12,b);if(s%2===0)D.shake(t,s%4?.18:.08,b);}, drip(t,s,b,h,n){if(s===0)D.boom(t,.13,b);if((s*5+n*3)%13===0)D.drip(t,.14,b,79+(s*7+n)%12);},
 forge(t,s,b,h,n){if(s===0||s===6)D.boom(t,.2,b);if(s===8)D.anvil(t,.17,b);if(s%4===2)D.tom(t,.1,b,38);}, sleigh(t,s,b,h,n){if(s%4===0)D.sleigh(t,.2,b);if(s===0)D.boom(t,.11,b);}, pulse(t,s,b,h,n){if(s===0||s===2)D.boom(t,s?.1:.2,b);}, soft(t,s,b,h,n){if(s===0)D.kick(t,.15,b);if(s%4===2)D.shake(t,.11,b);},
 battle(t,s,b,h,n){if(s%8===0||s===6||h>.4&&s===14)D.kick(t,.42,b);if(s%8===4)D.snare(t,.27,b);if(s%2===0)D.hat(t,s%4?.17:.1,b,s===14);if(h>.55&&s%2)D.hat(t,.08,b);if(n%4===3&&s>11)D.tom(t,.24,b,52-(s-12)*4);},
 epic(t,s,b,h,n){if(s===0||s===8)D.boom(t,.4,b);if(s%8===0||s===6||s===11)D.kick(t,.38,b);if(s%8===4)D.snare(t,.29,b);if(s%4===2)D.hat(t,.13,b);if(h>.3&&s%2===0)D.tom(t,.13,b,40+(s*3)%8);if(n%8===0&&s===0)D.crash(t,.3,b);if(n%4===3&&s>9)D.tom(t,.26,b,55-(s-10)*3);},
 tribal(t,s,b,h,n){if([0,3,6,10,12].includes(s))D.tom(t,s?.24:.36,b,s?47:38);if(s%8===4)D.clap(t,.18,b);if([2,5,9,14].includes(s))D.block(t,.13,b,s%2?74:81);D.shake(t,s%4===2?.18:.07,b);if(h>.4&&s%8===0)D.boom(t,.3,b);},
 shantyfight(t,s,b,h,n){if(s%8===0||s===14)D.kick(t,.42,b);if(s%8===4){D.clap(t,.2,b);D.snare(t,.17,b);}if(s%2===0)D.shake(t,s%4?.24:.12,b);if(h>.4&&s===0)D.crash(t,.12,b);if(n%4===3&&s%2===0&&s>7)D.tom(t,.24,b,50-s);},
 waltzish(t,s,b,h,n){if(s===0||s===6||s===12)D.boom(t,s?.13:.3,b);if([3,9,15].includes(s))D.rim(t,.16,b);if(s%3===0)D.sleigh(t,.1,b);if(h>.35&&s%8===4)D.snare(t,.2,b);},
 forgefight(t,s,b,h,n){if(s%4===0)D.kick(t,.42,b);if(s===4||s===12)D.anvil(t,.27,b);if(s===0||s===10)D.boom(t,.32,b);if(s%2)D.hat(t,.08+h*.08,b);if(s%8===4)D.snare(t,.2,b);if(n%4===3&&s>11)D.tom(t,.28,b,44);},
};
// ---------- sequencer
let song=null,tune=null,bus=null,step=0,next=0,heat=0,want=0,nightK=0;
export const setHeat=v=>{want=v;};
export function music(i){ if(song===i)return;song=i??null;if(!ac)return;const t=ac.currentTime;if(bus){const o=bus;o.gain.cancelScheduledValues(t);o.gain.setValueAtTime(o.gain.value,t);o.gain.linearRampToValueAtTime(0,t+.7);if(live)setTimeout(()=>o.disconnect(),1800);bus=null;}heat=want=0;if(i==null){tune=null;return;}start(t); }
function start(t){ bus=ac.createGain();bus.gain.setValueAtTime(0,t);bus.gain.linearRampToValueAtTime(1,t+(SONGS[song].fight?.08:1.1));bus.connect(mus);tune=compose(song);step=0;next=t+.12;echo.delayTime.setTargetAtTime(60/SONGS[song].bpm*.75,t,.1); }
export const curSong=()=>song;
export const audioState=()=>({state:ac?.state,song,heat,step});
// one sixteenth of music at time t
export function beat(t){ const g=SONGS[song],n=step>>4,s=step&15,sp=15/g.bpm,b=bus,f=g.fight,form=n%16,ch=g.chords[n%8],h=heat,full=n>=(f?1:2),P=(d,o=0)=>pitch(g,d)+o,sw=s%2?sp*(g.swing||0)*2:0;t+=sw;
  if(s===0){const L=sp*15.5,k=(g.pad??.6)*(f?.026:.034);for(const[i,q]of[0,2,4,h>.5?7:null].entries())if(q!=null)for(const c of[-8,8])tone(t,P(ch+q,ch>4?-12:0),L,k,{w:'sawtooth',a:f?.05:.5,s:.85,c,f:f?1500+h*1500:900,dst:b,wet:.5,pan:(i-1)*.35*(c>0?1:-1)});}
  // bass
  if(f){const pat=[0,0,7,0,0,7,0,4];if(s%2===0){const d=pat[s>>1];tone(t,P(ch,-24)+(d===7?12:d===4?7:0),sp*1.8,.15,{w:'sawtooth',a:.004,f:620+h*700,ft:180,q:4,dst:b});tone(t,P(ch,-24),sp*1.6,.13,{w:'sine',dst:b});}}else if(s===0||s===10||(s===6&&form%2)){tone(t,P(ch+(s===10?4:0),-24),sp*(s?4:8),.17,{w:'triangle',a:.012,s:.6,dst:b});if(g.low&&s===0)tone(t,P(ch,-36),sp*15,.13,{a:.1,s:.9,dst:b});}
  // moving middle voice
  const ap=f?[0,2,4,7,4,2,7,4]:[0,4,2,7,4,9,7,4];if(f?true:s%2===0){const q=ap[(f?s:s>>1)%8];if(!(f&&s%4===3&&h<.35))I[g.arp](t,P(ch+q,f?0:0),sp*2,(f?.034:.052)*(s%4===0?1.25:1),b,Math.sin(step*.7)*.5);}
  if(full&&K[g.kit])K[g.kit](t,s,b,h,n);if(f&&n===0&&s===0)D.crash(t,.34,b);
  // tune, and a second voice when things heat up
  if(full)for(const[p,l,d]of tune[(n-(f?1:2)+16)%16])if(p===s){const m=P(d),len=sp*l*.94;I[g.lead](t,m+(f?(g.key<56?12:0):g.key>58?0:12),len,f?.15:.13,b);if(h>.6)I[g.lead==='brass'?'choir':'brass'](t,P(d-2),len,.06,b);else if(!f&&form>=8&&form<12)I.harp(t,P(d+2,0),len,.045,b);}
  step++;next+=sp;heat+=(want-heat)*.06; }
let chirp=0;
function tick(){ if(!ready())return;const now=ac.currentTime;if(song!=null&&!bus)start(now);if(song!=null){if(next<now-.4)next=now+.05;let k=0;while(next<now+.3&&k++<24)beat(next);}if(now>chirp){chirp=now+life(now);} }
// ---------- places: steady beds plus small living sounds
const BED={};let place={},spot='none';
function beds(){for(const[k,type,f,q]of[['wind','bandpass',420,.6],['sea','lowpass',520,.5],['deep','lowpass',170,1],['rain','highpass',2800,.4],['fire','lowpass',260,.8],['crowd','bandpass',620,.8]]){const s=ac.createBufferSource(),x=filt(type,f,q),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();s.buffer=noise;s.loop=true;s.playbackRate.value=k==='sea'?.7:k==='fire'?.5:1;g.gain.value=0;l.frequency.value={wind:.11,sea:.13,deep:.07,rain:.3,fire:.9,crowd:.35}[k];lg.gain.value=f*({wind:.5,sea:.45,crowd:.2}[k]||.12);l.connect(lg).connect(x.frequency);s.connect(x).connect(g).connect(amb);s.start();l.start();BED[k]=g;}}
const SPOTS={none:{},r0:{wind:.05},r1:{wind:.045},r2:{wind:.05,sea:.24},r3:{wind:.03,deep:.1},r4:{wind:.05,fire:.24},r5:{wind:.15},r6:{wind:.06,deep:.2},water:{sea:.32,wind:.05},air:{wind:.24},deep:{deep:.5},home:{fire:.1},stormsea:{sea:.36,rain:.13,wind:.12},forge:{fire:.5,deep:.2},cup:{crowd:.17,wind:.03},void:{deep:.4,wind:.09},ice:{wind:.19}};
export function ambience(k,night=0){nightK=night;if(k===spot||!ac)return;spot=k;const t=ac.currentTime,p=SPOTS[k]||{};for(const b in BED)BED[b].gain.setTargetAtTime(p[b]||0,t,.7);muf.frequency.setTargetAtTime(k==='deep'?1500:19000,t,.35);}
function life(t){const d=amb,p=rnd(-.8,.8);const bird=(m,n)=>{for(let i=0;i<n;i++)tone(t+i*rnd(.09,.16),m+rnd(-2,3),.09,.05,{to:rnd(-5,6),dst:d,wet:.5,pan:p});};const night=nightK>.5;
  switch(spot){case'r0':case'r1':if(night){for(let i=0;i<4;i++)tone(t+i*.055,96+(spot==='r1'?-4:0),.04,.02,{w:'triangle',dst:d,pan:p});if(Math.random()<.08){tone(t,62,.35,.06,{to:-2,a:.05,dst:d,wet:.8,pan:p});tone(t+.5,62,.6,.06,{to:-3,a:.05,dst:d,wet:.8,pan:p});}return rnd(.5,1.5);}bird(rnd(86,97),2+rnd(4)|0);return rnd(1.4,4);
   case'r2':case'water':if(Math.random()<.5)for(let i=0;i<3;i++)tone(t+i*.24,82-i,.2,.032,{w:'sawtooth',to:-5,f:2200,dst:d,wet:.5,pan:p});else nz(t,2,.1,500,{to:1700,a:.8,dst:d,pan:p});return rnd(3,7);
   case'r3':for(let i=0;i<2;i++)tone(t+i*.17,47+rnd(5),.13,.09,{w:'sawtooth',f:520,q:5,to:3,dst:d,wet:.4,pan:p});if(night)tone(t+.6,98,.05,.015,{dst:d,pan:-p});return rnd(1,3.4);
   case'r4':case'forge':case'home':for(let i=0;i<4;i++)nz(t+rnd(.4),.018,.13,rnd(1800,4800),{q:3,dst:d,pan:rnd(-.6,.6)});return rnd(.2,.8);
   case'r5':case'ice':fm(t,rnd(88,102),1.5,.02,2.7,1,{dst:d,wet:.9,pan:p});return rnd(2,5);case'r6':case'void':fm(t,rnd(40,55),3,.05,1.5,2,{a:.8,dst:d,wet:1,pan:p});return rnd(2.5,6);
   case'deep':for(let i=0;i<5;i++)tone(t+i*rnd(.05,.1),68+i*2+rnd(6),.08,.06,{to:9,dst:d,wet:.4,pan:p});return rnd(.8,2.6);case'stormsea':if(Math.random()<.3)S.thunder(t,d);return rnd(1.5,4);
   case'cup':for(let i=0;i<3;i++)tone(t+rnd(.3),rnd(62,74),.4,.02,{w:'sawtooth',f:1200,to:rnd(2,6),a:.09,dst:d,wet:.4,pan:rnd(-.8,.8)});return rnd(.3,1);} return 2; }
// ---------- effects
const chord=(t,a,g,gap=.07,o={})=>a.forEach((m,i)=>fm(t+i*gap,m,o.d||.7,g,o.r||3,o.i||1.1,{wet:.5,pan:(i/(a.length-1||1)-.5)*.6,...o}));
const boomy=(t,g=.5,m=38)=>{tone(t,m,.5,g,{to:-15,a:.002});nz(t,.32,g*.7,260,{type:'lowpass',to:80});};
export const S={
 ui:t=>{tone(t,84,.05,.1,{w:'triangle'});tone(t+.018,91,.05,.05);},ok:t=>{fm(t,79,.3,.13,2,.8,{wet:.25});fm(t+.065,86,.42,.13,2,.8,{wet:.3});},back:t=>{fm(t,79,.2,.1,2,.7);fm(t+.055,72,.25,.1,2,.7,{wet:.2});},open:t=>{nz(t,.22,.12,900,{to:4200});chord(t+.02,[67,74,79],.07,.045);},type:t=>tone(t,rnd(74,79),.028,.045,{w:'triangle'}),
 hit:t=>{nz(t,.13,.55,900,{to:240});tone(t,50,.17,.42,{to:-18,a:.001});nz(t,.03,.3,4200);},crit:t=>{boomy(t,.55,43);nz(t,.24,.6,2400,{to:300});fm(t,88,.7,.16,1.41,4,{wet:.5});tone(t,62,.24,.2,{w:'sawtooth',to:-24,f:3000});},weak:t=>{nz(t,.08,.28,480);tone(t,53,.08,.16,{to:-7});},
 cast:t=>{tone(t,60,.45,.12,{to:19,a:.05,wet:.4});tone(t,67,.45,.08,{to:19,a:.08,wet:.4});nz(t,.42,.12,700,{to:6000,a:.18});},throw:t=>nz(t,.24,.3,500,{to:2900,a:.07,q:1.6}),slash:t=>{nz(t,.15,.42,5200,{to:900,q:1.5,a:.012});fm(t+.015,98,.2,.05,1.7,2);},
 zap:t=>{for(let i=0;i<6;i++)nz(t+i*.034+rnd(.012),.045,.42,rnd(1800,6500),{q:2.4,pan:rnd(-.5,.5)});tone(t,88,.24,.14,{w:'sawtooth',to:-34,f:5000});},wave:t=>{nz(t,.85,.42,300,{to:2300,a:.26,type:'lowpass',wet:.2});nz(t+.3,.6,.2,3400,{a:.09,to:900});},fire:t=>{nz(t,.7,.46,240,{to:1500,type:'lowpass',a:.09});for(let i=0;i<7;i++)nz(t+rnd(.55),.02,.26,rnd(2000,5200),{q:3});},
 heal:t=>chord(t,[72,76,79,84,88],.13,.07,{r:2}),up:t=>chord(t,[67,71,74],.13,.05,{d:.35,r:2}),down:t=>[67,63,58].forEach((m,i)=>tone(t+i*.07,m,.17,.15,{w:'triangle',to:-2,wet:.2})),
 level:t=>{chord(t,[67,71,74,79,83,86],.13,.065,{r:2});nz(t,.5,.1,3000,{to:9000,a:.3});},faint:t=>{tone(t,64,.8,.25,{w:'triangle',to:-26,wet:.3});nz(t+.35,.4,.2,500,{to:120});},joy:t=>chord(t,[79,83,86],.09,.05,{d:.25}),
 sway:t=>{fm(t,86,.8,.14,2.76,.9,{wet:.5});fm(t+.012,93,.6,.05,2.76,.9,{wet:.5});nz(t,.03,.1,3000);},free:t=>{fm(t,91,.5,.14,1.41,4,{wet:.4});nz(t,.28,.4,1500,{to:5000});tone(t,60,.2,.2,{to:14});},
 caught:t=>{const k=[74,81,79,83,86,90];k.forEach((m,i)=>{const a=t+[0,.18,.36,.48,.62,.62][i];fm(a,m,1.3,.15,2,1,{wet:.6});if(i>2)I.brass(a,m-12,i===3?.13:.8,.13,sfx);});boomy(t+.62,.34);D.crash(t+.62,.24,sfx);},
 win:t=>{[[0,74],[.16,79],[.32,78],[.48,83],[.8,86]].forEach(([a,m],i,q)=>{const l=i===4?1.3:.17;I.brass(t+a,m-12,l,.18,sfx);fm(t+a,m,l+.4,.09,2,1,{wet:.5});});for(const m of[62,66,69])I.brass(t+.8,m,1.3,.09,sfx);for(const a of[0,.48,.8])D.boom(t+a,.4,sfx);D.crash(t+.8,.3,sfx);},
 enter:t=>{nz(t,.6,.3,300,{to:5200,a:.4});for(let i=0;i<7;i++)tone(t+i*.05,45+i*3,.14,.1,{w:'sawtooth',f:1900});boomy(t+.42,.6,36);D.crash(t+.42,.36,sfx);},
 beacon:t=>{nz(t,1.5,.36,150,{to:3800,a:.5,type:'lowpass',wet:.3});MOTIF.forEach(([p,,d],i)=>fm(t+.12+p*.085,62+[0,2,4,5,7,9,11][d%7]+12,2.4,.16,2,1.1,{wet:.8}));[50,57,62,66,69].forEach((m,i)=>I.choir(t+.5+i*.07,m,2.2,.1,sfx));boomy(t+.5,.5,34);},
 pick:t=>chord(t,[86,93,98],.12,.055,{d:.45,r:2}),coin:t=>{fm(t,95,.3,.11,2.76,1.4,{wet:.3});fm(t+.07,100,.5,.11,2.76,1.4,{wet:.3});},
 step:t=>S.type(t),grass:t=>nz(t,.075,.1,rnd(1500,2300),{q:.7,a:.014,pan:rnd(-.2,.2)}),sand:t=>nz(t,.1,.1,rnd(700,1000),{a:.02}),snow:t=>{nz(t,.11,.13,rnd(2600,3400),{q:2,a:.022});nz(t+.035,.05,.07,1300);},stone:t=>{nz(t,.03,.17,rnd(1700,2300),{q:2.2});tone(t,52,.04,.07);},ash:t=>nz(t,.09,.13,rnd(420,640),{a:.01}),paddle:t=>{nz(t,.24,.17,700,{to:2100,a:.05});tone(t,74,.08,.05,{to:8});},
 jump:t=>{tone(t,62,.15,.14,{to:11});nz(t,.1,.12,900,{to:2400});},hop2:t=>{tone(t,69,.22,.16,{to:14,wet:.3});chord(t,[86,91],.06,.04,{d:.3});nz(t,.18,.2,1200,{to:5000});},flap:t=>{nz(t,.17,.3,330,{to:900,a:.05,type:'lowpass'});nz(t+.1,.1,.12,1400);},land:t=>{nz(t,.12,.3,320,{type:'lowpass'});tone(t,45,.1,.2,{to:-8});},splash:t=>{nz(t,.5,.5,900,{to:300,a:.01});nz(t+.05,.6,.22,4200,{to:1500,a:.05,wet:.2});for(let i=0;i<5;i++)tone(t+.12+i*.07,72+rnd(10),.07,.07,{to:7});},
 blink:t=>{tone(t,84,.16,.13,{to:-26,wet:.5});nz(t,.17,.2,6000,{to:500});tone(t+.13,58,.24,.15,{to:29,wet:.6});},dash:t=>{nz(t,.38,.42,400,{to:3400,a:.06});boomy(t,.3,43);},
 block:t=>{fm(t,84,.4,.2,1.41,2.4,{wet:.35});nz(t,.05,.3,3200);tone(t,57,.12,.2,{to:-6});},perfect:t=>{fm(t,91,.9,.2,2,1.6,{wet:.6});fm(t+.05,98,.9,.13,2,1.4,{wet:.6});boomy(t,.26,48);},spark:t=>fm(t,rnd(90,95),.25,.12,2.76,1.2,{wet:.3}),
 flare:t=>{nz(t,.8,.5,200,{to:5000,a:.5});[62,69,74,78,81,86].forEach((m,i)=>fm(t+.25+i*.05,m,1.2,.14,2,1.6,{wet:.6}));boomy(t+.55,.7,34);D.crash(t+.55,.4,sfx);I.brass(t+.55,62,.9,.2,sfx);},
 heart:t=>{tone(t,38,.2,.55,{to:-7,a:.004});tone(t+.17,35,.26,.42,{to:-7,a:.004});nz(t,.07,.16,140,{type:'lowpass'});},evorise:t=>{nz(t,1.2,.2,260,{to:3600,a:.9});[50,57,62].forEach((m,i)=>I.choir(t+i*.16,m,2.3,.07,sfx));[74,78,81,86].forEach((m,i)=>fm(t+.3+i*.13,m,1,.07,2,1,{wet:.7}));},evofold:t=>{for(let i=0;i<8;i++){nz(t+.12+i*.12,.1,.2,1500+i*260,{to:3200,a:.03,pan:i%2?.4:-.4});fm(t+.16+i*.12,[62,66,69,74,78,81,86,90][i],.8,.075,2,1,{wet:.6,pan:i%2?.3:-.3});}tone(t+1.18,45,.2,.3,{to:-7});},
 evoswell:t=>{nz(t,.6,.34,400,{to:8000,a:.5});for(const m of[62,66,69,73])tone(t,m,.6,.08,{w:'sawtooth',to:12,a:.35,f:2600,wet:.4});},evobloom:t=>{boomy(t,.7,34);D.crash(t,.42,sfx);nz(t,.9,.26,5000,{to:900,wet:.3});[50,62,66,69,74].forEach(m=>I.choir(t+.02,m,2,.11,sfx));for(const m of[50,57,62])I.brass(t+.02,m,1.1,.13,sfx);MOTIF.forEach(([p,,d],i)=>fm(t+.16+p*.075,74+[0,2,4,5,7,9,11][d%7]+(d>6?12:0),1.6,.15,2,1.2,{wet:.7}));for(let i=0;i<9;i++)fm(t+.4+i*.07,rnd(88,104),.6,.035,2.76,1.2,{wet:.7,pan:rnd(-.8,.8)});},
 stir:t=>{boomy(t,.7,33);nz(t,1.1,.32,110,{type:'lowpass',a:.1});I.brass(t+.05,50,.8,.16,sfx);I.brass(t+.05,56,.8,.12,sfx);D.crash(t,.34,sfx);},thunder:(t,d)=>{nz(t,.09,.7,2600,{dst:d||sfx});nz(t+.05,1.9,1.3,150,{type:'lowpass',to:50,dst:d||sfx,wet:.3});},clang:t=>{D.anvil(t,.5,sfx);boomy(t,.26,41);},cheer:t=>{nz(t,1.4,.24,900,{to:1500,a:.3,q:.6});for(let i=0;i<9;i++)tone(t+rnd(.4),rnd(62,78),.7,.03,{w:'sawtooth',f:1500,to:rnd(2,7),a:.12,pan:rnd(-.8,.8)});},door:t=>{nz(t,.06,.3,340);tone(t+.05,50,.2,.12,{w:'sawtooth',f:500,to:4});nz(t+.24,.05,.32,220);},place:t=>{tone(t,55,.09,.26,{to:-6});nz(t,.05,.22,700);fm(t+.04,86,.25,.07,2,.8);},
};
// each Light has its own voice for gathering and for landing
const T={ember:{c:t=>S.fire(t),h:(t,b)=>{nz(t,.45,.5,1600,{to:200,type:'lowpass'});for(let i=0;i<6;i++)nz(t+rnd(.3),.02,.32,rnd(2000,5000),{q:3});}},tide:{c:t=>S.wave(t),h:t=>{nz(t,.4,.5,1200,{to:280});for(let i=0;i<6;i++)tone(t+i*.035,66+rnd(14),.08,.1,{to:9});}},bloom:{c:t=>{nz(t,.4,.17,2600,{a:.16,q:1.6});for(let i=0;i<5;i++)tone(t+i*.05,69+i*3,.13,.1,{w:'triangle',wet:.3});},h:t=>{D.block(t,.5,sfx,62);D.block(t+.03,.4,sfx,69);nz(t,.17,.36,2300,{to:900});}},storm:{c:t=>{tone(t,40,.55,.14,{w:'sawtooth',to:26,f:1700});for(let i=0;i<5;i++)nz(t+i*.09,.03,.22,4000,{q:3});},h:t=>S.zap(t)},stone:{c:t=>nz(t,.6,.4,120,{to:320,a:.3,type:'lowpass'}),h:t=>{boomy(t,.6,37);for(let i=0;i<5;i++)nz(t+.05+i*.045,.05,.3,rnd(400,1100),{q:2});}},frost:{c:t=>chord(t,[86,91,95,98],.07,.07,{r:2.76}),h:t=>{for(let i=0;i<8;i++)fm(t+i*.022,rnd(84,104),.4,.07,2.76,2,{wet:.4,pan:rnd(-.6,.6)});nz(t,.1,.36,5200);}},shade:{c:t=>{tone(t,72,.7,.16,{to:-31,a:.2,wet:.6});nz(t,.65,.2,3000,{to:180,a:.35});},h:t=>{tone(t,38,.6,.4,{w:'triangle',to:-9});nz(t,.45,.34,260,{type:'lowpass',wet:.4});fm(t,51,.7,.12,1.5,4,{wet:.6});}},dawn:{c:t=>{[74,78,81].forEach((m,i)=>I.choir(t+i*.05,m,.5,.12,sfx));},h:t=>{chord(t,[86,90,93,98],.14,.02,{r:2});nz(t,.24,.24,4400,{to:9000});}}};
export const playType=(kind,type,big)=>{if(!ready()||!T[type])return;const t=ac.currentTime+.005;T[type][kind==='cast'?'c':'h'](t,big);if(kind==='hit'&&big)boomy(t,.5,35);};
const lastAt={};
export const play=k=>{if(!ready()||!S[k])return;const t=ac.currentTime;if(t-(lastAt[k]??-1)<.03)return;lastAt[k]=t;S[k](t+.005);};
// a voice per species: shape from its name, register from its size
export function cry(id,size=1){ if(!ready())return;voice(ac.currentTime+.01,id,size); }
export function voice(t,id,size=1){ let h=7;for(const c of id)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const b=(k,n)=>(h>>>k)%n,base=79-Math.min(3,size)*13+b(0,6),w=['triangle','square','sawtooth','sawtooth'][b(3,4)],n=2+b(5,3),g=.15;let a=t;for(let i=0;i<n;i++){const l=.09+b(7+i*2,5)*.032+(i===n-1?.08+size*.05:0),m=base+b(9+i*3,9)-4,sl=b(12+i*2,15)-7,v=env(a,.012,l,g*(w==='triangle'?.85:.8),.7),x=filt('bandpass',500+b(4+i,7)*260,2.2,a,700+b(8+i,8)*300,l),dry=ac.createGain();dry.gain.value=.45;for(const c of[-9,9]){const o=osc(a,w,hz(m),l,hz(m+sl),c);if(b(6,3)===0){const q=osc(a,'sine',24+b(2,20),l),qg=ac.createGain();qg.gain.value=110;q.connect(qg).connect(o.detune);}o.connect(x);o.connect(dry);}x.connect(v);dry.connect(filt('lowpass',2400)).connect(v);send(v,sfx,.25);if(size>1.2)tone(a,m-12,l*1.3,.14,{w:'triangle',to:sl/2});a+=l*(.72+b(3+i,3)*.16);}if(b(1,3)===0)nz(t,.07,.1,2600,{q:2}); }
// for tests: render straight into an offline context
export const _test={use(ctx){live=true;song=null;bus=null;tune=null;spot='none';for(const k in BED)delete BED[k];setup(ctx);},song(i){song=i;start(0);heat=want=_test.h||0;},pump(to){while(next<to)beat(next);},fx(k,t){S[k](t);},type(kind,ty,t){T[ty][kind](t,true);},spot(k){ambience(k,0);},life(k,t){spot=k;return life(t);},kinds:Object.keys(T),spots:Object.keys(SPOTS)};
