import * as THREE from 'three';
import {Sculpt,P,mats,mix} from '../core/toon.js'; import {face,jaw} from './face.js'; import {GEAR,HERO} from './gear.js';
const PI=Math.PI;
export const SKINS=['#fbe0cc','#f3c9a5','#dfa679','#c1845a','#8f5a3c','#5d3a2a'];
export const HAIR_COLORS=['#2a2028','#5a3524','#a35a2c','#e2b45a','#e8e2dc','#c8453f','#3f7fb8','#7d5bb5','#e985ab','#4f9e74'];
export const HAIRS={feminine:[['long','Long'],['bob','Bob'],['ponytail','Ponytail'],['braids','Braids'],['bun','Bun'],['curls','Curls'],['short','Short'],['pixie','Tousled']],masculine:[['short','Short'],['pixie','Tousled'],['swept','Swept'],['curls','Curls'],['buzz','Buzz'],['ponytail','Ponytail'],['bob','Bob'],['long','Long']]};
export const OUTFITS={
  trail:{name:'Trailkeeper',desc:'Half cloak, scout goggles and a map tube.',c:['#2f7d76','#f0b23c','#5a4636']},
  harbour:{name:'Harbour',desc:'Sailor cape, rope harness, glass float.',c:['#f6efe0','#2f5fa8','#3a4766']},
  orchard:{name:'Orchard',desc:'Leaf mantle, seed belt, blossom hat.',c:['#e2703f','#4a78b0','#f0d9a0']},
  festival:{name:'Festival',desc:'Ribbon wings, bell sash, moon mask.',c:['#c23a5e','#ffd166','#4b2a4f']},
  storm:{name:'Stormchaser',desc:'Lightning rods and glowing coils.',c:['#f2b92e','#38435e','#2b3040']},
  scholar:{name:'Scholar',desc:'Starlit cape and runes that follow you.',c:['#5b4a94','#e9e2f2','#33294f']},
  frost:{name:'Highlander',desc:'Ice crystals, great ruff, twin picks.',c:['#7fb6d6','#fff8ee','#4a5a7a'],need:4,hint:'Relight four beacons'},
  warden:{name:'Lightwarden',desc:'Wings of light and a sun halo. You earned it.',c:['#fdf6e6','#f2a93b','#6b4a2c'],need:7,hint:'Finish the story'},
};
export const PALETTES=[null,['#2f7d76','#f0b23c','#5a4636'],['#c8453f','#fdf0d5','#40303a'],['#3f6fb8','#ffd166','#2c3650'],['#5f9f4a','#fbe8b0','#4a3a2a'],['#e07aa3','#fff1f5','#5a3f66'],['#2b2b38','#ff7a4d','#1b1b26'],['#8a63c9','#a8f0dc','#35264f']];
function hair(s,back,style,c,F){ const d=mix(c,'#000000',.2),l=mix(c,'#ffffff',.018);
  if(style==='buzz'){s.add(P.ball(),mix(c,'#caa58a',.15),[0,.088,-.05],[.228,.2,.214]);return;}
  s.add(P.ball(),c,[0,.078,-.055],[.245,.225,.232]);
  // tapered locks laid across the brow; part sets which way they fall
  const locks=(n,len,w,part,y=.222)=>{for(let i=0;i<n;i++){const a=-1.02+i/(n-1)*2.04,side=a<part?-1:1,z=Math.cos(a)*.2-.005;s.add(P.drop(),i%2?c:l,[Math.sin(a)*.215+side*.012,y-len*.42,z],[w,len,.036],[-.22,a*.8,PI+side*(.38+Math.abs(a-part)*.12)]);}};
  const strands=(len,w=.05)=>s.two(P.ball(),c,[.222,-.02-len*.4,.045],[w,.1+len*.5,.075]).two(P.drop(),c,[.226,-.12-len,.05],[w*.85,.17,.055],[PI,0,0]);
  if(style==='short'){ if(F){locks(6,.17,.07,-.5);s.two(P.ball(),c,[.218,-.01,.0],[.045,.13,.11]).add(P.ball(),d,[0,-.05,-.14],[.2,.15,.13]);}
    else{for(let i=0;i<7;i++){const a=-.9+i*.3;s.add(P.drop(),i%2?c:l,[Math.sin(a)*.17,.255-Math.abs(a)*.035,Math.cos(a)*.12],[.066,.17,.066],[.75,0,-a*.75]);}for(let i=0;i<6;i++){const a=-1+i*.4;s.add(P.drop(),i%2?d:c,[Math.sin(a)*.16,.29-Math.abs(a)*.04,-.05],[.07,.15,.07],[-.15,0,-a*.7]);}s.two(P.box(),d,[.212,.035,.035],[.025,.1,.055]);} }
  if(style==='pixie'){ for(let i=0;i<16;i++){const a=i*2.4,h=.3+.66*((i*.31)%1),r=Math.sqrt(1-h*h);s.add(P.drop(),i%3?c:l,[Math.cos(a)*r*.235,.06+h*.22,Math.sin(a)*r*.2-.05],[.068,.18,.068],[Math.sin(a)*r*1.35+.25,0,-Math.cos(a)*r*1.35]);} locks(F?7:5,F?.17:.12,.062,F?.4:-.3,.215);if(F)s.two(P.drop(),c,[.22,-.05,.05],[.04,.2,.05],[PI,0,0]); }
  if(style==='swept'){ for(let i=0;i<8;i++)s.add(P.ball(),i%2?c:l,[-.17+i*.048,.225+Math.sin(i*.55)*.055,.08-i*.012],[.062,.06,.17],[-.45,.25,-.35]); s.add(P.drop(),l,[.17,.235,.14],[.06,.17,.05],[1.2,0,-.9]).two(P.box(),d,[.212,.02,.03],[.025,.11,.06]); }
  if(style==='curls')for(let i=0;i<34;i++){const y=1-i/34*(F?1.5:1.05),a=i*2.4,r=Math.sqrt(Math.max(0,1-y*y));const z=Math.sin(a)*r*.27-.05;if(y<.52&&z>.03)continue;const k=F?1:.86;s.add(P.ball(),i%3?c:l,[Math.cos(a)*r*.27*k,.07+y*.25*k,z],.086*k);}
  if(style==='bob'){locks(7,.17,.066,0);s.add(P.ball(),c,[0,-.04,-.09],[.268,.23,.18]);strands(.03,.055);}
  if(style==='long'){locks(6,.18,.068,F?-.35:.1);strands(F?.2:.1);back.add(P.ball(),c,[0,-.12,-.01],[.245,.34,.12]);for(let i=0;i<5;i++)back.add(P.drop(),i%2?d:c,[(i-2)*.09,F?-.44:-.34,.01],[.075,F?.3:.2,.065],[PI,0,(i-2)*.1]);}
  if(style==='ponytail'){ if(F){locks(6,.18,.068,-.4);strands(.1,.036);}else{for(let i=0;i<6;i++)s.add(P.ball(),i%2?c:l,[-.13+i*.052,.215,.07],[.05,.06,.17],[-.45,0,0]);} back.add(P.tor(.35),'#ffb52e',[0,F?.16:.06,-.03],.05,[.6,0,0]).add(P.ball(),c,[0,F?.08:-.02,-.12],F?[.1,.16,.095]:[.06,.1,.06],[.45,0,0]);if(F)back.add(P.ball(),d,[0,-.1,-.17],[.092,.18,.082]).add(P.drop(),c,[0,-.32,-.15],[.075,.26,.065],[PI-.1,0,0]);else back.add(P.drop(),c,[0,-.14,-.12],[.05,.15,.05],[PI,0,0]); }
  if(style==='braids'){locks(7,.17,.064,0);for(const q of[1,-1]){for(let i=0;i<6;i++)s.add(P.ball(),i%2?d:c,[q*(.225+.006*i),-.1-i*.068,.07],[.052,.05,.048]);s.add(P.ball(),'#ff7a59',[q*.262,-.49,.07],[.04,.026,.04]).add(P.drop(),c,[q*.265,-.55,.07],[.04,.1,.035],[PI,0,0]);}}
  if(style==='bun'){locks(6,.16,.066,.45);strands(.04,.03);s.add(P.ball(),c,[0,.32,-.13],[.12,.11,.12]).add(P.tor(.16),d,[0,.33,-.13],.085,[1.2,.4,0]).add(P.tor(.25),'#ffb52e',[0,.255,-.115],.075,[1.2,0,0]);}
}
// cfg:{body:'feminine'|'masculine',skin,hair,hairColor,outfit,palette,hat}
export class Human{
  constructor(cfg){ this.obj=new THREE.Group(); this.build(cfg); this.t=Math.random()*9; this.speed=0; this.act=null; this.at=0; this.air=false; this.blink=2; }
  build(cfg){ this.cfg=cfg; this.obj.clear(); const F=cfg.body==='feminine',o=cfg.outfit||'trail',[A,B,C]=cfg.palette||OUTFITS[o]?.c||OUTFITS.trail.c; const sk=cfg.skin||SKINS[1],m=mats(.0125),j=this.j={}; const root=this.root=new THREE.Group(); this.obj.add(root); const k=cfg.scale||1.12;root.scale.set(k*(F?.97:1.04),k*(F?.98:1.06),k*(F?.97:1.03));
    const J=(p,n,pos,fn)=>{const g=new THREE.Group();g.position.set(...pos);const s=new Sculpt();fn(s);s.build(m,g);p.add(g);j[n]=g;return g;};
    const sw=F?.142:.212, hw=F?.168:.142, legC=o==='orchard'?B:o==='harbour'?C:C, boot=mix(C,'#1b1210',.45), sleeve=o==='orchard'||o==='scholar'?B:A;
    J(root,'hips',[0,.72,0],s=>{ s.add(P.ball(),legC,[0,0,0],[hw+.02,.12,.125]); });
    J(j.hips,'torso',[0,.06,0],s=>{ const top=o==='orchard'||o==='scholar'?B:A;
      s.add(P.cap(1),top,[0,.2,0],[F?.112:.175,.15,F?.098:.132]).add(P.ball(),top,[0,.34,0],[sw+.015,.1,.12]).add(P.cyl(1,1,10),sk,[0,.44,0],[.055,.1,.055]);
      if(F)s.add(P.ball(),top,[0,.27,.05],[.128,.078,.082]);else s.add(P.ball(),top,[0,.29,.035],[.19,.1,.115]);
      if(o==='trail'||o==='storm'||o==='frost'){ s.add(P.cyl(F?.56:.84,1.05,18),A,[0,F?.01:.05,0],[F?.235:.2,F?.38:.3,F?.2:.165]).add(P.box(),B,[0,.2,F?.133:.128],[.035,.36,.02]).add(P.tor(.13),C,[0,.1,0],[F?.15:.17,.13,.2],[PI/2,0,0]).add(P.box(),B,[.05,.1,.145],[.06,.05,.03]);
        s.two(P.box(),mix(A,'#000',.18),[.105,0,.158],[.08,.08,.03],[0,.35,0]); if(o==='trail')s.add(P.tor(.42),B,[0,.41,-.01],[.13,.12,.16],[PI/2-.25,0,0]).add(P.ball(),A,[0,.37,-.14],[.13,.12,.08]); if(o==='storm')s.add(P.tor(.36),A,[0,.42,-.01],[.12,.11,.2],[PI/2-.2,0,0]).add(P.cyl(.85,1.05,18),A,[0,-.16,0],[.235,.12,.195]);
        if(o==='frost'){for(let i=0;i<12;i++){const a=i/12*2*PI;s.add(P.ball(),B,[Math.cos(a)*.14,.4,Math.sin(a)*.12],.062);}for(let i=0;i<14;i++){const a=i/14*2*PI;s.add(P.ball(),B,[Math.cos(a)*.21,-.13,Math.sin(a)*.18],.045);}} }
      if(o==='harbour'){for(let i=0;i<(F?3:5);i++)s.add(P.tor(.09),B,[0,.08+i*.065,0],[F?.12:.18,F?.105:.138,.16],[PI/2,0,0]);s.add(P.tor(.3),B,[0,.41,0],[.1,.09,.13],[PI/2,0,0]).add(P.cone(4),B,[0,.33,.125],[.07,.12,.03],[PI,0,0]); if(F)s.add(P.cyl(.66,1.1,18),C,[0,-.08,0],[.21,.24,.185]);}
      if(o==='orchard'){s.add(P.box(),B,[0,.2,F?.13:.12],[.2,.2,.04]).two(P.box(),B,[.085,.3,.0],[.04,.03,.27]).two(P.box(),B,[.085,.32,.1],[.04,.12,.04],[-.3,0,0]).two(P.ball(),'#ffd166',[.085,.28,F?.155:.145],.018).add(P.box(),mix(B,'#fff',.2),[0,.2,F?.155:.145],[.1,.08,.02]).add(P.cyl(.95,1,16),B,[0,.03,0],[F?.155:.17,.14,.135]);}
      if(o==='festival'){s.add(P.cyl(F?.5:.86,1.15,20),A,[0,F?-.1:-.02,0],[F?.27:.19,F?.38:.2,F?.245:.16]).add(P.tor(.1),B,[0,F?-.28:-.11,0],[F?.31:.215,F?.28:.18,.24],[PI/2,0,0]).add(P.tor(.32),B,[0,.1,0],[F?.14:.165,.125,.17],[PI/2,0,0]).add(P.ball(),B,[.13,.09,.1],.055).add(P.box(),B,[.16,-.05,.13],[.05,.24,.02],[-.15,0,.12]).add(P.tor(.2),B,[0,.4,0],[.11,.1,.15],[PI/2,0,0]);}
      if(o==='scholar'){s.add(P.cyl(.95,1.02,16),A,[0,.17,0],[F?.146:.17,.28,.133]).add(P.box(),B,[0,.25,F?.13:.126],[.07,.16,.02]).two(P.ball(),'#f2c14e',[.03,.12,.136],.013).add(P.box(),'#c8453f',[0,.36,.13],[.09,.05,.03]); if(F)s.add(P.cyl(.64,1.12,18),C,[0,-.09,0],[.215,.26,.19]);}
      if(o==='warden'){s.add(P.cyl(F?.5:.8,1.12,20),A,[0,-.08,0],[F?.25:.21,.42,F?.215:.175]).add(P.box(),B,[0,-.02,.15],[.09,.5,.03],[-.1,0,0]).add(P.tor(.16),B,[0,.1,0],[F?.15:.17,.13,.2],[PI/2,0,0]).two(P.half(),B,[sw+.04,.33,0],[.1,.08,.11],[0,0,-.35]).add(P.gem(),'#ffe9a8',[0,.34,.14],[.035,.05,.025],[0,0,0],{glow:true}).add(P.tor(.2),B,[0,.41,0],[.11,.1,.15],[PI/2,0,0]);}
      // satchel strap
      if(!cfg.npc&&o!=='warden')s.add(P.tor(.07,6.28),mix(C,'#b07a45',.5),[0,.2,0],[.2,.215,.4],[0,0,0].map((x,i)=>i===2?.6:x)); });
    if(o==='scholar'||o==='warden')J(j.torso,'cape',[0,.38,-.1],s=>{s.add(P.cyl(.55,1,14),o==='warden'?B:A,[0,-.3,-.02],[.27,.62,.07]).add(P.tor(.3),mix(o==='warden'?B:A,'#000',.15),[0,.0,.09],[.15,.12,.12],[PI/2,0,0]);});
    if(!cfg.npc)J(j.torso,'pack',[-.2,.0,-.02],s=>{s.add(P.cyl(1,1,8),'#8a5f34',[0,.09,0],[.05,.02,.05]).add(P.cyl(1,1,8),'#8a5f34',[0,-.07,0],[.055,.025,.055]).add(P.cyl(1,1,8),'#ffd97a',[0,.01,0],[.038,.13,.038],[0,0,0],{glow:true}).add(P.tor(.12,PI),'#8a5f34',[0,.1,0],.04);for(let i=0;i<4;i++){const a=i*PI/2+.78;s.add(P.cyl(1,1,5),'#8a5f34',[Math.cos(a)*.044,.01,Math.sin(a)*.044],[.007,.14,.007]);}});
    J(j.torso,'head',[0,.49,.01],s=>{ s.add(P.ball(),sk,[0,.03,0],.215,[0,0,0],{fn:jaw(F)}).two(P.ball(),sk,[.212,.01,-.015],[.03,.05,.038]);
      if(F&&!cfg.mask)s.two(P.ball(),'#ffd166',[.226,-.05,.0],.017);
      const hat=cfg.hat; if(o==='orchard'&&!cfg.nohat){s.add(P.cyl(1,1.02,22),B==='#4a78b0'?C:B,[0,.2,-.02],[.4,.02,.4],[-.1,0,0]).add(P.half(),B==='#4a78b0'?C:B,[0,.2,-.02],[.245,.19,.245],[-.1,0,0]).add(P.tor(.12),A,[0,.23,-.02],.24,[PI/2-.1,0,0]);}
      if(o==='storm'&&!cfg.nohat)s.add(P.half(),A,[0,.15,-.04],[.285,.21,.285],[-.12,0,0]).add(P.cyl(1,1.1,20),A,[0,.155,-.05],[.36,.02,.38],[-.18,0,0]).add(P.tor(.1),B,[0,.18,-.04],.28,[PI/2-.12,0,0]);
      if(o==='frost'&&!cfg.nohat){s.add(P.half(),A,[0,.14,-.04],[.285,.25,.285],[-.12,0,0]).add(P.ball(),B,[0,.36,-.06],.075);for(let i=0;i<14;i++){const a=i/14*2*PI;s.add(P.ball(),B,[Math.cos(a)*.27,.155+Math.sin(a)*.02,Math.sin(a)*.27-.04],.055);}}
      if(cfg.hood)s.add(P.ball(),A,[0,.05,-.09],[.29,.3,.26]).add(P.cone(10),A,[0,.3,-.16],[.16,.3,.16],[-.7,0,0]); if(cfg.mask)s.add(P.ball(),'#efe9f5',[0,.02,.05],[.2,.215,.19]).two(P.ball(),'#1b1426',[.075,.04,.225],[.035,.055,.02],[0,.3,.3]); if(cfg.beard)s.add(P.ball(),cfg.hairColor,[0,-.11,.1],[.15,.15,.11]).two(P.ball(),cfg.hairColor,[.06,-.035,.2],[.06,.022,.025],[0,0,-.3]); if(cfg.glasses)s.two(P.tor(.12),'#6b4a2c',[.085,.03,.215],.058).add(P.box(),'#6b4a2c',[0,.035,.225],[.05,.01,.01]); });
    if(!cfg.mask){const e=face({F,skin:sk,hair:cfg.hairColor||'#5a3524',eye:cfg.eye||(F?'#3f9a78':'#4d7cc0')});e.position.y=.03;j.head.add(e);j.eyes=e;}
    if(!cfg.hood&&!cfg.bald){const back=new Sculpt(),g=new THREE.Group();const hs=new Sculpt(); hair(hs,back,cfg.hair||'short',cfg.hairColor||HAIR_COLORS[1],F);hs.build(m,j.head);if(back.a.length){g.position.set(0,.02,-.2);back.build(m,g);j.head.add(g);j.hairb=g;}}
    for(const q of[1,-1]){const R=q>0?'R':'L'; J(j.torso,'arm'+R,[q*(sw+.02),.35,0],s=>{const rolled=o==='harbour'||o==='orchard';s.add(P.ball(),sleeve,[0,-.01,0],[.065,.065,.065]).add(P.cap(1),sleeve,[q*.012,-.11,0],[F?.038:.06,.09,F?.04:.062],[0,0,q*.08]);});
      J(j['arm'+R],'fore'+R,[q*.025,-.21,0],s=>{const rolled=o==='harbour'||o==='orchard';s.add(P.cap(1),rolled?sk:sleeve,[0,-.08,0],F?[.035,.07,.037]:[.047,.07,.049]).add(P.tor(.35),rolled?sleeve:B,[0,rolled?-.02:-.15,0],.043,[PI/2,0,0]).add(P.ball(),o==='frost'?B:sk,[0,-.205,.005],[.046,.058,.046]);});
      J(j.hips,'leg'+R,[q*.082,-.03,0],s=>{s.add(P.cap(1),legC,[0,-.15,0],[F?.072:.078,.13,F?.076:.084]);});
      J(j['leg'+R],'shin'+R,[0,-.32,0],s=>{const tall=o==='storm'||o==='trail'||o==='warden'||o==='frost';s.add(P.cap(1),tall?boot:legC,[0,-.13,0],F?[tall?.058:.05,.11,tall?.062:.053]:[tall?.074:.066,.11,tall?.077:.068]);if(tall)s.add(P.tor(.3),o==='frost'?B:mix(boot,'#fff',.15),[0,-.02,0],.062,[PI/2,0,0]);s.add(P.ball(),boot,[0,-.3,.04],[.07,.06,.12]).add(P.box(),mix(boot,'#fff',.55),[0,-.35,.04],[.125,.025,.22]);});}
    const dress=GEAR[cfg.gear]||(!cfg.npc&&HERO[o]);if(dress){ dress((name,fn,pos,parent)=>{let g=j[name];if(name==='cape'&&g){g.removeFromParent();g=null;}if(!g){g=new THREE.Group();g.position.set(...(pos||[0,0,0]));(parent==='root'?root:j[parent||'torso']).add(g);j[name]=g;}const s=new Sculpt();fn(s);s.build(m,g);},F,cfg.gear?cfg.gearN||1:{A,B,C,hat:!cfg.nohat}); }
    this.obj.traverse(n=>{if(n.isMesh)n.userData.h=1;}); }
  play(a){this.act=a;this.at=0;}
  update(dt){ this.t+=dt;this.at+=dt; const j=this.j,t=this.t,v=this.speed,S=Math.sin,mv=Math.min(1,v/5),run=Math.max(0,Math.min(1,(v-7)/5)); const w=this.ph=(this.ph||0)+dt*(v>0.2?5+v*.75:0);
    const a=S(w)*(.55+.35*run)*mv, rr=(g,x=0,y=0,z=0)=>g&&g.rotation.set(x,y,z);
    rr(j.legR,-a);rr(j.legL,a);rr(j.shinR,Math.max(0,S(w-1.1+PI))*(1+.6*run)*mv*-1*-1);rr(j.shinL,Math.max(0,S(w-1.1))*(1+.6*run)*mv);
    const el=-.25-1.1*run-.25*mv; rr(j.armR,a*.9,0,.12+S(t*1.8)*.02);rr(j.armL,-a*.9,0,-.12-S(t*1.8)*.02);rr(j.foreR,el);rr(j.foreL,el);
    rr(j.hips,.05*mv+.16*run,a*.12);rr(j.torso,S(t*1.8)*.012,-a*.22);rr(j.head,-.04*mv-.12*run+S(t*.9)*.02,S(t*.5)*.08*(1-mv)+a*.08); j.hips.position.y=.72+Math.abs(S(w))*.05*mv+S(t*1.8)*.004;
    if(j.cape)rr(j.cape,.08+.5*mv+.3*run+S(t*5)*.05*mv); if(j.hairb)rr(j.hairb,.1+.35*mv+S(w*2)*.08*mv+S(t*2)*.02);
    if(j.halo){j.halo.rotation.y=t*.7;j.halo.position.y=S(t*1.3)*.06;} if(j.hairb2)rr(j.hairb2,.12+.6*mv+S(t*3)*.07,0,S(t*2.1)*.09);
    this.blink-=dt;if(j.eyes){j.eyes.material.map=j.eyes.userData.T[this.blink<.11?1:0];if(this.blink<0)this.blink=2+Math.random()*4;}
    if(this.air){rr(j.legR,-.7);rr(j.legL,.25);rr(j.shinR,1);rr(j.shinL,.6);rr(j.armR,-.5,0,.9);rr(j.armL,-.5,0,-.9);}
    this.root.rotation.x+=((this.swim?(v>.5?1.2:.35):0)-this.root.rotation.x)*Math.min(1,dt*7);this.root.position.y=this.root.rotation.x*.42;
    if(this.swim){const q=t*(v>.5?5.2:2.6);rr(j.armR,-2.3+S(q)*1.1,0,.35);rr(j.armL,-2.3-S(q)*1.1,0,-.35);rr(j.foreR,-.3);rr(j.foreL,-.3);rr(j.legR,S(q*1.6)*.42);rr(j.legL,-S(q*1.6)*.42);rr(j.shinR,.25);rr(j.shinL,.25);rr(j.head,v>.5?-1:-.2);if(j.cape)rr(j.cape,.1);}
    if(this.sit){rr(j.legR,-1.25,0,.38);rr(j.legL,-1.25,0,-.38);rr(j.shinR,1.1);rr(j.shinL,1.1);rr(j.armR,-.75+S(t*3)*.05,0,.1);rr(j.armL,-.75-S(t*3)*.05,0,-.1);rr(j.foreR,-.5);rr(j.foreL,-.5);rr(j.hips,.1);if(this.cfg&&j.cape)rr(j.cape,.75+S(t*6)*.1);}
    if(this.act==='wave'&&this.cfg.gear){rr(j.armL,0,0,-2.5-S(t*9)*.25);rr(j.foreL,0,0,-.3-S(t*9)*.35);if(this.at>1.8)this.act=null;}
    else if(this.act==='wave'){rr(j.armR,0,0,2.5+S(t*9)*.25);rr(j.foreR,0,0,.3+S(t*9)*.35);if(this.at>1.8)this.act=null;}
    if(this.act==='throw'){const u=Math.min(1,this.at/.6);rr(j.armR,u<.4?1.1*u/.4:1.1-3.6*(u-.4)/.6);rr(j.torso,.1,u<.4?.5:-.5*(u-.4)/.6);if(u>=1)this.act=null;}
    if(this.act==='point'){rr(j.armR,-1.5,.1,.05);rr(j.foreR,-.05);if(this.at>1.1)this.act=null;}
    if(this.act==='cheer'){rr(j.armR,0,0,2.7);rr(j.armL,0,0,-2.7);j.hips.position.y+=Math.abs(S(t*8))*.12;if(this.at>1.6)this.act=null;}
    if(this.act==='hold'){rr(j.armR,-1.9);rr(j.foreR,-.2);} }
}
