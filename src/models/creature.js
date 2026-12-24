import * as THREE from 'three';
import {Sculpt,P,mats,mix,toonMat,col} from '../core/toon.js';
import {SPECIES} from '../data/species.js'; import {SIG} from '../data/signatures.js';
const PI=Math.PI, cache=new Map();
// 0 young, 1 grown, 2 final or fully grown, 3 legend
const from={};for(const k in SPECIES)if(SPECIES[k].evolve)from[SPECIES[k].evolve[0]]=k;
export function tier(id){const s=SPECIES[id];if(s.legend)return 3;const pre=from[id];if(!pre)return s.look.size>=1.2?2:0;return s.evolve?1:2;}
// each type grows its own kind of blade, always pointing along +y
const KIT={ember:L=>[P.drop(),'#ff6a1f',{glow:true,to:'#ffe27a'},1,1],tide:L=>[P.drop(),L.accent,{to:mix(L.accent,'#ffffff',.5)},1.15,.35],bloom:L=>[P.drop(),'#2f7d3e',{to:'#b5e86a'},1.1,.4],storm:L=>[P.cone(4),'#ffc21f',{glow:true,to:'#fff7c4'},.8,.5],stone:L=>[P.cone(5),mix(L.dark,'#8d8478',.55),{to:'#e6ddcb'},1.05,1],frost:L=>[P.gem(),'#58b8ea',{to:'#f6feff'},.75,.75],shade:L=>[P.cone(6),L.dark,{to:L.accent},.85,.85],dawn:L=>[P.drop(),'#ffb84a',{glow:true,to:'#fff4c9'},.9,.35]};
function power(root,L,m,j,T,types){ const young=!T,K=young?.62:1; if(young)T=1; // youngsters wear small versions of the same gear
  const [t1,t2]=[types[0],types[1]||types[0]],b=L.bulk||1,claw='#f3ead8';
  const bl=(s,t,p,h,w,r,both=true)=>{const[g,c,o,kw,kz]=KIT[t](L);s[both?'two':'add'](g,c,p,[w*kw*(young?.85:1),h*K,w*kz*(young?.85:1)],r,o);};
  const on=(jn,fn)=>{if(!j[jn])return;const s=new Sculpt();fn(s);if(s.a.length||s.g.length)s.build(m,j[jn]);};
  const mark=mix(L.main,L.dark,.6),fang=(s,x,y,z,k=1)=>s.two(P.cone(6),'#ffffff',[x,y,z],[.018*k,.07*k*(young?.8:1),.018*k],[PI,0,0]); const big=T>1,pl=L.plan;
  const toes=(n0,y,z,sp,k=1)=>{for(let i=0;i<4;i++)on('leg'+i,s=>{for(const x of[-sp,0,sp])s.add(P.cone(6),claw,[x,y,z],[.024*k,.1*k,.024*k],[1.75,0,0]);});};
  if(pl==='quad'){ const lk=L.lanky,R=.34*(lk?.82:1);
    on('body',s=>{ if(!['wool','garden'].includes(L.back))for(let i=0;i<3;i++)s.two(P.ball(),mark,[.3*b*(lk?.8:1),.17,-.28+i*.2],[.12,.2,.04],[0,0,.5]);
      if(T){for(let i=0;i<(big?3:2);i++)bl(s,i%2?t2:t1,[(.36-i*.02)*b*(lk?.8:1),.2+i*.1,.27-i*.1],big?.34-i*.04:.22,.09,[-.55,0,-1.15+i*.28]);
        if(!lk)for(let i=0;i<5;i++){const a=(i-2)*.42;bl(s,t1,[Math.sin(a)*.3*b,-.14-Math.cos(a)*.07,.44],big?.3:.2,.09,[2.3,0,-a*.7],false);}
        if(['none','nub','spots','vents'].includes(L.back||'none'))for(let i=0;i<4;i++)bl(s,t2,[0,.37-(i>2?.05:0),.2-i*.19],(big?.34:.2)-Math.abs(i-1)*.04,.08,[-.55,0,0],false); } });
    if(T)toes(4,lk?-.76:-.44,lk?.13:.17,.055*b,big?1.3:1);
    on('head',s=>{if(T)fang(s,.075,-.15,R*1.02,big?1.5:1);if(big)bl(s,t1,[R*.95,-.02,-.12],.3,.075,[-1.5,0,-.7]);}); }
  if(pl==='biped'){ const R=L.cap?.27:.33;
    if(T)on('body',s=>{for(let i=0;i<(big?3:2);i++)bl(s,i%2?t2:t1,[.29*b,.25+i*.03,-.03-i*.07],big?.36-i*.05:.22,.09,[-.35,0,-1+i*.32]);
      if(big&&!L.mark)s.add(P.gem(),L.accent,[0,.1,.3*b],[.07,.11,.05],[0,0,0],{glow:true}); if(!L.back)for(let i=0;i<4;i++)bl(s,t2,[0,.28-i*.15,-.25*b],big?.34-i*.04:.2,.08,[-1.1-i*.15,0,0],false);});
    on('head',s=>{if(T&&!L.cap&&!L.hollow)fang(s,.06,L.snout==='star'?-.17:-.17,R*.98,big?1.6:1.1); if(T&&!L.hollow&&!L.cap&&!L.eyestalk)for(let i=0;i<(big?3:1);i++)bl(s,t1,[0,R*.95-i*.07,.06-i*.13],big?.4-i*.06:.24,.085,[-.75-i*.35,0,0],false); if(L.cap&&T)for(let i=0;i<6;i++){const a=i/6*2*PI+.5;bl(s,'shade',[Math.cos(a)*.5,.2,Math.sin(a)*.5],.26,.07,[Math.sin(a)*1.1,0,-Math.cos(a)*1.1],false);} if(big&&L.eyestalk)bl(s,t2,[R*.95,.02,-.08],.36,.1,[-.6,0,-1.1]);});
    if(T)for(const q of[1,-1])on(q>0?'armR':'armL',s=>{bl(s,t1,[q*.15*b,-.14,-.05],big?.34:.22,.075,[-2.2,0,q*-.55],false);if(!L.claws&&!L.hollow)for(let k=0;k<3;k++)s.add(P.cone(6),claw,[q*(.09+k*.045),-.35,.07],[.02,.1,.02],[PI-.25,0,0]);});
    if(T)for(let i=0;i<2;i++)on('leg'+i,s=>{for(const x of[-.06,0,.06])s.add(P.cone(6),claw,[x*b,-.16,.22],[.024,.1,.024],[1.75,0,0]);}); }
  if(pl==='bird'){ const R=.27; on('body',s=>{for(let i=0;i<3;i++)s.two(P.ball(),mark,[.27-.03*i,.12-i*.13,-.13],[.05,.05,.13]);});
    if(T){for(const q of[1,-1])on(q>0?'wingR':'wingL',s=>{for(let i=0;i<5;i++){const[g,c,o]=KIT[i%2?t2:t1](L);s.add(P.drop(),i%2?c:mix(L.main,L.dark,.45),[q*(.12+i*.035),-.2-i*.035+.06,-.2-i*.07],[.075,.52-i*.045,.03],[-2.25+i*.13,0,q*.12],i%2?o:{});}bl(s,t1,[q*.1,.16,.02],.3,.08,[-.6,0,-q*.7],false);});
      on('head',s=>bl(s,t1,[R*.8,.13,-.05],big?.36:.24,.07,[-1.15,0,-.45])); on('tail',s=>{for(const a of[-.45,0,.45])bl(s,a?t2:t1,[Math.sin(a)*.3,.02,-.4],.62,.07,[-1.65,0,a],false);}); toes(2,-.19,.11,.05,1.2);} }
  if(pl==='bug'){ on('head',s=>{ if(T){bl(s,t1,[0,.24,.12],big?.46:.3,.085,[.55,0,0],false);s.two(P.cone(6),claw,[.075,-.12,.24],[.03,.17,.03],[2.1,0,.45]);} });
    if(T)on('body',s=>{if(!['castle','pot'].includes(L.shell))for(let i=0;i<4;i++)bl(s,i%2?t2:t1,[.2,.24-i*.02,-.02-i*.12],.36-i*.04,.075,[-.7,0,-.75]);else bl(s,t2,[.36,.06,-.2],.36,.1,[-.9,0,-1.2]);if(L.fly)bl(s,t2,[0,-.02,-.5],.42,.1,[-1.9,0,0],false);});
    if(L.wings&&T)for(const q of[1,-1])on(q>0?'wingR':'wingL',s=>{for(let i=0;i<4;i++)bl(s,i%2?t2:t1,[q*(.86-i*.05),.42-i*.2,-.06],.3,.06,[0,0,-q*(.75+i*.4)],false);bl(s,t1,[q*.42,-.48,-.1],.5,.08,[PI,0,q*.25],false);});
    if(T&&L.pincers)for(const q of[1,-1])on(q>0?'armR':'armL',s=>{for(let i=0;i<3;i++)bl(s,t2,[q*.24,.13,.14+i*.13],.2,.055,[0,0,-q*.9],false);}); }
  if(pl==='fish'){ on('body',s=>{for(let i=0;i<3;i++)s.two(P.ball(),mark,[.2,.05,-.02-i*.13],[.035,.17-.03*i,.035],[-.3,0,.2]);if(T){for(let i=0;i<4;i++)bl(s,i%2?t2:t1,[0,.3-i*.03,.16-i*.17],.5-i*.07,.11,[-.75,0,0],false);bl(s,t1,[.2,-.2,.05],.44,.09,[-2.3,0,-.4]);fang(s,.09,-.14,.44,1.4);}});if(T)on('tail',s=>{bl(s,t2,[0,.3,-.24],.55,.1,[-.8,0,0],false);bl(s,t2,[0,-.3,-.24],.55,.1,[-PI+.8,0,0],false);}); }
  if(pl==='float'){ if(T)on('body',s=>{for(let i=0;i<8;i++){const a=i/8*2*PI+.39,y=L.glass?.52:.12,q=L.glass?.33:.42;bl(s,i%2?t2:t1,[Math.cos(a)*q,y,Math.sin(a)*q],i%2?.28:.42,.075,[Math.sin(a)*(L.glass?.35:1),0,-Math.cos(a)*(L.glass?.35:1)],false);}});}
  if(pl==='golem'){ on('body',s=>{if(T){for(let i=0;i<3;i++)bl(s,i%2?t2:t1,[.42,.32+i*.04,.02-i*.12],.5-i*.07,.13,[-.3,0,-.75+i*.25]);}for(const[x,y,a]of[[.24,.2,.5],[.29,-.12,-.6]])s.two(P.box(),L.accent,[x,y,.29],[.035,.2,.05],[0,.5,a],{glow:true});});on('head',s=>{if(T){bl(s,t1,[.16,.16,0],.36,.085,[-.2,0,-.65]);s.two(P.cone(5),claw,[.08,-.13,.2],[.03,.12,.03],[.15,0,0]);}}); }
  if(pl==='serpent'){ on('head',s=>{fang(s,.09,-.17,.29,T?2:1.2);if(T){bl(s,t2,[.17,.2,-.06],big?.6:.36,.075,[-1.15,0,-.35]);bl(s,t1,[.24,.04,-.05],big?.4:.26,.07,[-1.35,0,-.85]);}}); if(T)for(let i=1;i<8;i+=2)on('seg'+i,s=>bl(s,i%4===1?t1:t2,[.13-i*.007,.06,-.02],.34-i*.022,.06,[-.7,0,-.95])); }
  if(big){ const o=J(root,'orbit',[0,L.plan==='serpent'?.55:(j.bodyY||.5)+.05,0],m,s=>{const n=T>2?9:6;for(let i=0;i<n;i++){const a=i/n*2*PI;const[g,c,op,kw,kz]=KIT[i%2?t2:t1](L);s.add(g,c,[Math.cos(a)*.86,Math.sin(a*2)*.2+(i%2)*.1,Math.sin(a)*.86],[.085*kw+.015,i%2?.2:.31,.085*Math.max(kz,.5)],[.25,-a,-.35],{...op,glow:true});}},j); }
  if(T&&j.head&&j.head!==j.body){const st=!L.lanky&&pl!=='serpent',q=T>1?1:young?.15:.45;if(st)j.body.scale.set(1+.17*q,1+.13*q,1+.1*q);j.head.scale.setScalar(young?.96:[1,.9,st?.74:.86,.84][T]);} }
function gild(c,i){ const x=col(c),h={}; x.getHSL(h); return '#'+new THREE.Color().setHSL((h.h+.42+i*.03)%1,Math.min(1,h.s*.9+.15),h.l*.95+.03).getHexString(); }
// joint helper: a group at pos holding a sculpt
function J(parent,name,pos,m,fn,store){ const g=new THREE.Group(); g.position.set(...pos); g.name=name; const s=new Sculpt(); fn(s); s.build(m,g); parent.add(g); store[name]=g; g.userData.p=g.position.clone(); g.userData.r=g.rotation.clone(); return g; }
function eyes(head,m,store,L,{x=.2,y=.05,z=.38,r=.085,tilt=0,hollow=false}){
  const g=new THREE.Group(); const s=new Sculpt(); const big=L.bigeyes?1.55:1; r*=big;
  const T=L._t,ir=L.bigeyes?L.accent:mix(L.accent,'#ffffff',.12);
  if(T&&!hollow){ s.two(P.ball(),'#17101f',[x,y,z-.01],[r*1.06,r*1.0,r*.55],[0,.3,.3]).two(P.ball(),ir,[x,y-r*.06,z+.005],[r*.86,r*.8,r*.6],[0,.3,.3],{glow:true}).two(P.ball(),'#120a18',[x-r*.08,y-r*.04,z+r*.42],[r*.2,r*.62,r*.26],[0,.2,0]).two(P.ball(),'#ffffff',[x-r*.26,y+r*.24,z+r*.56],[r*.17,r*.17,r*.12],[0,0,0],{glow:true});
    g.userData.lid=1; const ls=new Sculpt();ls.two(P.ball(),mix(L.main,L.dark,.55),[x+r*.05,y+r*.82,z+r*.02],[r*1.42,r*.44,r*.85],[0,.3,.42]);ls.build(m,head); }
  else if(!hollow){ const k=L.bigeyes?1:1.1; s.two(P.ball(),'#17101f',[x,y,z],[r*1.0*k,r*1.12*k,r*.58],[0,.3,.12]).two(P.ball(),ir,[x,y-r*.1,z+r*.1],[r*.8*k,r*.86*k,r*.56],[0,.3,.12],{glow:true}).two(P.ball(),'#120a18',[x-r*.05,y-r*.04,z+r*.4],[r*.36,r*.54,r*.26],[0,.2,0]);
    for(const q of[1,-1])s.add(P.ball(),'#ffffff',[q*x-r*.24,y+r*.3,z+r*.58],[r*.24,r*.26,r*.14],[0,0,0],{glow:true});
    const ls=new Sculpt();ls.two(P.ball(),mix(L.main,L.dark,.62),[x+r*.04,y+r*1.0*k,z+r*.04],[r*1.32,r*.36,r*.8],[0,.3,.34]);ls.build(m,head); }
  else if(L.squint){ s.two(P.cap(1),L.dark,[x,y,z],[r*.28,r*.5,r*.28],[0,0,PI/2-.2]); }
  else if(hollow){ s.two(P.ball(),L.accent,[x,y,z],[r*.95,r*1.15,r*.4],[0,0,-.35],{glow:true}); }
  else{ if(L.bigeyes) s.two(P.ball(),L.accent,[x,y,z-.02],[r*1.05,r*1.1,r*.5],[0,.3,0]);
    s.two(P.ball(),'#1d1626',[x,y,z],[r*(L.bigeyes?.72:.82),r*(L.bigeyes?.8:1.12),r*.6],[0,.3,tilt]);
    s.two(P.ball(),'#ffffff',[x-r*.12,y+r*.42,z+r*.5],[r*.3,r*.34,r*.2],[0,0,0],{glow:true});
    s.two(P.ball(),ir,[x,y-r*.42,z+r*.12],[r*.56,r*.5,r*.52],[0,.3,0],{glow:true});
    s.add(P.ball(),'#ffffff',[x+r*.3,y-r*.35,z+r*.5],[r*.14,r*.14,r*.1],[0,0,0],{glow:true}); s.add(P.ball(),'#ffffff',[-x+r*.3,y-r*.35,z+r*.5],[r*.14,r*.14,r*.1],[0,0,0],{glow:true}); }
  s.build({...m,outline:null,shadow:false},g); head.add(g); store.eyes=g; }
let BLUSH=true; const cheeks=(s,c,x,y,z)=>BLUSH&&s.two(P.ball(),c,[x,y,z],[.075,.05,.03],[0,.5,0]);

function headExtras(s,L,R,cy=0){ // R = head radius
  const {main,belly,accent,dark}=L;
  if(L.ears==='round') s.two(P.ball(),main,[R*.68,cy+R*.72,-.02],[R*.3,R*.32,R*.16]).two(P.ball(),mix(belly,accent,.35),[R*.69,cy+R*.72,R*.08],[R*.18,R*.2,R*.1]);
  if(L.ears==='flop') s.two(P.ball(),mix(main,dark,.18),[R*1.05,cy+R*.12,-.04],[R*.42,R*.17,R*.22],[0,0,-.55]);
  if(L.ears==='long') s.two(P.cap(1),main,[R*.42,cy+R*1.45,-.08],[R*.2,R*.42,R*.13],[-.25,0,-.22]).two(P.cap(1),mix(belly,accent,.25),[R*.43,cy+R*1.45,R*.06-.05],[R*.11,R*.34,R*.08],[-.25,0,-.22]).two(P.ball(),accent,[R*.6,cy+R*2.15,-.24],[R*.17,R*.2,R*.13]);
  if(L.ears==='leaf') s.two(P.ball(),mix(main,belly,.3),[R*1.02,cy+R*.62,-.05],[R*.46,R*.17,R*.12],[0,.3,.55]);
  if(L.ears==='horn') s.two(P.cone(8),main,[R*.62,cy+R*1.1,-.03],[R*.24,R*.95,R*.24],[-.25,0,-.32]).two(P.cone(8),accent,[R*.78,cy+R*1.5,-.12],[R*.08,R*.3,R*.08],[-.25,0,-.32],{glow:true});
  const horn='#c9a672';
  if(L.horns==='curl') s.two(P.tor(.34,4.6),L.size>.9?'#b98f58':horn,[R*.86,cy+R*.42,-.06],[R*.36,R*.36,R*.42],[.2,PI/2+.25,.4]);
  if(L.horns==='great'){ s.two(P.tor(.32,4.9),'#a77c4a',[R*1.05,cy+R*.45,-.05],[R*.6,R*.6,R*.62],[.2,PI/2+.3,.4]); s.two(P.tor(.36,1.2),accent,[R*1.05,cy+R*.45,-.05],[R*.61,R*.61,R*.6],[.2,PI/2+.3,1.6]); }
  if(L.horns==='stub') s.two(P.cap(1),accent,[R*.36,cy+R*1.05,0],[R*.09,R*.18,R*.09],[-.1,0,-.3]);
  if(L.horns==='antler'||L.horns==='sun'){ const c=accent,gl={glow:true}; const seg=(p,l,r,w=.055)=>s.two(P.cap(1),c,p,[w,l,w],r,gl);
    seg([R*.55,cy+R*1.35,-.05],.2,[-.2,0,-.55]); seg([R*1.15,cy+R*2.05,-.12],.2,[-.1,0,-.35],.045); seg([R*.95,cy+R*1.65,.08],.11,[.9,0,-.2],.04); seg([R*1.55,cy+R*1.95,-.1],.12,[0,0,-1.1],.035); seg([R*1.25,cy+R*2.75,-.15],.11,[0,0,.25],.032);
    if(L.horns==='sun'){ s.add(P.tor(.09),accent,[0,cy+R*1.9,-.25],R*1.25,[0,0,0],gl); for(let i=0;i<12;i++){const a=i/12*2*PI;s.add(P.cone(4),i%2?'#ffd98a':accent,[Math.cos(a)*R*1.62,cy+R*1.9+Math.sin(a)*R*1.62,-.25],[R*.12,R*(i%2?.3:.5),R*.06],[0,0,a-PI/2],gl);} } }
  if(L.flower){ for(let i=0;i<5;i++){const a=i/5*2*PI;s.add(P.ball(),L.flower,[R*.55+Math.cos(a)*R*.17,cy+R*.88+Math.sin(a)*R*.1,R*.32+Math.sin(a)*.05],[R*.13,R*.1,R*.12]);} s.add(P.ball(),'#ffe27a',[R*.55,cy+R*.94,R*.38],R*.1); }
}
function bodyMark(s,L,y,z,r){ if(L.mark==='bolt'){ const c=L.accent; s.add(P.box(),c,[-.03,y+r*.17,z],[r*.17,r*.4,.05],[-.15,0,-.45]).add(P.box(),c,[.05,y-r*.14,z],[r*.17,r*.4,.05],[.05,0,-.45]); } }
function mane(s,L,R,cy){ if(L.mane==='cloud') for(let i=0;i<11;i++){const a=i/11*2*PI;s.add(P.ball(),i%2?'#eef3ff':'#d3dcf5',[Math.cos(a)*R*.95,cy+Math.sin(a)*R*.28,Math.sin(a)*R*.6-.02],R*(.32+.06*(i%3)));}
  if(L.mane==='shadow') for(let i=0;i<12;i++){const a=i/12*2*PI;s.add(P.cone(6),i%2?L.main:mix(L.main,L.accent,.18),[Math.cos(a)*R*.95,cy+.05,Math.sin(a)*R*.75],[R*.2,R*.85,R*.2],[Math.sin(a)*.9,0,-Math.cos(a)*.9]);} }

const PLANS={
 quad(root,L,m,j){ const b=L.bulk||1,lk=L.lanky,legL=lk?.62:.34,by=legL+.36,{main,belly,accent,dark}=L;
  J(root,'body',[0,by,0],m,s=>{
    s.add(P.ball(),main,[0,0,0],[.4*b*(lk?.82:1),.38*(lk?.85:1),.56],[0,0,0]).add(P.ball(),belly,[0,-.09,.03],[.35*b*(lk?.82:1),.31*(lk?.85:1),.5]);
    if(L.back==='wool'||L.back==='garden'){ const N=26;for(let i=0;i<N;i++){const t=i/N,a=i*2.4,h=1-t*1.05,r=Math.sqrt(Math.max(0,1-h*h));s.add(P.low(),mix(accent,i%3?'#8ccf6a':'#2f7a3e',(i%5)*.14),[Math.cos(a)*r*.41*b,h*.38+.04,Math.sin(a)*r*.52-.05],.145+.03*(i%3));} }
    if(L.back==='garden'){ s.add(P.cyl(.06,.09,8),'#7a5636',[0,.62,-.1],[1,.4,1],[.1,0,.1]).add(P.low(),'#4ea24f',[.02,.95,-.12],[.32,.26,.32]).add(P.low(),'#6fc05c',[-.18,.84,0],.18); for(const[x,y,z,c]of[[.25,.42,.15,'#ff8fb0'],[-.28,.38,-.2,'#ffd34d'],[.2,.4,-.4,'#fff'],[-.2,.42,.22,'#ff8fb0']])s.add(P.ball(),c,[x,y,z],[.07,.05,.07]); s.two(P.rock(),'#9a958c',[.36*b,.1,-.05],[.12,.16,.2]); }
    if(L.back==='vents'||L.back==='chimneys'){ const big=L.back==='chimneys'; for(const[x,z,h]of(big?[[.17,.12,.42],[-.17,.02,.52],[.1,-.28,.34],[-.14,-.32,.26]]:[[0,.12,.17],[0,-.2,.14]])){s.add(P.cyl(.75,1),'#5a4a4a',[x,.34+h/2,z],[.12,h,.12]).add(P.tor(.3),'#3b2f33',[x,.34+h,z],.1,[PI/2,0,0]).add(P.ball(),accent,[x,.34+h,z],[.075,.03,.075],[0,0,0],{glow:true});} s.add(P.ball(),accent,[0,-.02,.4],[.2*b,.17,.17],[0,0,0],{glow:true}); for(const x of[-.11,0,.11])s.add(P.box(),'#3b2424',[x*b,-.02,.55],[.03,.34,.05]); }
    if(L.back==='spots') for(const[x,y,z]of[[.2,.24,-.1],[-.22,.22,.08],[.1,.31,-.3],[-.08,.32,-.12],[.26,.12,-.32],[-.26,.12,-.28]])s.add(P.ball(),mix(belly,accent,.25),[x*.86*b,y*.92,z],[.05,.03,.055]);
    if(lk) s.add(P.cap(1),main,[0,.32,.42],[.13,.26,.14],[.45,0,0]).add(P.ball(),belly,[0,.14,.5],[.17,.2,.13]);
  },j);
  if(L.wingsb) for(const q of[1,-1]) J(j.body,q>0?'wingR':'wingL',[.25*q,.22,.1],m,s=>{for(let i=0;i<6;i++)s.add(P.ball(),i%2?accent:'#ffe3a0',[q*(.3+i*.12),.12+i*.1,-.1-i*.07],[.32-.02*i,.07,.1],[0,q*.3,q*(.35+.12*i)],{glow:i>3});},j);
  const hy=lk?.72:.24,hz=lk?.6:.55,R=.34*(lk?.82:1);
  J(j.body,'head',[0,hy,hz],m,s=>{ s.add(P.ball(),main,[0,.03,0],[R*1.05,R,R*.98]);
    if(L.back==='wool'||L.back==='garden') s.add(P.low(),accent,[0,R*.95,-.03],[R*.6,R*.38,R*.55]).add(P.low(),mix(accent,'#8ccf6a',.5),[R*.3,R*1.02,.06],R*.3);
    s.add(P.ball(),belly,[0,-.07,R*.72],[R*.56,R*.42,R*.5]).add(P.ball(),dark,[0,-.005,R*1.18],[.055,.04,.035]).add(P.tor(.13,1.6),dark,[0,-.09,R*1.14],[.05,.05,.05],[0,0,PI+.77]); cheeks(s,mix(accent,'#ff8a8a',.6),R*.72,-.06,R*.68); headExtras(s,L,R,.03);
  },j); eyes(j.head,m,j,L,{x:R*.52,y:.075,z:R*.82,r:.085});
  let n=0; for(const[x,z]of[[1,1],[-1,1],[1,-1],[-1,-1]]) J(root,'leg'+n++,[x*.22*b*(lk?.8:1),legL+.12,z*.32],m,s=>{ s.add(P.cap(1),main,[0,-legL*.42,0],[lk?.075:.12*b,legL*.42,lk?.075:.12*b]).add(P.ball(),dark,[0,-legL-.05,.02],[lk?.09:.13*b,.075,lk?.1:.15*b]);},j);
  J(j.body,'tail',[0,.12,-.52],m,s=>{ const t=L.tail;
    if(t==='puff')s.add(P.low(),L.back==='wool'||L.back==='garden'?accent:belly,[0,.05,-.06],.15); if(t==='nub')s.add(P.ball(),main,[0,.03,-.03],.13);
    if(t==='dandelion'){s.add(P.cap(1),accent,[0,.14,-.12],[.03,.16,.03],[-.6,0,0]);for(let i=0;i<34;i++){const y=1-i/17,a=i*2.4,r=Math.sqrt(Math.max(0,1-y*y));s.add(P.ball(),i%2?'#fffbe8':'#ffe88a',[Math.cos(a)*r*.24,.42+y*.24,-.3+Math.sin(a)*r*.24],.075);}}
    if(t==='flame')for(let i=0;i<6;i++)s.add(P.ball(),mix('#fff1c0',accent,i/5),[0,.05+i*.1,-.12-i*.1],[.13-.012*i,.2-.02*i,.13-.01*i],[-.8,0,0],{glow:true}); },j);
  j.bodyY=by; },
 biped(root,L,m,j){ const b=L.bulk||1,{main,belly,accent,dark}=L,by=.46;
  J(root,'body',[0,by,0],m,s=>{ s.add(P.ball(),main,[0,.02,0],[.31*b,.38,.28*b]).add(P.ball(),belly,[0,-.01,.07],[.24*b,.31,.23*b]); bodyMark(s,L,.02,.29*b,.3); mane(s,L,.34,.34);
    if(L.scarf) s.add(P.tor(.3),L.scarf,[0,.33,0],[.24,.24,.3],[PI/2,0,0]).add(P.box(),L.scarf,[.16,.2,.2],[.1,.26,.04],[-.2,.3,.25]);
    if(L.back==='pebbles')for(const[x,y,z,r]of[[0,.26,-.2,.13],[.12,.06,-.25,.11],[-.13,.04,-.25,.12],[0,-.14,-.25,.1]])s.add(P.rock(),mix(accent,'#ffffff',x+.15),[x,y,z*b],r,[x*9,y*7,0]);
    if(L.back==='slabs')for(let i=0;i<4;i++)s.add(P.box(),mix(accent,'#5d6c73',i*.2),[(i-1.5)*.15,.24-Math.abs(i-1.5)*.05,-.3*b],[.13,.46,.09],[-.35,0,-(i-1.5)*.18]);
    if(L.back==='henge'){for(let i=0;i<7;i++){const a=PI*(.02+i/6*.96),x=Math.cos(a)*.62,y=Math.sin(a)*.6+.1;s.add(P.box(),mix(accent,'#b9c8cc',(i%3)*.3),[x,y,-.36],[.16,.34,.13],[0,0,a-PI/2]);if(i<6){const c=a+PI*.08;s.add(P.box(),'#8ff0ff',[Math.cos(c)*.6,Math.sin(c)*.58+.1,-.35],[.05,.05,.05],[0,0,c],{glow:true});}}}
    if(L.back==='reeds')for(let i=0;i<9;i++){const x=(i-4)*.08;s.add(P.cap(1),'#7ea04f',[x,.42+(i%3)*.08,-.22],[.018,.26,.018],[-.2,0,-x*1.4]);if(i%2)s.add(P.cap(1),'#7a4a2a',[x*1.5,.75+(i%3)*.07,-.3],[.035,.07,.035],[-.2,0,-x*1.4]);} },j);
  const R=L.cap?.27:.33;
  J(j.body,'head',[0,.5,.03],m,s=>{ s.add(P.ball(),L.cap?main:main,[0,0,0],[R*1.06,R*.95,R]);
    if(L.snout==='short')s.add(P.ball(),belly,[0,-.08,R*.7],[R*.5,R*.36,R*.45]).add(P.ball(),dark,[0,-.02,R*1.13],[.055,.04,.035]).two(P.cap(1),dark,[R*.75,-.09,R*.72],[.008,.09,.008],[0,-.4,1.4]).two(P.cap(1),dark,[R*.75,-.13,R*.7],[.008,.08,.008],[0,-.4,1.7]);
    else if(L.snout==='star'){s.add(P.ball(),belly,[0,-.07,R*.75],[R*.5,R*.4,R*.55]);for(let i=0;i<8;i++){const a=i/8*2*PI;s.add(P.cap(1),'#ff9fa8',[Math.cos(a)*.075,-.05+Math.sin(a)*.075,R*1.28],[.022,.035,.022],[0,0,a-PI/2]);}s.add(P.ball(),'#e8707f',[0,-.05,R*1.29],.045);}
    else if(!L.hollow){ if(!L.eyestalk)s.add(P.ball(),belly,[0,-.05,.05],[R*.95,R*.75,R*.92]); s.add(P.tor(.14,1.7),dark,[0,L.eyestalk?-.02:-.055,R*.985],[L.eyestalk?.15:.05,L.eyestalk?.08:.05,.05],[0,0,PI+.72]); cheeks(s,mix(accent,'#ff9a9a',.5),R*.64,-.06,R*.75);}
    if(L.hollow){s.add(P.ball(),mix(main,'#000',.4),[0,-.02,R*.35],[R*.8,R*.7,R*.7]).add(P.cone(4),accent,[0,-.17,R*.93],[.09,.03,.02],[PI,0,0],{glow:true});}
    if(L.eyestalk)s.two(P.ball(),main,[R*.55,R*.75,.08],R*.42).two(P.ball(),'#fbf6dc',[R*.55,R*.82,.13],R*.36);
    if(L.cap){const w=L.cap==='wide';s.add(P.half(),accent,[0,.09,0],w?[.62,.36,.62]:[.42,.34,.42]).add(P.cyl(1,.6),mix(belly,accent,.15),[0,.07,0],w?[.6,.06,.6]:[.4,.05,.4]);for(let i=0;i<(w?11:7);i++){const a=i*2.4,h=.25+.62*((i*.37)%1),r=Math.sqrt(1-h*h);s.add(P.ball(),'#fff3dc',[Math.cos(a)*r*(w?.61:.41),.09+h*(w?.36:.34),Math.sin(a)*r*(w?.61:.41)],[.06,.045,.06]);} if(w)s.add(P.cone(12),'#e9ddc9',[0,-.32,R*.55],[.17,.42,.13],[PI+.15,0,0]);}
    headExtras(s,L,R,0); },j);
  eyes(j.head,m,j,L,L.eyestalk?{x:R*.55,y:R*.86,z:.13+R*.34,r:.085}:{x:R*.5,y:.05,z:R*.88,r:L.cap?.065:.085,hollow:L.hollow});
  for(const q of[1,-1]){ J(j.body,q>0?'armR':'armL',[q*.29*b,.16,.02],m,s=>{ const c=L.hollow?mix(main,accent,.1):main; s.add(P.cap(1),c,[q*.07,-.13,.03],[.075*b,.12,.08*b],[0,0,q*.35]); if(L.claws)s.add(P.ball(),belly,[q*.13,-.29,.05],[.12*b,.11,.11]).add(P.cone(6),'#efe6d6',[q*.08,-.4,.09],[.035,.15,.035],[PI,0,0]).add(P.cone(6),'#efe6d6',[q*.15,-.41,.09],[.035,.16,.035],[PI,0,0]).add(P.cone(6),'#efe6d6',[q*.21,-.39,.07],[.035,.14,.035],[PI,0,0]); else if(L.hollow)s.add(P.cone(5),accent,[q*.12,-.34,.06],[.035,.16,.035],[PI,0,0],{glow:true}).add(P.cone(5),accent,[q*.17,-.32,.02],[.03,.14,.03],[PI,0,0],{glow:true}); else s.add(P.ball(),L.cap?main:mix(main,dark,.2),[q*.13,-.27,.05],.08*b);},j);
    J(root,q>0?'leg0':'leg1',[q*.15*b,.2,0],m,s=>{s.add(P.cap(1),main,[0,-.05,0],[.1*b,.06,.1*b]).add(P.ball(),L.cap?main:mix(main,dark,.35),[0,-.14,.06],[.12*b,.07,.17*b]);},j); }
  J(j.body,'tail',[0,-.18,-.24*b],m,s=>{const t=L.tail; if(t==='paddle')s.add(P.cap(1),main,[0,-.02,-.12],[.08,.12,.07],[PI/2,0,0]).add(P.ball(),mix(main,dark,.25),[0,.03,-.4],[.15,.05,.26],[.2,0,0]).add(P.box(),accent,[0,.075,-.4],[.04,.02,.3],[.2,0,0]); if(t==='nub')s.add(P.ball(),belly,[0,0,-.03],.08); if(t==='wisp')for(let i=0;i<5;i++)s.add(P.ball(),mix(main,accent,i/5),[Math.sin(i)*.04,i*.08,-.06-i*.11],.12-.018*i,[0,0,0],{glow:i>2});},j);
  j.bodyY=by; },
 bird(root,L,m,j){ const{main,belly,accent,dark}=L,by=.5; const R=.27;
  J(root,'body',[0,by,0],m,s=>{ s.add(P.ball(),main,[0,0,0],[.33,.36,.38],[.25,0,0]).add(P.ball(),belly,[0,-.03,.08],[.27,.3,.33],[.2,0,0]); for(let i=0;i<9;i++)s.add(P.ball(),mix(belly,main,.35),[((i%3)-1)*.11,-.1+Math.floor(i/3)*.09,.375-Math.abs((i%3)-1)*.035-Math.abs(Math.floor(i/3)-1)*.01],[.04,.022,.02]); },j);
  J(j.body,'head',[0,.4,.12],m,s=>{ s.add(P.ball(),main,[0,0,0],[R*1.08,R,R]).two(P.ball(),belly,[R*.42,-.01,R*.42],[R*.52,R*.58,R*.55]).add(P.cone(8),L.beak,[0,-.05,R*1.12],[.07,.17,.06],[PI/2+.2,0,0]); cheeks(s,mix(accent,'#ff9a9a',.4),R*.76,-.09,R*.62);
    const c=L.crest; if(c==='tuft')for(let i=0;i<3;i++)s.add(P.ball(),accent,[(i-1)*.06,R*1.1,-.02],[.035,.13,.05],[-.4,0,-(i-1)*.5]); if(c==='horns')s.two(P.cone(6),main,[R*.62,R*.98,0],[.08,.25,.07],[-.1,0,-.45]);
    if(c==='sun')for(let i=0;i<9;i++){const a=PI*(i/8);s.add(P.cone(5),i%2?'#ffe08a':accent,[Math.cos(a)*R*1.25,Math.sin(a)*R*1.25+.02,-.08],[.05,i%2?.18:.28,.04],[0,0,a-PI/2],{glow:!(i%2)});} if(c==='crown'){s.two(P.cone(6),main,[R*.7,R*1.05,0],[.09,.36,.08],[-.1,0,-.5]);s.add(P.gem(),accent,[0,R*.78,R*.72],[.05,.085,.04],[0,0,0],{glow:true});for(let i=0;i<5;i++)s.add(P.cone(5),accent,[(i-2)*.08,R*1.08-Math.abs(i-2)*.03,-.02],[.03,.17,.03],[-.1,0,-(i-2)*.2],{glow:true});} },j);
  eyes(j.head,m,j,L,{x:R*.46,y:.045,z:R*.86,r:.078});
  for(const q of[1,-1]){ J(j.body,q>0?'wingR':'wingL',[q*.29,.12,0],m,s=>{ s.add(P.ball(),mix(main,dark,.15),[q*.05,-.12,-.05],[.075,.24,.28],[.3,0,q*.12]); for(let i=0;i<4;i++)s.add(P.ball(),i%2?accent:mix(main,dark,.4),[q*.07,-.24+i*.015,-.22-i*.05],[.03,.16-.018*i,.09],[.9+.12*i,0,0]); },j);
    J(root,q>0?'leg0':'leg1',[q*.12,.2,.02],m,s=>{s.add(P.cyl(1,1,6),L.beak,[0,-.08,0],[.025,.2,.025]);for(const a of[-.5,0,.5])s.add(P.cap(1),L.beak,[Math.sin(a)*.06,-.18,.05],[.02,.04,.02],[PI/2,0,-a]);},j); }
  J(j.body,'tail',[0,-.08,-.33],m,s=>{const t=L.tailf,n=t==='fan'?5:t==='long'?5:3,l=t==='long'?.42:t==='fan'?.2:.14; for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.28;s.add(P.ball(),i%2?accent:mix(main,dark,.3),[Math.sin(a)*l,-.02,-l*.8],[.06,.025,l],[.12,-a*-1,0]);}},j);
  j.bodyY=by; },
 bug(root,L,m,j){ const{main,belly,accent,dark}=L,fly=L.fly,by=fly?.75:.34; j.fly=fly;
  J(root,'body',[0,by,0],m,s=>{ const sh=L.shell; s.add(P.ball(),belly,[0,-.02,0],[.32,.22,.4]);
    if(L.fuzzy){s.add(P.ball(),main,[0,.02,-.02],[.27,.27,.42],[.2,0,0]);for(let i=0;i<3;i++)s.add(P.tor(.5),i%2?main:belly,[0,-.02,-.12-i*.12],[.2-.03*i,.2-.03*i,.2],[.1,0,0]);for(let i=0;i<14;i++){const a=i/14*2*PI;s.add(P.ball(),belly,[Math.cos(a)*.21,.05+Math.sin(a)*.19,.2],[.095,.095,.1]);}}
    if(sh==='thimble'){s.add(P.half(),main,[0,.02,-.03],[.36,.38,.42]);for(let i=0;i<6;i++){const a=i/6*2*PI;s.add(P.ball(),accent,[Math.cos(a)*.2,.36,Math.sin(a)*.2-.05],[.14,.06,.14],[Math.sin(a)*.5,0,-Math.cos(a)*.5]);}s.add(P.ball(),'#ffe27a',[0,.43,-.05],[.1,.07,.1]);}
    if(sh==='petal'){s.add(P.ball(),main,[0,.03,-.05],[.27,.26,.44]);for(let i=0;i<3;i++)s.add(P.tor(.35),mix(main,dark,.5),[0,.02,-.05-i*.13],[.24-.03*i,.235-.03*i,.12]);for(let i=0;i<8;i++){const a=i/8*2*PI;s.add(P.ball(),i%2?accent:'#ffc0d6',[Math.cos(a)*.25,.06+Math.sin(a)*.25,.22],[.14,.14,.05],[0,0,a]);}}
    if(sh==='spool'){s.add(P.cyl(1,1,16),accent,[0,.2,-.08],[.25,.42,.25],[PI/2,0,0]);for(let i=0;i<6;i++)s.add(P.tor(.12),mix(accent,'#ffffff',.35),[0,.2,-.24+i*.065],.25,[0,0,0]);for(const z of[-.31,.15])s.add(P.cyl(1,1,16),main,[0,.2,z],[.33,.06,.33],[PI/2,0,0]);}
    if(sh==='pot'){s.add(P.cyl(1,.72,16),accent,[0,.3,-.08],[.34,.46,.34],[-.15,0,0]).add(P.tor(.17),mix(accent,'#fff',.3),[0,.52,-.12],.34,[PI/2-.15,0,0]).add(P.tor(.2),mix(accent,dark,.25),[.38,.32,-.08],[.12,.12,.12]).add(P.ball(),dark,[0,.51,-.12],[.3,.03,.3]);for(let i=0;i<8;i++){const a=i/8*2*PI;s.add(P.ball(),'#f6e6c0',[Math.cos(a)*.31,.3,Math.sin(a)*.31-.08],[.04,.04,.04]);}}
    if(sh==='castle'){const w='#d9b77c';s.add(P.cyl(.9,1,12),w,[0,.3,-.1],[.42,.42,.42]);for(let i=0;i<8;i++){const a=i/8*2*PI;s.add(P.box(),w,[Math.cos(a)*.35,.56,Math.sin(a)*.35-.1],[.12,.14,.12],[0,-a,0]);}s.add(P.cyl(.95,1,10),mix(w,'#fff',.2),[0,.65,-.1],[.18,.42,.18]).add(P.cone(10),accent,[0,.99,-.1],[.24,.3,.24]).two(P.cyl(1,1,10),w,[.36,.42,.05],[.11,.5,.11]).two(P.cone(10),accent,[.36,.77,.05],[.15,.22,.15]).add(P.box(),dark,[0,.2,.32],[.14,.2,.03]);}
  },j);
  const R=.25; J(j.body,'head',[0,L.fly?.16:.04,L.shell==='castle'?.48:.42],m,s=>{ s.add(P.ball(),L.fuzzy?belly:main,[0,.02,0],[R*1.1,R,R*.95]).add(P.tor(.16,1.7),dark,[0,-.05,R*.93],[.04,.04,.05],[0,0,PI+.72]); cheeks(s,mix(accent,'#ff9a9a',.4),R*.72,-.05,R*.64); s.two(P.cap(1),dark,[.1,R*1.25,.03],[.016,.12,.016],[.35,0,-.35]).two(P.ball(),accent,[.17,R*1.8,.09],L.fuzzy?[.06,.12,.05]:.055,[.4,0,-.3],{glow:L.fuzzy});
    if(L.crown)for(let i=0;i<5;i++)s.add(P.gem(),accent,[(i-2)*.09,R*1.05-Math.abs(i-2)*.03,.02],[.035,.1,.035],[0,0,-(i-2)*.2],{glow:true}); },j); eyes(j.head,m,j,L,{x:R*.48,y:.05,z:R*.82,r:.08});
  const lg=L.legs==='long',nL=fly?0:6; for(let i=0;i<nL;i++){const q=i%2?-1:1,z=(Math.floor(i/2)-1)*.2; J(root,'leg'+i,[q*.25,by-.02,z],m,s=>{ if(lg)s.add(P.cap(1),dark,[q*.17,.12,0],[.028,.17,.028],[0,0,-q*.95]).add(P.cap(1),main,[q*.36,-.05,0],[.024,.24,.024],[0,0,q*.22]); else s.add(P.cap(1),mix(main,dark,.3),[q*.1,-.12,0],[.05,.1,.05],[0,0,q*.6]).add(P.ball(),dark,[q*.17,-.25,0],[.06,.05,.07]);},j);}
  if(L.pincers)for(const q of[1,-1])J(j.body,q>0?'armR':'armL',[q*.3,.02,.3],m,s=>{s.add(P.cap(1),main,[q*.08,.02,.1],[.06,.08,.06],[1,0,q*.4]).add(P.ball(),main,[q*.13,.08,.3],[.15,.13,.2]).add(P.cone(8),mix(main,'#fff',.15),[q*.06,.1,.52],[.07,.25,.08],[PI/2,0,q*.15]).add(P.cone(8),mix(main,dark,.2),[q*.2,.08,.5],[.06,.22,.07],[PI/2,0,-q*.15]);},j);
  if(L.wings)for(const q of[1,-1])J(j.body,q>0?'wingR':'wingL',[q*.12,.2,-.02],m,s=>{const w=L.wings,f=L.fuzzy?1.15:1;s.add(P.ball(),w,[q*.42*f,.24,-.05],[.44*f,.3*f,.025],[0,q*.25,q*.45]).add(P.ball(),mix(w,'#ffffff',.45),[q*.45*f,.26,-.03],[.28*f,.17*f,.028],[0,q*.25,q*.45]).add(P.ball(),mix(w,accent,.5),[q*.32*f,-.12,-.08],[.28*f,.22*f,.025],[0,q*.25,-q*.5]).add(P.ball(),accent,[q*.52*f,.3,-.015],[.075,.075,.03],[0,0,0],{glow:true});},j);
  j.bodyY=by; },
 fish(root,L,m,j){ const{main,belly,accent,dark}=L,by=.72; j.fly=true; const sh=L.fins==='sharp';
  J(root,'body',[0,by,0],m,s=>{ s.add(P.ball(),main,[0,0,0],[sh?.24:.33,sh?.29:.34,sh?.52:.42]).add(P.ball(),belly,[0,-.06,.05],[sh?.21:.3,.25,sh?.45:.38]);
    if(sh)s.add(P.cone(4),accent,[0,.36,-.05],[.05,.34,.22],[-.35,0,0]); else s.add(P.ball(),accent,[0,.36,-.06],[.03,.13,.2],[-.2,0,0]); for(let i=0;i<4;i++)s.two(P.ball(),mix(main,'#ffffff',.35),[.2,.09-(i%2)*.06,-.08-i*.08],[.05,.035,.035]);
    s.add(P.tor(.14,1.6),dark,[0,-.07,sh?.5:.405],[.055,.045,.05],[0,0,PI+.77]); cheeks(s,'#ff9aa8',.2,-.04,sh?.37:.32);
    if(L.lure)s.add(P.cap(1),dark,[0,.45,.16],[.014,.17,.014],[.55,0,0]).add(P.ball(),accent,[0,.62,.34],.085,[0,0,0],{glow:true}); if(L.lance)s.add(P.cone(8),accent,[0,.03,.9],[.06,.85,.06],[PI/2,0,0]).add(P.tor(.3),dark,[0,.03,.52],.07); },j);
  j.head=j.body; eyes(j.body,m,j,L,{x:sh?.16:.2,y:.07,z:sh?.42:.33,r:.09});
  for(const q of[1,-1])J(j.body,q>0?'wingR':'wingL',[q*.24,-.05,.08],m,s=>sh?s.add(P.cone(4),accent,[q*.17,-.05,-.1],[.09,.4,.03],[0,0,-q*2]):s.add(P.ball(),accent,[q*.13,-.03,-.04],[.16,.03,.11],[0,q*.4,-q*.4]),j);
  J(j.body,'tail',[0,0,sh?-.48:-.38],m,s=>{sh?s.add(P.cone(4),main,[0,.19,-.14],[.05,.42,.13],[-.65,0,0]).add(P.cone(4),main,[0,-.19,-.14],[.05,.42,.13],[PI+.65,0,0]).add(P.cone(4),accent,[0,.27,-.2],[.052,.25,.08],[-.65,0,0]):s.add(P.ball(),accent,[0,.09,-.15],[.03,.11,.2],[.55,0,0]).add(P.ball(),accent,[0,-.09,-.15],[.03,.11,.2],[-.55,0,0]);},j); j.bodyY=by; },
 float(root,L,m,j){ const{main,belly,accent,dark}=L,by=.85; j.fly=true;
  J(root,'body',[0,by,0],m,s=>{ if(L.bell){ s.add(P.half(),main,[0,0,0],[.42,.42,.42],[0,0,0],{to:mix(main,'#fff',.4)}).add(P.ball(),belly,[0,-.02,0],[.36,.2,.36]);for(let i=0;i<10;i++){const a=i/10*2*PI;s.add(P.ball(),i%2?accent:belly,[Math.cos(a)*.37,-.02,Math.sin(a)*.37],.085);}for(const[a,h]of[[.8,.7],[2.4,.6],[4,.75],[5.4,.6]])s.add(P.ball(),accent,[Math.cos(a)*.34*Math.sqrt(1-h*h)*1.15,h*.41,Math.sin(a)*.34*Math.sqrt(1-h*h)*1.15],[.06,.03,.06]);
      if(L.crown)for(let i=0;i<7;i++){const a=i/7*2*PI;s.add(P.gem(),accent,[Math.cos(a)*.2,.48,Math.sin(a)*.2],[.045,.13,.045],[Math.sin(a)*.3,0,-Math.cos(a)*.3],{glow:true});} }
    if(L.glass){ const fr=L.arms?'#d9a94a':main; for(const q of[1,-1])s.add(P.cyl(1,1.08,8),fr,[0,q*.47,0],[.36,.09,.36]).add(P.cyl(1,1,8),mix(fr,'#fff',.2),[0,q*.4,0],[.29,.05,.29]);
      s.add(P.ball(),belly,[0,.17,0],[.29,.25,.29]).add(P.ball(),belly,[0,-.2,0],[.27,.22,.27]).add(P.ball(),accent,[0,-.24,.02],[.275,.17,.275],[0,0,0],{glow:true}).add(P.tor(.35),fr,[0,-.03,0],[.13,.13,.16],[PI/2,0,0]);
      for(let i=0;i<4;i++){const a=i*PI/2+.78;s.add(P.cyl(1,1,8),main,[Math.cos(a)*.31,0,Math.sin(a)*.31],[.035,.84,.035]);} s.add(P.tor(.14,1.7),dark,[0,.09,.29],[.045,.045,.05],[0,0,PI+.72]); cheeks(s,'#ffb39a',.17,.11,.235);
      if(L.arms){for(let i=0;i<12;i++){const a=i/12*2*PI;s.add(P.box(),i%3?'#d9a94a':accent,[Math.cos(a)*.62,Math.sin(a)*.62,-.2],[.04,i%3?.09:.17,.03],[0,0,a-PI/2],{glow:!(i%3)});}s.add(P.tor(.07),'#d9a94a',[0,0,-.2],.52);} } },j);
  if(L.glass)for(const q of[1,-1])J(j.body,q>0?'armR':'armL',[q*.42,-.02,.06],m,s=>s.add(P.ball(),main,[q*.06,-.05,.02],[.09,.11,.09]).add(P.ball(),mix(main,'#fff',.15),[q*.09,-.17,.05],.06),j);
  j.head=j.body;
  eyes(j.body,m,j,L,L.bell?{x:.15,y:.13,z:.355,r:.085}:{x:.115,y:.2,z:.255,r:.08});
  if(L.bell){const n=L.crown?8:6;for(let i=0;i<n;i++){const a=i/n*2*PI;J(j.body,'ten'+i,[Math.cos(a)*.22,-.12,Math.sin(a)*.22],m,s=>{for(let k=0;k<5;k++)s.add(P.ball(),mix(i%2?accent:main,'#ffffff',k*.12),[Math.sin(k*1.1+i)*.035,-.06-k*.1,0],[.055-.007*k,.075,.055-.007*k]);},j);}} j.bodyY=by; },
 golem(root,L,m,j){ const{main,belly,accent,dark}=L,by=.55,g=L.crystal?P.gem():P.rock();
  J(root,'body',[0,by,0],m,s=>{ if(L.crystal){s.add(P.low(),main,[0,.02,0],[.4,.42,.34]).add(P.low(),belly,[0,-.02,.1],[.26,.28,.27]);for(const[x,y,z,h,r,t]of[[0,.42,-.16,.42,.12,-.3],[.24,.32,-.14,.32,.1,-.3],[-.24,.34,-.14,.36,.1,-.3],[.1,.2,-.32,.26,.09,-1],[-.12,.12,-.32,.24,.09,-1]])s.add(P.gem(),y>.4?accent:mix(accent,'#fff',.4),[x,y,z],[r,h,r],[t,0,-x*1.6]);}
     else{s.add(P.rock(),main,[0,.03,0],[.44,.44,.36],[.2,.4,0]).add(P.tor(.18),belly,[0,.02,.24],[.23,.23,.3]).add(P.ball(),accent,[0,.02,.27],[.2,.2,.1],[0,0,0],{glow:true}).add(P.ball(),'#fff0b8',[0,.0,.33],[.1,.1,.06],[0,0,0],{glow:true});for(const x of[-.09,0,.09])s.add(P.box(),dark,[x,.02,.37],[.025,.4,.03]);s.two(P.cyl(.8,1,10),dark,[.2,.48,-.14],[.08,.26,.08]).two(P.ball(),accent,[.2,.61,-.14],[.06,.02,.06],[0,0,0],{glow:true});} },j);
  J(j.body,'head',[0,.48,.1],m,s=>{ if(L.crystal)s.add(P.low(),mix(main,belly,.35),[0,0,0],[.25,.22,.23]).add(P.gem(),accent,[0,.26,-.02],[.09,.2,.09]).two(P.gem(),mix(accent,'#fff',.3),[.17,.18,-.02],[.06,.14,.06],[0,0,-.5]); else s.add(P.rock(),belly,[0,0,0],[.25,.22,.23],[.3,.2,0]).add(P.box(),main,[0,.13,.05],[.42,.08,.38]).add(P.box(),dark,[0,-.1,.19],[.2,.03,.05]); },j);
  eyes(j.head,m,j,L.crystal?L:{...L,accent},{x:.105,y:.03,z:.2,r:.07,hollow:!L.crystal});
  for(const q of[1,-1]){J(j.body,q>0?'armR':'armL',[q*.44,.18,.02],m,s=>{const h=L.hammer;s.add(g,mix(main,belly,.3),[q*.05,.02,0],[.17,.17,.17],[.4,q,.2]).add(P.cap(1),dark,[q*.09,-.16,.02],[.06,.1,.06],[0,0,q*.2]).add(L.crystal?P.low():P.rock(),h?mix(main,dark,.25):main,[q*.13,-.38,.05],h?[.21,.24,.23]:[.14,.15,.15],[.2,q*.4,0]);if(h)L.crystal?s.add(P.gem(),accent,[q*.24,-.36,.05],[.1,.24,.1],[0,0,-q*1.2]):s.add(P.tor(.2),accent,[q*.13,-.36,.05],[.21,.21,.21],[PI/2,0,0],{glow:true});},j);
    J(root,q>0?'leg0':'leg1',[q*.19,.26,0],m,s=>s.add(L.crystal?P.low():P.rock(),mix(main,dark,.2),[0,-.1,.02],[.16,.17,.18],[0,q,0]),j);} j.bodyY=by; },
 serpent(root,L,m,j){ const{main,belly,accent,dark}=L; const N=9; j.segs=[]; j.serp=true;
  for(let i=0;i<N;i++){ const r=.2-Math.pow(i/N,1.6)*.13; J(root,'seg'+i,[0,.2,0],m,s=>{ s.add(P.ball(),main,[0,0,0],[r*1.02,r,r*1.35]).add(P.ball(),belly,[0,-r*.22,.01],[r*.88,r*.86,r*1.3]);
      if(L.frill==='petal'&&i%2===0)s.two(P.ball(),mix(main,accent,.15),[r*.9,r*.5,0],[r*.7,.02,r*.45],[0,0,.5]); if(L.thorns)s.add(P.cone(6),L.hollow?accent:mix(dark,belly,.35),[0,r*1.3,0],[r*.24,r*.95,r*.24],[-.35,0,0],{glow:L.hollow}); else if(L.frill==='fin'||L.frill==='ice')s.add(P.cone(4),accent,[0,r*1.2,-.02],[.03,r*1.1,r*.8],[-.3,0,0]);
      if(L.hollow)s.two(P.ball(),accent,[r*.95,0,0],[.02,.045,.045],[0,0,0],{glow:true}); if(i===N-1){ if(L.lure)s.add(P.ball(),accent,[0,.03,-.16],.1,[0,0,0],{glow:true}); if(L.frill==='petal')s.add(P.ball(),accent,[0,.02,-.12],[.08,.08,.12]); if(L.frill==='ice'||L.frill==='crown')for(const a of[-.5,0,.5])s.add(P.cone(4),accent,[Math.sin(a)*.12,0,-.18],[.045,.3,.03],[-PI/2,0,a],{glow:L.hollow}); } },j); j.segs.push(j['seg'+i]); }
  const R=.27; J(root,'head',[0,.85,.3],m,s=>{ s.add(P.ball(),main,[0,.02,0],[R*1.05,R*.9,R*1.08]).add(P.ball(),belly,[0,-.09,R*.62],[R*.68,R*.42,R*.72]).two(P.ball(),dark,[.045,-.02,R*1.28],[.018,.014,.012]).add(P.tor(.12,1.6),dark,[0,-.11,R*1.22],[.07,.045,.05],[0,0,PI+.77]);
    const f=L.frill; if(f==='petal')for(let i=0;i<10;i++){const a=i/10*2*PI;s.add(P.ball(),i%2?accent:mix(accent,'#ffffff',.25),[Math.cos(a)*R*1.15,Math.sin(a)*R*1.12,-.13],[.15,.12,.04],[0,-Math.cos(a)*.35,a]);} if(f==='fin')s.two(P.cone(4),accent,[R*1.2,.08,-.1],[.03,.36,.16],[-.5,0,-1.1]).add(P.cone(4),accent,[0,R*1.25,-.06],[.03,.3,.17],[-.5,0,0]);
    if(f==='ice')for(let i=0;i<7;i++){const a=PI*(-.1+i/6*1.2);s.add(P.gem(),i%2?'#bcd6ff':accent,[Math.cos(a)*R*1.15,Math.sin(a)*R*1.15,-.14],[.055,.22,.055],[-.5,0,a-PI/2]);} if(f==='crown'){for(let i=0;i<9;i++){const a=PI*(-.12+i/8*1.24);s.add(P.cone(5),i%2?mix(main,accent,.4):accent,[Math.cos(a)*R*1.25,Math.sin(a)*R*1.25,-.15],[.06,i%2?.3:.48,.05],[-.45,0,a-PI/2],{glow:!(i%2)});}}
    if(L.whiskers)s.two(P.cap(1),accent,[.32,-.05,R*.95],[.014,.2,.014],[.4,0,1.25]); if(L.lure)s.add(P.cap(1),dark,[0,R*1.3,.14],[.014,.14,.014],[.7,0,0]).add(P.ball(),accent,[0,R*1.6,.29],.08,[0,0,0],{glow:true}); if(!L.hollow)cheeks(s,mix(accent,'#ff9a9a',.5),R*.82,-.04,R*.55); },j);
  eyes(j.head,m,j,L,{x:R*.55,y:.07,z:R*.8,r:.08,hollow:L.hollow}); j.bodyY=.2; },
};
function template(id,gilded){ const k=id+(gilded?'*':''); if(cache.has(k)) return cache.get(k);
  let L={...SPECIES[id].look}; if(gilded) ['main','accent','flower','wings','scarf'].forEach((c,i)=>{if(L[c])L[c]=gild(L[c],i);});
  const root=new THREE.Group(), m=mats(.016), store={}; L._t=tier(id);BLUSH=false; PLANS[L.plan](root,L,m,store); power(root,L,m,store,L._t,SPECIES[id].types);
  const meta={names:Object.keys(store).filter(n=>store[n]?.isObject3D),fly:store.fly,serp:store.serp,bodyY:store.bodyY,plan:L.plan,size:L.size};
  store.eyes.name='eyes'; cache.set(k,{root,meta}); return cache.get(k); }
export class Creature{
  constructor(id,o={}){ const t=template(id,o.gilded); this.id=id; this.meta=t.meta; this.obj=new THREE.Group(); this.inner=t.root.clone(true); this.obj.add(this.inner); this.size=t.meta.size*(o.scale||1); this.inner.scale.setScalar(this.size);
    this.mat=null; const mm=toonMat(); this.toon=mm; this.g=SIG[id].g; this.ph=Math.random()*6; this.ex=null; this.j={}; this.inner.traverse(n=>{ if(n.isMesh&&n.material.isMeshToonMaterial) n.material=mm; if(n.name) this.j[n.name]=n; if(n.isGroup) n.userData={p:n.position.clone(),r:n.rotation.clone()}; });
    if(!this.j.head) this.j.head=this.j.body; this.t=Math.random()*9; this.speed=0; this.mode='idle'; this.at=0; this.sleep=false; this.blink=2; }
  get height(){return this.size*(this.meta.plan==='quad'&&SPECIES[this.id].look.lanky?1.75:1.35);}
  get centerY(){return this.size*(this.meta.serp?.65:this.meta.bodyY+.1);}
  play(mode){this.mode=mode;this.at=0;}
  flash(c,v=1){this.toon.userData.flashC.value.set(c);this.toon.userData.flash.value=v;}
  update(dt){ this.t+=dt*(this.sleep?.35:1); this.at+=dt; const j=this.j,t=this.t,mv=Math.min(1,this.speed/3),S=Math.sin; const f=this.toon.userData.flash; if(f.value>0)f.value=Math.max(0,f.value-dt*4);
    const set=(n,rx=0,ry=0,rz=0)=>{const g=j[n];if(g){const r=g.userData.r;g.rotation.set(r.x+rx,r.y+ry,r.z+rz);}}; const w=t*(5+this.speed*1.6);
    // eyes
    this.blink-=dt; if(j.eyes){ const cl=this.sleep||this.mode==='faint'||this.blink<.12; j.eyes.scale.y=cl?.12:1; j.eyes.position.y=cl?.05:0; if(this.blink<0)this.blink=1.5+Math.random()*4; }
    let up=0,tilt=0; if(this.meta.fly){ up=S(t*2.2)*.07; } else up=Math.abs(S(w))*.09*mv+S(t*2)*.008;
    if(this.meta.serp){ const L=this.meta.names.filter(n=>n.startsWith('seg')).length; const hd=j.head; const hx=S(t*1.4)*.08,hy=.88+S(t*2)*.04; hd.position.set(hx,hy,.32); hd.rotation.set(S(t*1.7)*.06,S(t*1.1)*.12,0);
      const pts=k=>{ if(k<.42){const u=k/.42;return[hx*(1-u)+S(t*1.4-u*2)*.07,hy-.12-(hy-.3)*u*u*(3-2*u)*1.0,.2-.35*S(u*3.14)+u*.05-.02];} const u=(k-.42)/.58;return[S(u*(5+this.g.f*1.5)+t*(1.4+mv*5)*(.6+this.g.f*.4))*(.24+.1*u+this.g.x*.55),.17-.05*u,.25-u*1.35];};
      for(let i=0;i<L;i++){const g=j['seg'+i],a=pts(i/L+.04),b=pts(i/L-.02);g.position.set(...a);g.rotation.set(-Math.atan2(b[1]-a[1],Math.hypot(b[0]-a[0],b[2]-a[2])),Math.atan2(b[0]-a[0],b[2]-a[2]),0);} up=0; }
    else { set('head',S(t*1.7)*.05-(mv*.05),S(t*.9)*.14*(1-mv),S(t*1.3)*.03); if(j.head===j.body)j.body.rotation.set(S(t*1.6)*.05,S(t*1.1)*.08,S(t*1.9)*.04);
      set('tail',S(t*3)*.08,S(t*(4+mv*5))*.35,0); const g=S(w)*.75*mv;
      const quad=this.meta.plan==='quad'; if(quad){set('leg0',g);set('leg1',-g);set('leg2',-g);set('leg3',g);} else if(j.leg2)for(let i=0;i<6;i++)set('leg'+i,S(w*1.4+i*2.1)*.35*mv,0,Math.max(0,S(w*1.4+i*2.1+1.5))*.2*mv*(i%2?-1:1)); else{set('leg0',g);set('leg1',-g);}
      set('armR',-g*.8+S(t*2)*.05,0,.06+S(t*2)*.04);set('armL',g*.8+S(t*2)*.05,0,-.06-S(t*2)*.04);
      const fl=this.meta.fly&&this.meta.plan==='bug'?S(t*20)*.65:this.meta.plan==='fish'?S(t*6)*.35:this.id==='solenne'?S(t*2.5)*.25:S(t*2)*.04+mv*Math.abs(S(w))*.7; set('wingR',0,this.meta.plan==='bug'?fl*.6:0,fl);set('wingL',0,this.meta.plan==='bug'?-fl*.6:0,-fl);
      for(let i=0;i<8;i++)set('ten'+i,S(t*2.4+i*.8)*.28+mv*.3,0,S(t*1.9+i)*.22); if(j.flame){j.flame.scale.set(1+S(t*13)*.07,1+S(t*9)*.13,1);} }
    if(j.orbit){j.orbit.rotation.y=t*.9;j.orbit.position.y=j.orbit.userData.p.y+S(t*1.6)*.06;}
    // one-shot acts
    const a=this.at; let ox=0,oz=0,sc=1,sy=1; const I=this.inner;
    if(this.mode==='attack'){ const u=Math.min(1,a/.55); oz=u<.3?-u*1.4:S((u-.3)/.7*3.14)*1.5-.42*(1-(u-.3)/.7); up+=S(u*3.14)*.35; tilt=u<.3?-.25:.3*S((u-.3)/.7*3.14); if(u>=1)this.mode='idle'; }
    if(this.mode==='cast'){ const u=Math.min(1,a/.8); up+=S(u*3.14)*.25; sc=1+S(u*3.14)*.12; tilt=-S(u*3.14)*.22; if(u>=1)this.mode='idle'; }
    if(this.mode==='hurt'){ const u=Math.min(1,a/.45); ox=S(u*28)*.13*(1-u); oz=-S(u*3.14)*.35; tilt=-S(u*3.14)*.25; if(u>=1)this.mode='idle'; }
    if(this.mode==='brace'){ const u=Math.min(1,a/.7); sy=1-S(u*3.14)*.2; sc=1+S(u*3.14)*.1; if(u>=1)this.mode='idle'; }
    if(this.mode==='joy'){ const u=a%.5/.5; up+=S(u*3.14)*.4; sy=1+S(u*6.28)*.08; if(a>1.5)this.mode='idle'; }
    if(this.mode==='faint'){ const u=Math.min(1,a/.9); sy=1-u*.35; I.rotation.z=u*u*1.35; I.position.set(0,-.05*u+ (this.meta.fly?-this.meta.bodyY*.6*this.size*u:0),0); I.scale.set(this.size,this.size*sy,this.size); return; }
    // its own way of moving: strong on the go, a hint of it while standing
    const g=this.g,k=this.sleep?0:.2+.8*mv; this.ph+=dt*(1.6+mv*5.5)*g.f; const q=this.ph; let rx=tilt,ry=0,rz=0,sx=sc;
    up+=Math.abs(S(q))*g.h*(this.sleep?0:mv+.12*(1-mv)); rz+=S(q)*g.r*k; rx+=S(q*2)*Math.abs(g.p)*.5*k+(g.p<0?g.p:g.p*.5*mv); ry+=S(q)*g.y*k; ox+=Math.cos(q)*g.x*k*(this.meta.serp?.35:1); if(g.s>0){const z=Math.cos(q*2)*g.s*k;sy*=1-z;sx*=1+z*.55;}
    if(!this.sleep&&this.mode==='idle'){ const c=(q*.16)%1,go=(a,b)=>c>a&&c<b?(c-a)/(b-a):-1,e=u=>u*u*(3-2*u); let u;
      if(g.trick==='tumble'&&mv>.3&&(u=go(.6,.85))>=0)rx+=e(u)*2*PI,up+=S(u*PI)*.5; if(g.trick==='loop'&&(u=go(.55,.85))>=0)rz+=e(u)*2*PI,up+=S(u*PI)*.35; if(g.trick==='twirl'&&(u=go(.6,.9))>=0)ry+=e(u)*2*PI; if(g.trick==='rear'&&(u=go(.6,.85))>=0)rx-=S(u*PI)*.42,up+=S(u*PI)*.12;
      if(g.trick==='flip'){const n=Math.floor(q*.16);rz+=(n%2?PI:0)+((u=go(.8,1))>=0?e(u)*PI:0);} if(g.trick==='stalk')sy*=1-.1*mv,rx+=.07*mv; if(g.trick==='sidle')ry+=1.15*mv; if(g.trick==='shiver')ox+=S(t*46)*.012*(1.2-mv); if(g.trick==='blink'&&(u=go(.7,.82))>=0){const z=Math.max(.04,Math.abs(u*2-1));sx*=z;oz+=(u-.5)*.5;} }
    const X=this.ex; if(X){rx+=X.rx||0;ry+=X.ry||0;rz+=X.rz||0;{const y=X.y||0;up+=y>0?y/Math.max(1,this.size*1.15):y;}sy*=X.sy??1;sx*=X.sx??1;}
    const h=this.meta.serp?.4:this.meta.bodyY; // turn about the middle of the body, not the feet
    const cx=Math.cos(rx),cz=Math.cos(rz); I.rotation.set(rx,ry,rz); I.position.set((ox+S(rz)*h)*this.size,(up+h-h*cx*cz)*this.size,(oz-S(rx)*h*cz)*this.size); I.scale.set(this.size*sx,this.size*sc*sy*(this.sleep?.9:1),this.size*sx); }
}
