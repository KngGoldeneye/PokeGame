// Pure battle rules. Every call returns a list of events that the scene plays back.
import {MOVES,STATUS} from '../data/moves.js';
import {SPECIES} from '../data/species.js';
import {ITEMS,lanternPower} from '../data/items.js';
import {effectiveness} from '../data/types.js';
import {stat,displayName,clamp,MAX_GLOW,irnd} from '../core/glim.js';

export class Battle{
  constructor({party,foes,wild=false,foeName='',ambush=false,smart=.5,balms=0,night=false,ease=null,rng=Math.random}){
    Object.assign(this,{ease,wild,foeName,smart,balms,night,rng}); this.turn=0; this.over=null; this.escapes=0; this.down=new Set();
    this.sides=[{team:party,i:party.findIndex(g=>g.hp>0),used:new Set()},{team:foes,i:0,used:new Set()}];
    this.ambush=ambush;
    for(const s of [0,1]) this.enter(s,[]);
    if(ambush) this.act(0).glow++;
  }
  act(s){return this.sides[s].f;}
  glim(s){return this.sides[s].team[this.sides[s].i];}
  trait(s){return SPECIES[this.glim(s).id].trait;}
  chance(p){return this.rng()<p;}
  enter(s,ev){ const side=this.sides[s]; side.f={glow:2,st:{atk:0,def:0,spi:0,res:0,spd:0},brace:false,statT:0,braced:0,heals:0}; side.used.add(side.i);
    const g=this.glim(s); if(g.status) side.f.statT=3;
    const t=this.trait(s); if(t==='kindled') side.f.glow++; if(t==='swiftwake'){side.f.st.spd=1; ev.push({t:'stage',s,k:'spd',d:1,why:'Swift Wake'});} return ev; }
  val(s,k){ const st=this.act(s).st[k], g=this.glim(s); let v=stat(g,k)*(st>=0?(1+st*.4):1/(1-st*.4));
    if(k==='spd'&&g.status==='snare') v*=.5; if(k==='atk'&&g.status==='scorch') v*=.8; return v; }
  estimate(s,mv){ const m=MOVES[mv]; if(!m.pow) return 0; const g=this.glim(s),d=this.glim(1-s),o=1-s;
    const phys=m.cat==='might', A=this.val(s,phys?'atk':'spi'), D=this.val(o,phys?'def':'res');
    let x=m.pow*.14*Math.pow(A/D,.85)*(1+g.level*.035);
    if(SPECIES[g.id].types.includes(m.type)) x*=1.25;
    const eff=effectiveness(m.type,SPECIES[d.id].types); x*=eff;
    const t=SPECIES[d.id].trait; if(t==='thickhide'&&phys||t==='warded'&&!phys) x*=.88;
    if(this.trait(s)==='underdog'&&g.hp<stat(g,'hp')/3) x*=1.3;
    if(d.status==='dread') x*=1.15;
    if(this.night&&m.type==='shade'||!this.night&&m.type==='dawn') x*=1.08;
    if(this.act(o).brace) x*=.5;
    if(this.turn>20) x*=1+(this.turn-20)*.08; // long battles burn hotter
    if(m.hits) x*=(m.hits[0]+m.hits[1])/2;
    return x; }
  usable(s){return this.glim(s).moves.filter(m=>MOVES[m].cost<=this.act(s).glow);}
  // ---- foe brain
  chooseFoe(){
    const f=this.act(1), g=this.glim(1), foe=this.glim(0), side=this.sides[1], hpR=g.hp/stat(g,'hp');
    if(!this.wild&&this.balms>0&&hpR<.3&&this.chance(.7)) return {k:'balm'};
    if(!this.wild&&this.smart>.6&&hpR>.35&&this.chance(.35)){ // swap out of a terrible matchup
      const bad=i=>Math.max(...SPECIES[foe.id].types.map(t=>effectiveness(t,SPECIES[side.team[i].id].types)));
      if(bad(side.i)>1.5&&!side.swapped){const j=side.team.findIndex((x,i)=>i!==side.i&&x.hp>0&&bad(i)<1);if(j>=0){side.swapped=true;return{k:'switch',i:j};}} }
    let best=null; const opts=[];
    for(const id of g.moves){ const m=MOVES[id]; if(m.cost>f.glow) continue; let v;
      if(m.pow){ const e=this.estimate(1,id); v=Math.min(e,foe.hp*1.1)*m.acc/100; if(e>=foe.hp) v*=1.6; v/=1+m.cost*.12; if(m.drain) v*=1.2; if(m.status&&!foe.status) v*=1.1; }
      else{ const maxhp=stat(g,'hp'); v=0; const ref=foe.hp*.3+4;
        if(m.heal) v=hpR<.5?ref*1.8:0; if(m.self) v=Object.keys(m.self).every(k=>f.st[k]<2)&&hpR>.55?ref*.8:0;
        if(m.status&&!foe.status) v=ref*1.05; if(m.cleanse&&g.status) v+=ref*.4; }
      opts.push([v*(1+(1-this.smart)*(this.rng()-.5)*1.6),id]); }
    const saving=g.moves.map(x=>MOVES[x]).some(m=>m.pow&&m.cost>f.glow&&m.cost<=f.glow+3);
    opts.sort((a,b)=>b[0]-a[0]); best=opts[0];
    if(!best||best[0]<=0||(saving&&f.glow<=1&&this.chance(.25+.2*this.smart)&&!f.braced)) return {k:'brace'};
    return {k:'move',id:best[1]};
  }
  // ---- turn. a = {k:'move',id}|{k:'brace'}|{k:'switch',i}|{k:'item',id,target}|{k:'lantern',id,aim}|{k:'flee'}
  // plays a turn straight through; q gives the skill scores (0..1) for {strike,guard}
  run(a,q={}){ const g=this.play(a),out=[]; let r=g.next(); while(!r.done){out.push(...r.value.ev); r=g.next(q[r.value.ask]??0);} return [...out,...r.value]; }
  // the same turn as a generator that pauses whenever the player can act on an attack
  *play(a){
    const ev=[]; this.turn++; const b=this.chooseFoe();
    for(const s of [0,1]){this.act(s).brace=false;}
    const pri=x=>x.k==='move'?(MOVES[x.id].first?1:0):x.k==='brace'?4:5;
    const order=[[0,a],[1,b]], start=[this.glim(0),this.glim(1)]; const pa=pri(a),pb=pri(b);
    if(pb>pa||(pa===pb&&(this.val(1,'spd')>this.val(0,'spd')||(this.val(1,'spd')===this.val(0,'spd')&&this.chance(.5))))) order.reverse();
    for(const [s,x] of order){ if(this.over||this.glim(s).hp<=0||this.glim(s)!==start[s]) continue; if(this.glim(1-s).hp<=0&&x.k==='move') continue; yield* this.do(s,x,ev); if(this.over) return ev; }
    for(const [s] of order) this.endTurn(s,ev);
    this.checkFaint(ev); return ev;
  }
  *do(s,x,ev){
    const g=this.glim(s),f=this.act(s);
    if(x.k==='brace'){f.brace=true;f.braced=2;f.glow=clamp(f.glow+1,0,MAX_GLOW);ev.push({t:'brace',s});return;}
    f.braced=Math.max(0,f.braced-1);
    if(x.k==='switch'){ ev.push({t:'recall',s,g}); this.sides[s].i=x.i; ev.push({t:'send',s,g:this.glim(s)}); this.enter(s,ev); return; }
    if(x.k==='wait'){ev.push({t:'say',m:x.m});return;}
    if(x.k==='balm'){ this.balms--; const amt=Math.round(stat(g,'hp')*.5); this.heal(s,amt,ev,this.foeName+' uses a balm!'); return; }
    if(x.k==='item'){ const it=ITEMS[x.id],t=x.target||g; ev.push({t:'say',m:`You use a ${it.name}.`});
      if(it.kind==='glow'){f.glow=clamp(f.glow+it.glow,0,MAX_GLOW);ev.push({t:'glow',s,v:f.glow});}
      else if(it.kind==='heal'){ if(t===g) this.heal(s,it.heal,ev); else {t.hp=Math.min(stat(t,'hp'),t.hp+it.heal);ev.push({t:'say',m:`${displayName(t)} feels better.`});} }
      else if(it.kind==='cure'){t.status=null;ev.push({t:'cure',s,g:t});}
      else if(it.kind==='revive'){t.hp=Math.round(stat(t,'hp')/2);this.down.delete(t);t.status=null;ev.push({t:'say',m:`${displayName(t)} is glowing again!`});} return; }
    if(x.k==='flee'){ this.escapes++; const p=.55+.25*(this.escapes-1)+(this.val(0,'spd')>this.val(1,'spd')?.3:0); if(g.status!=='snare'&&this.chance(p)){this.over='fled';ev.push({t:'flee',ok:true});}else ev.push({t:'flee',ok:false,snared:g.status==='snare'}); return; }
    if(x.k==='lantern'){ const c=this.catchChance(x.id,x.aim||1), ok=this.chance(c); let sways=3; if(!ok) sways=c>.5?2:this.chance(.5)?1:irnd(0,2);
      ev.push({t:'lantern',id:x.id,sways,ok,g:this.glim(1),aim:x.aim}); if(ok) this.over='caught'; return; }
    // moves
    if(g.status==='drowse'){ ev.push({t:'say',s,m:`${displayName(g)} is fast asleep.`}); return; }
    if(g.status==='jolt'&&this.chance(.25)){ ev.push({t:'joltstop',s}); return; }
    const m=MOVES[x.id],o=1-s; f.glow=Math.max(0,f.glow-m.cost); ev.push({t:'move',s,m,glow:f.glow,flare:!!x.flare});
    const skill=m.pow?yield {ev:ev.splice(0),ask:s?'guard':'strike',m}:0;
    if(m.status||m.pow){ if(!this.chance(m.acc/100)){ev.push({t:'miss',s});return;} }
    if(m.pow){
      const hits=m.hits?irnd(...m.hits):1, eff=effectiveness(m.type,SPECIES[this.glim(o).id].types); let total=0,n=0;
      for(let i=0;i<hits&&this.glim(o).hp>0;i++){ const crit=!!x.flare||this.chance(.06+(m.crit||0)+(this.trait(s)==='keen'?.08:0));
        let d=this.estimate(s,x.id); if(m.hits) d/=(m.hits[0]+m.hits[1])/2; d*=s?1-.55*skill:1+.3*skill; if(x.flare)d*=1.35; if(this.ease)d*=s?this.ease.foe:this.ease.me; d=Math.max(1,Math.round(d*(crit?1.5:1)*(.9+this.rng()*.2)));
        const tg=this.glim(o); d=Math.min(d,tg.hp); tg.hp-=d; total+=d;n++; ev.push({t:'hit',s:o,d,crit,eff,hp:tg.hp,m,braced:this.act(o).brace,skill,multi:hits>1}); }
      if(m.hits) ev.push({t:'say',m:`Struck ${n} time${n>1?'s':''}!`});
      if(eff>1.1&&this.act(o).glow>0&&this.glim(o).hp>0){this.act(o).glow--;ev.push({t:'dazzle',s:o,v:this.act(o).glow});}
      if(m.drain) this.heal(s,Math.max(1,Math.round(total*m.drain)),ev);
      if(m.recoil){const r=Math.min(g.hp-1,Math.round(total*m.recoil)); if(r>0){g.hp-=r;ev.push({t:'chip',s,d:r,hp:g.hp,why:'is hurt by its own charge.'});}}
      if(m.cat==='might'&&this.trait(o)==='thorny'){const r=Math.min(g.hp,Math.max(1,Math.round(stat(g,'hp')/14)));g.hp-=r;ev.push({t:'chip',s,d:r,hp:g.hp,why:'is pricked by thorns.'});}
    }
    if(s===1&&m.pow&&skill>.95&&this.glim(o).hp>0){this.act(o).glow=clamp(this.act(o).glow+1,0,MAX_GLOW);ev.push({t:'glow',s:o,v:this.act(o).glow});} // a clean block feeds your lamp
    if(x.flare) this.flareUp(s,m.type,ev);
    if(m.self) for(const k in m.self) this.stage(s,k,m.self[k],ev);
    if(m.cleanse&&g.status){g.status=null;ev.push({t:'cure',s,g});}
    if(m.heal){this.heal(s,Math.round(stat(g,'hp')*m.heal*Math.pow(.6,f.heals)),ev);f.heals++;} // repeated healing tires
    if(m.glow&&g.hp>0){f.glow=clamp(f.glow+m.glow,0,MAX_GLOW);ev.push({t:'glow',s,v:f.glow});}
    if(this.glim(o).hp>0){
      if(m.foeGlow&&this.act(o).glow>0){this.act(o).glow--;ev.push({t:'dazzle',s:o,v:this.act(o).glow});}
      if(m.foe&&this.chance(m.foeCh??1)) for(const k in m.foe) this.stage(o,k,m.foe[k],ev);
      if(m.status&&this.chance(m.status.ch)) this.afflict(o,m.status.id,ev,!m.pow);
    }
    this.checkFaint(ev,true);
  }
  // the Flare special: each Light leaves something different behind
  flareUp(s,type,ev){ const o=1-s,g=this.glim(s),st={ember:'scorch',bloom:'snare',storm:'jolt',frost:'chill',shade:'dread'}[type];
    if(st){if(this.glim(o).hp>0&&!this.glim(o).status)this.afflict(o,st,ev);} else if(type==='stone')this.stage(s,'def',2,ev); else{ if(type==='dawn'&&g.status){g.status=null;ev.push({t:'cure',s,g});} this.heal(s,Math.round(stat(g,'hp')*.2),ev); } }
  heal(s,amt,ev,why){ const g=this.glim(s),mx=stat(g,'hp'); if(this.turn>30) amt=Math.round(amt*.3); const d=Math.min(mx-g.hp,amt); if(why) ev.push({t:'say',m:why}); g.hp+=d; ev.push({t:'heal',s,d,hp:g.hp}); }
  stage(s,k,d,ev){ const st=this.act(s).st,n=clamp(st[k]+d,-3,3); ev.push({t:'stage',s,k,d:n-st[k],try:d}); st[k]=n; }
  afflict(s,id,ev,loud){ const g=this.glim(s);
    if(g.status){ if(loud) ev.push({t:'say',m:'It has no further effect.'}); return; }
    if(this.trait(s)==='clearhead'&&this.chance(.5)){ev.push({t:'say',m:`${displayName(g)} keeps a clear head!`});return;}
    if(id==='drowse'){if(this.act(s).slept){if(loud)ev.push({t:'say',m:`${displayName(g)} is wide awake now!`});return;}this.act(s).slept=true;} // no sleep chains
    g.status=id; this.act(s).statT=id==='drowse'?irnd(1,2):4; ev.push({t:'status',s,id}); }
  endTurn(s,ev){ const g=this.glim(s),f=this.act(s); if(g.hp<=0) return;
    const chip=(n,why)=>{const d=Math.min(g.hp,Math.max(1,Math.round(stat(g,'hp')/n)));g.hp-=d;ev.push({t:'chip',s,d,hp:g.hp,why,status:g.status});};
    if(g.status==='scorch') chip(14,'smoulders.'); if(g.status==='snare') chip(18,'is squeezed by roots.');
    if(g.hp<=0) return;
    if(this.trait(s)==='hearty'&&g.hp<stat(g,'hp')) this.heal(s,Math.max(1,Math.round(stat(g,'hp')/20)),ev);
    if(!(g.status==='chill'&&this.chance(.5))) f.glow=clamp(f.glow+1,0,MAX_GLOW); ev.push({t:'glow',s,v:f.glow,quiet:true});
    if(g.status&&--f.statT<=0){ const was=g.status; g.status=null; ev.push({t:'cure',s,g,was}); }
  }
  checkFaint(ev){ for(const s of [1,0]){ const g=this.glim(s); if(g.hp>0||this.down.has(g)) continue;
      this.down.add(g); g.status=null; ev.push({t:'faint',s,g});
      const o=1-s; if(this.glim(o).hp>0&&this.trait(o)==='gloweater'){this.act(o).glow=clamp(this.act(o).glow+1,0,MAX_GLOW);ev.push({t:'glow',s:o,v:this.act(o).glow});}
      if(s===1) ev.push({t:'xp',g});
      const left=this.sides[s].team.some(x=>x.hp>0);
      if(!left){ if(!this.over) this.over=s?'won':'lost'; }
      else if(s===1){ const j=this.nextFoe(); this.sides[1].i=j; ev.push({t:'send',s:1,g:this.glim(1)}); this.enter(1,ev); }
      else ev.push({t:'needswitch'}); } }
  nextFoe(){ const t=this.sides[1].team; let c=t.map((g,i)=>i).filter(i=>t[i].hp>0); return c[0]; }
  forceSwitch(i){ const ev=[]; this.sides[0].i=i; ev.push({t:'send',s:0,g:this.glim(0)}); this.enter(0,ev); return ev; }
  catchChance(id,aim=1){ const g=this.glim(1),s=SPECIES[g.id],r=g.hp/stat(g,'hp');
    return clamp(s.catch*(1.25-r*1.0)*lanternPower(id,s.types,this.night)*aim*(g.status==='drowse'?1.6:g.status?1.3:1),.01,1); }
  xpValue(g){ const b=SPECIES[g.id].base; const sum=Object.values(b).reduce((a,c)=>a+c,0); return Math.round((sum/300)*(g.level*7+8)*(this.wild?1:1.35)); }
}
