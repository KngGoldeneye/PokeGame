import {SPECIES} from '../data/species.js';
import {MOVES} from '../data/moves.js';
export const MAX_LEVEL=60, MAX_GLOW=6;
export const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
export const irnd=(a,b)=>Math.floor(rnd(a,b+1));
export const pick=a=>a[Math.floor(Math.random()*a.length)];
export const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const STATS=['atk','def','spi','res','spd'];
export const STAT_NAMES={hp:'Health',atk:'Might',def:'Guard',spi:'Spirit',res:'Ward',spd:'Speed'};
export const TEMPERS={steady:[null,null],bold:['atk','res'],sturdy:['def','spd'],dreamy:['spi','def'],gentle:['res','atk'],hasty:['spd','def'],brash:['atk','spi'],wise:['spi','atk'],stubborn:['def','spi'],patient:['res','spd'],nimble:['spd','res']};
export const xpFor=l=>Math.round(7*l*l+l*l*l*.2); // total xp at level l
let uid=1;
export function makeGlim(id,level,o={}){
  const s=SPECIES[id]; if(!s) throw new Error('No species '+id);
  const g={uid:Date.now().toString(36)+(uid++).toString(36)+irnd(0,999),id,level,xp:xpFor(level),name:null,
    seed:Object.fromEntries(['hp',...STATS].map(k=>[k,o.seed??irnd(0,15)])),temper:o.temper||pick(Object.keys(TEMPERS)),
    gilded:o.gilded??Math.random()<1/120,status:null,bond:0,known:[],moves:[]};
  g.known=s.learn.filter(([l])=>l<=level).map(([,m])=>m);
  g.moves=o.moves||defaultMoves(g.known); g.hp=stat(g,'hp'); return g;
}
export function defaultMoves(known){ // newest four, but always keep a free one
  let m=known.slice(-4); const sig=known.filter(x=>MOVES[x].sig).pop(); if(sig&&!m.includes(sig))m=[...m.slice(-3),sig]; if(!m.some(x=>MOVES[x].cost===0)){const f=known.filter(x=>MOVES[x].cost===0)[0]; if(f) m=[f,...m.filter(x=>x!==sig).slice(-(sig?2:3)),...(sig?[sig]:[])];} return m;
}
export function stat(g,k){
  const b=SPECIES[g.id].base[k]+g.seed[k]*.8, L=g.level;
  if(k==='hp') return Math.round(14+L*1.2+b*(L+8)/45);
  const [up,dn]=TEMPERS[g.temper]; let v=4+b*(L+5)/55; if(k===up) v*=1.1; if(k===dn) v*=.9; return Math.round(v);
}
export const displayName=g=>g.name||SPECIES[g.id].name;
export function gainXp(g,amt,cap=MAX_LEVEL){ // returns list of {level,learned[],evolve}
  const out=[]; if(g.level>=cap) return out; g.xp+=amt;
  while(g.level<cap&&g.xp>=xpFor(g.level+1)){
    const before=stat(g,'hp'); g.level++; const learned=learnAt(g); if(g.hp>0) g.hp+=stat(g,'hp')-before; g.bond++;
    out.push({level:g.level,learned});
  }
  if(g.level>=cap) g.xp=xpFor(cap);
  return out;
}
export function learnAt(g){ const got=[];
  for(const [l,m] of SPECIES[g.id].learn) if(l<=g.level&&!g.known.includes(m)){g.known.push(m);got.push(m); const old=MOVES[m].sig?g.moves.findIndex(x=>MOVES[x].sig):-1; if(old>=0)g.moves[old]=m; else if(g.moves.length<4) g.moves.push(m); // a new signature takes the old one's place
   } return got; }
export const canEvolve=g=>{const e=SPECIES[g.id].evolve; return e&&g.level>=e[1]?e[0]:null;};
export function evolve(g){ const to=canEvolve(g); if(!to) return []; const r=g.hp/stat(g,'hp'); g.id=to; g.hp=Math.max(1,Math.round(stat(g,'hp')*r)); return learnAt(g); }
export const healFull=g=>{g.hp=stat(g,'hp');g.status=null;};
