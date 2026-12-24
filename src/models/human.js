import * as THREE from 'three';
import {Sculpt,P,mats,mix,toonMat} from '../core/toon.js';
const PI=Math.PI;
export const SKINS=['#fbe0cc','#f3c9a5','#dfa679','#c1845a','#8f5a3c','#5d3a2a'];
export const HAIR_COLORS=['#2a2028','#5a3524','#a35a2c','#e2b45a','#e8e2dc','#c8453f','#3f7fb8','#7d5bb5','#e985ab','#4f9e74'];
export const HAIRS={feminine:[['long','Long'],['bob','Bob'],['ponytail','Ponytail'],['braids','Braids'],['bun','Bun'],['curls','Curls'],['short','Short'],['pixie','Tousled']],masculine:[['short','Short'],['pixie','Tousled'],['swept','Swept'],['curls','Curls'],['buzz','Buzz'],['ponytail','Ponytail'],['bob','Bob'],['long','Long']]};
export const OUTFITS={
  trail:{name:'Trailkeeper',desc:'Hooded coat, sturdy boots, many pockets.',c:['#2f7d76','#f0b23c','#5a4636']},
  harbour:{name:'Harbour',desc:'Striped knit and rolled sleeves.',c:['#f6efe0','#2f5fa8','#3a4766']},
  orchard:{name:'Orchard',desc:'Dungarees and a sun hat.',c:['#e2703f','#4a78b0','#f0d9a0']},
  festival:{name:'Festival',desc:'A flared tunic with a bright sash.',c:['#c23a5e','#ffd166','#4b2a4f']},
  storm:{name:'Stormchaser',desc:'Oilskin coat and tall boots.',c:['#f2b92e','#38435e','#2b3040']},
  scholar:{name:'Scholar',desc:'Cape, waistcoat and a good book.',c:['#5b4a94','#e9e2f2','#33294f']},
  frost:{name:'Highlander',desc:'Fur collar, quilted all through.',c:['#7fb6d6','#fff8ee','#4a5a7a'],need:4,hint:'Relight four beacons'},
  warden:{name:'Lightwarden',desc:'White and gold. You earned it.',c:['#fdf6e6','#f2a93b','#6b4a2c'],need:7,hint:'Finish the story'},
};
export const PALETTES=[null,['#2f7d76','#f0b23c','#5a4636'],['#c8453f','#fdf0d5','#40303a'],['#3f6fb8','#ffd166','#2c3650'],['#5f9f4a','#fbe8b0','#4a3a2a'],['#e07aa3','#fff1f5','#5a3f66'],['#2b2b38','#ff7a4d','#1b1b26'],['#8a63c9','#a8f0dc','#35264f']];
function hair(s,back,style,c){ const d=mix(c,'#000000',.22); const cap=(k=1)=>{s.add(P.ball(),c,[0,.075,-.068],[.25*k,.235*k,.232*k]);};
  const fringe=()=>{for(const[x,r,w]of[[-.15,.5,.09],[-.05,.22,.1],[.07,-.15,.1],[.16,-.5,.085]])s.add(P.ball(),c,[x,.185,.135],[w,.07,.075],[-.3,0,r]);};
  if(style==='buzz'){s.add(P.ball(),mix(c,'#caa58a',.2),[0,.085,-.055],[.225,.205,.215]);return;}
  cap(); if(style!=='swept'&&style!=='curls')fringe();
  if(style==='short')s.two(P.ball(),c,[.215,.04,.03],[.05,.12,.1]).add(P.ball(),d,[0,-.07,-.14],[.2,.13,.13]);
  if(style==='pixie')for(let i=0;i<13;i++){const a=i*2.4,h=.25+.7*((i*.31)%1),r=Math.sqrt(1-h*h);s.add(P.cone(6),i%2?c:d,[Math.cos(a)*r*.24,.05+h*.24,Math.sin(a)*r*.22-.04],[.07,.17,.07],[Math.sin(a)*r*1.4,0,-Math.cos(a)*r*1.4]);}
  if(style==='swept'){for(let i=0;i<6;i++)s.add(P.ball(),i%2?c:d,[-.14+i*.055,.21+Math.sin(i*.6)*.05,.09-i*.012],[.09,.075,.17],[-.35,.3,-.25]);s.two(P.ball(),d,[.21,.03,0],[.05,.1,.12]);}
  if(style==='curls')for(let i=0;i<30;i++){const y=1-i/30*1.3,a=i*2.4,r=Math.sqrt(Math.max(0,1-y*y));const z=Math.sin(a)*r*.27-.05;if(y<.55&&z>.02)continue;s.add(P.ball(),i%3?c:d,[Math.cos(a)*r*.28,.05+y*.27,z],.088);}
  if(style==='bob')s.add(P.ball(),c,[0,-.03,-.1],[.27,.23,.17]).two(P.ball(),c,[.232,-.04,.02],[.05,.18,.12]);
  if(style==='long'){s.two(P.ball(),c,[.232,-.08,.02],[.045,.22,.09]);back.add(P.ball(),c,[0,-.14,-.02],[.25,.36,.12]).add(P.ball(),d,[.05,-.33,0],[.17,.22,.09]).add(P.ball(),c,[-.08,-.31,.01],[.14,.2,.08]);}
  if(style==='ponytail'){s.two(P.ball(),c,[.215,0,.07],[.04,.13,.06]);back.add(P.tor(.35),'#ffb52e',[0,.1,-.04],.055,[.5,0,0]).add(P.ball(),c,[0,.0,-.13],[.1,.17,.1],[.35,0,0]).add(P.ball(),d,[0,-.2,-.14],[.075,.19,.075],[-.1,0,0]);}
  if(style==='braids')for(const q of[1,-1]){for(let i=0;i<5;i++)s.add(P.ball(),i%2?d:c,[q*(.235+.01*i),-.1-i*.085,.06],[.06,.06,.055]);s.add(P.tor(.4),'#ff7a59',[q*.275,-.5,.06],.035,[PI/2,0,0]).add(P.ball(),c,[q*.275,-.55,.06],[.04,.055,.04]);}
  if(style==='bun')s.add(P.ball(),d,[0,.27,-.15],.125).add(P.tor(.25),'#ffb52e',[0,.21,-.12],.085,[1,0,0]).two(P.ball(),c,[.22,-.03,.09],[.03,.13,.04]);
}
// cfg:{body:'feminine'|'masculine',skin,hair,hairColor,outfit,palette,hat}
export class Human{
  constructor(cfg){ this.obj=new THREE.Group(); this.build(cfg); this.t=Math.random()*9; this.speed=0; this.act=null; this.at=0; this.air=false; this.blink=2; }
  build(cfg){ this.cfg=cfg; this.obj.clear(); const F=cfg.body==='feminine',o=cfg.outfit||'trail',[A,B,C]=cfg.palette||OUTFITS[o]?.c||OUTFITS.trail.c; const sk=cfg.skin||SKINS[1],m=mats(.0125),j=this.j={}; const root=this.root=new THREE.Group(); this.obj.add(root); root.scale.setScalar(cfg.scale||1.12);
    const J=(p,n,pos,fn)=>{const g=new THREE.Group();g.position.set(...pos);const s=new Sculpt();fn(s);s.build(m,g);p.add(g);j[n]=g;return g;};
    const sw=F?.155:.19, hw=F?.15:.14, legC=o==='orchard'?B:o==='harbour'?C:C, boot=mix(C,'#1b1210',.45), sleeve=o==='orchard'||o==='scholar'?B:A;
    J(root,'hips',[0,.72,0],s=>{ s.add(P.ball(),legC,[0,0,0],[hw+.02,.12,.125]); });
    J(j.hips,'torso',[0,.06,0],s=>{ const top=o==='orchard'||o==='scholar'?B:A;
      s.add(P.cap(1),top,[0,.2,0],[F?.135:.16,.15,F?.11:.125]).add(P.ball(),top,[0,.34,0],[sw+.015,.1,.12]).add(P.cyl(1,1,10),sk,[0,.44,0],[.055,.1,.055]);
      if(F)s.add(P.ball(),top,[0,.27,.055],[.125,.075,.075]);
      if(o==='trail'||o==='storm'||o==='frost'){ s.add(P.cyl(.72,1.05,18),A,[0,.03,0],[F?.2:.205,.34,.17]).add(P.box(),B,[0,.2,F?.133:.128],[.035,.36,.02]).add(P.tor(.13),C,[0,.1,0],[F?.15:.17,.13,.2],[PI/2,0,0]).add(P.box(),B,[.05,.1,.145],[.06,.05,.03]);
        s.two(P.box(),mix(A,'#000',.18),[.105,0,.158],[.08,.08,.03],[0,.35,0]); if(o==='trail')s.add(P.tor(.42),B,[0,.41,-.01],[.13,.12,.16],[PI/2-.25,0,0]).add(P.ball(),A,[0,.37,-.14],[.13,.12,.08]); if(o==='storm')s.add(P.tor(.36),A,[0,.42,-.01],[.12,.11,.2],[PI/2-.2,0,0]).add(P.cyl(.85,1.05,18),A,[0,-.16,0],[.235,.12,.195]);
        if(o==='frost'){for(let i=0;i<12;i++){const a=i/12*2*PI;s.add(P.ball(),B,[Math.cos(a)*.14,.4,Math.sin(a)*.12],.062);}for(let i=0;i<14;i++){const a=i/14*2*PI;s.add(P.ball(),B,[Math.cos(a)*.21,-.13,Math.sin(a)*.18],.045);}} }
      if(o==='harbour'){for(let i=0;i<5;i++)s.add(P.tor(.09),B,[0,.08+i*.065,0],[F?.142:.166,F?.118:.132,.16],[PI/2,0,0]);s.add(P.tor(.3),B,[0,.41,0],[.1,.09,.13],[PI/2,0,0]).add(P.cone(4),B,[0,.33,.125],[.07,.12,.03],[PI,0,0]); if(F)s.add(P.cyl(.66,1.1,18),C,[0,-.08,0],[.21,.24,.185]);}
      if(o==='orchard'){s.add(P.box(),B,[0,.2,F?.13:.12],[.2,.2,.04]).two(P.box(),B,[.085,.3,.0],[.04,.03,.27]).two(P.box(),B,[.085,.32,.1],[.04,.12,.04],[-.3,0,0]).two(P.ball(),'#ffd166',[.085,.28,F?.155:.145],.018).add(P.box(),mix(B,'#fff',.2),[0,.2,F?.155:.145],[.1,.08,.02]).add(P.cyl(.95,1,16),B,[0,.03,0],[F?.155:.17,.14,.135]);}
      if(o==='festival'){s.add(P.cyl(.55,1.15,20),A,[0,-.07,0],[F?.24:.21,.32,F?.22:.18]).add(P.tor(.1),B,[0,-.22,0],[F?.275:.24,F?.25:.205,.24],[PI/2,0,0]).add(P.tor(.32),B,[0,.1,0],[F?.14:.165,.125,.17],[PI/2,0,0]).add(P.ball(),B,[.13,.09,.1],.055).add(P.box(),B,[.16,-.05,.13],[.05,.24,.02],[-.15,0,.12]).add(P.tor(.2),B,[0,.4,0],[.11,.1,.15],[PI/2,0,0]);}
      if(o==='scholar'){s.add(P.cyl(.95,1.02,16),A,[0,.17,0],[F?.146:.17,.28,.133]).add(P.box(),B,[0,.25,F?.13:.126],[.07,.16,.02]).two(P.ball(),'#f2c14e',[.03,.12,.136],.013).add(P.box(),'#c8453f',[0,.36,.13],[.09,.05,.03]); if(F)s.add(P.cyl(.64,1.12,18),C,[0,-.09,0],[.215,.26,.19]);}
      if(o==='warden'){s.add(P.cyl(.6,1.12,20),A,[0,-.08,0],[.215,.42,.185]).add(P.box(),B,[0,-.02,.15],[.09,.5,.03],[-.1,0,0]).add(P.tor(.16),B,[0,.1,0],[F?.15:.17,.13,.2],[PI/2,0,0]).two(P.half(),B,[sw+.04,.33,0],[.1,.08,.11],[0,0,-.35]).add(P.gem(),'#ffe9a8',[0,.34,.14],[.035,.05,.025],[0,0,0],{glow:true}).add(P.tor(.2),B,[0,.41,0],[.11,.1,.15],[PI/2,0,0]);}
      // satchel strap
      if(!cfg.npc&&o!=='warden')s.add(P.tor(.07,6.28),mix(C,'#b07a45',.5),[0,.2,0],[.2,.215,.4],[0,0,0].map((x,i)=>i===2?.6:x)); });
    if(o==='scholar'||o==='warden')J(j.torso,'cape',[0,.38,-.1],s=>{s.add(P.cyl(.55,1,14),o==='warden'?B:A,[0,-.3,-.02],[.27,.62,.07]).add(P.tor(.3),mix(o==='warden'?B:A,'#000',.15),[0,.0,.09],[.15,.12,.12],[PI/2,0,0]);});
    if(!cfg.npc)J(j.torso,'pack',[-.2,.0,-.02],s=>{s.add(P.cyl(1,1,8),'#8a5f34',[0,.09,0],[.05,.02,.05]).add(P.cyl(1,1,8),'#8a5f34',[0,-.07,0],[.055,.025,.055]).add(P.cyl(1,1,8),'#ffd97a',[0,.01,0],[.038,.13,.038],[0,0,0],{glow:true}).add(P.tor(.12,PI),'#8a5f34',[0,.1,0],.04);for(let i=0;i<4;i++){const a=i*PI/2+.78;s.add(P.cyl(1,1,5),'#8a5f34',[Math.cos(a)*.044,.01,Math.sin(a)*.044],[.007,.14,.007]);}});
    J(j.torso,'head',[0,.49,.01],s=>{ s.add(P.ball(),sk,[0,.12-.09,.0],[.215,.215,.215]).add(P.ball(),sk,[0,-.05,.03],[F?.155:.175,.12,.16]).two(P.ball(),sk,[.215,.02,-.01],[.035,.055,.04]).add(P.ball(),mix(sk,'#d0785a',.2),[0,-.012,.222],[.022,.02,.022]);
      s.two(P.ball(),'#ffffff',[.085,.03,.183],[.045,.056,.025],[0,.35,0]).two(P.cap(1),mix(cfg.hairColor||'#5a3524','#000',.15),[.088,.112,.198],[.009,.022,.008],[0,.3,1.45]).two(P.ball(),mix(sk,'#ff6f61',.42),[.125,-.04,.155],[.03,.018,.01],[0,.6,0]).add(P.tor(.18,1.8),'#8a3b32',[0,-.055,.192],[.035,.025,.03],[.1,0,PI+.67]);
      if(F)s.two(P.cap(1),'#1d1626',[.122,.075,.184],[.008,.014,.008],[0,.3,.9]);
      const hat=cfg.hat; if(o==='orchard'&&!cfg.nohat){s.add(P.cyl(1,1.02,22),B==='#4a78b0'?C:B,[0,.2,-.02],[.4,.02,.4],[-.1,0,0]).add(P.half(),B==='#4a78b0'?C:B,[0,.2,-.02],[.245,.19,.245],[-.1,0,0]).add(P.tor(.12),A,[0,.23,-.02],.24,[PI/2-.1,0,0]);}
      if(o==='storm'&&!cfg.nohat)s.add(P.half(),A,[0,.15,-.04],[.285,.21,.285],[-.12,0,0]).add(P.cyl(1,1.1,20),A,[0,.155,-.05],[.36,.02,.38],[-.18,0,0]).add(P.tor(.1),B,[0,.18,-.04],.28,[PI/2-.12,0,0]);
      if(o==='frost'&&!cfg.nohat){s.add(P.half(),A,[0,.14,-.04],[.285,.25,.285],[-.12,0,0]).add(P.ball(),B,[0,.36,-.06],.075);for(let i=0;i<14;i++){const a=i/14*2*PI;s.add(P.ball(),B,[Math.cos(a)*.27,.155+Math.sin(a)*.02,Math.sin(a)*.27-.04],.055);}}
      if(cfg.hood)s.add(P.ball(),A,[0,.05,-.09],[.29,.3,.26]).add(P.cone(10),A,[0,.3,-.16],[.16,.3,.16],[-.7,0,0]); if(cfg.mask)s.add(P.ball(),'#efe9f5',[0,.02,.05],[.2,.215,.19]).two(P.ball(),'#1b1426',[.075,.04,.225],[.035,.055,.02],[0,.3,.3]); if(cfg.beard)s.add(P.ball(),cfg.hairColor,[0,-.11,.1],[.15,.15,.11]).two(P.ball(),cfg.hairColor,[.06,-.035,.2],[.06,.022,.025],[0,0,-.3]); if(cfg.glasses)s.two(P.tor(.12),'#6b4a2c',[.085,.03,.215],.058).add(P.box(),'#6b4a2c',[0,.035,.225],[.05,.01,.01]); });
    // pupils (own joint for blinking)
    J(j.head,'eyes',[0,.03,0],s=>{const ec=cfg.eye||'#4a3222';s.two(P.ball(),ec,[.08,-.002,.2],[.029,.041,.014],[0,.35,0]).two(P.ball(),'#17101c',[.079,-.002,.207],[.017,.026,.012],[0,.35,0]).two(P.ball(),'#ffffff',[.071,.016,.219],[.009,.011,.006],[0,0,0],{glow:true});});
    if(!cfg.hood&&!cfg.bald){const back=new Sculpt(),g=new THREE.Group();const hs=new Sculpt(); hair(hs,back,cfg.hair||'short',cfg.hairColor||HAIR_COLORS[1]);hs.build(m,j.head);if(back.a.length){g.position.set(0,.02,-.2);back.build(m,g);j.head.add(g);j.hairb=g;}}
    for(const q of[1,-1]){const R=q>0?'R':'L'; J(j.torso,'arm'+R,[q*(sw+.02),.35,0],s=>{const rolled=o==='harbour'||o==='orchard';s.add(P.ball(),sleeve,[0,-.01,0],[.065,.065,.065]).add(P.cap(1),sleeve,[q*.012,-.11,0],[F?.044:.052,.09,F?.046:.054],[0,0,q*.08]);});
      J(j['arm'+R],'fore'+R,[q*.025,-.21,0],s=>{const rolled=o==='harbour'||o==='orchard';s.add(P.cap(1),rolled?sk:sleeve,[0,-.08,0],[.04,.07,.042]).add(P.tor(.35),rolled?sleeve:B,[0,rolled?-.02:-.15,0],.043,[PI/2,0,0]).add(P.ball(),o==='frost'?B:sk,[0,-.205,.005],[.046,.058,.046]);});
      J(j.hips,'leg'+R,[q*.082,-.03,0],s=>{s.add(P.cap(1),legC,[0,-.15,0],[F?.068:.072,.13,.076]);});
      J(j['leg'+R],'shin'+R,[0,-.32,0],s=>{const tall=o==='storm'||o==='trail'||o==='warden'||o==='frost';s.add(P.cap(1),tall?boot:legC,[0,-.13,0],[tall?.066:.058,.11,tall?.068:.06]);if(tall)s.add(P.tor(.3),o==='frost'?B:mix(boot,'#fff',.15),[0,-.02,0],.062,[PI/2,0,0]);s.add(P.ball(),boot,[0,-.3,.04],[.07,.06,.12]).add(P.box(),mix(boot,'#fff',.55),[0,-.35,.04],[.125,.025,.22]);});}
    this.obj.traverse(n=>{if(n.isMesh)n.userData.h=1;}); }
  play(a){this.act=a;this.at=0;}
  update(dt){ this.t+=dt;this.at+=dt; const j=this.j,t=this.t,v=this.speed,S=Math.sin,mv=Math.min(1,v/5),run=Math.max(0,Math.min(1,(v-7)/5)); const w=this.ph=(this.ph||0)+dt*(v>0.2?5+v*.75:0);
    const a=S(w)*(.55+.35*run)*mv, rr=(g,x=0,y=0,z=0)=>g&&g.rotation.set(x,y,z);
    rr(j.legR,-a);rr(j.legL,a);rr(j.shinR,Math.max(0,S(w-1.1+PI))*(1+.6*run)*mv*-1*-1);rr(j.shinL,Math.max(0,S(w-1.1))*(1+.6*run)*mv);
    const el=-.25-1.1*run-.25*mv; rr(j.armR,a*.9,0,.12+S(t*1.8)*.02);rr(j.armL,-a*.9,0,-.12-S(t*1.8)*.02);rr(j.foreR,el);rr(j.foreL,el);
    rr(j.hips,.05*mv+.16*run,a*.12);rr(j.torso,S(t*1.8)*.012,-a*.22);rr(j.head,-.04*mv-.12*run+S(t*.9)*.02,S(t*.5)*.08*(1-mv)+a*.08); j.hips.position.y=.72+Math.abs(S(w))*.05*mv+S(t*1.8)*.004;
    if(j.cape)rr(j.cape,.08+.5*mv+.3*run+S(t*5)*.05*mv); if(j.hairb)rr(j.hairb,.1+.35*mv+S(w*2)*.08*mv+S(t*2)*.02);
    this.blink-=dt;if(j.eyes){j.eyes.scale.y=this.blink<.1?.1:1;if(this.blink<0)this.blink=2+Math.random()*4;}
    if(this.air){rr(j.legR,-.7);rr(j.legL,.25);rr(j.shinR,1);rr(j.shinL,.6);rr(j.armR,-.5,0,.9);rr(j.armL,-.5,0,-.9);}
    if(this.act==='wave'){rr(j.armR,0,0,2.5+S(t*9)*.25);rr(j.foreR,0,0,.3+S(t*9)*.35);if(this.at>1.8)this.act=null;}
    if(this.act==='throw'){const u=Math.min(1,this.at/.6);rr(j.armR,u<.4?1.1*u/.4:1.1-3.6*(u-.4)/.6);rr(j.torso,.1,u<.4?.5:-.5*(u-.4)/.6);if(u>=1)this.act=null;}
    if(this.act==='point'){rr(j.armR,-1.5,.1,.05);rr(j.foreR,-.05);if(this.at>1.1)this.act=null;}
    if(this.act==='cheer'){rr(j.armR,0,0,2.7);rr(j.armL,0,0,-2.7);j.hips.position.y+=Math.abs(S(t*8))*.12;if(this.at>1.6)this.act=null;}
    if(this.act==='hold'){rr(j.armR,-1.9);rr(j.foreR,-.2);} }
}
