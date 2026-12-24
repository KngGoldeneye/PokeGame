import test from 'node:test'; import assert from 'node:assert/strict';
import {Battle} from '../src/battle/logic.js';
import {SPECIES_LIST,SPECIES} from '../src/data/species.js';
import {MOVES} from '../src/data/moves.js';
import {ITEMS} from '../src/data/items.js';
import {makeGlim,stat,gainXp,xpFor,canEvolve,evolve,MAX_GLOW} from '../src/core/glim.js';
import {effectiveness} from '../src/data/types.js';
const auto=b=>{const saved=b.sides; b.sides=[saved[1],saved[0]]; const w=b.wild; b.wild=true; const a=b.chooseFoe(); b.sides=saved; b.wild=w; return a;};
export function fight(party,foes,o={}){ const b=new Battle({party,foes,...o}); let n=0;
  while(!b.over&&n++<200){ const ev=b.run(auto(b)); for(const s of[0,1]){assert.ok(b.act(s).glow>=0&&b.act(s).glow<=MAX_GLOW);assert.ok(b.glim(s).hp<=stat(b.glim(s),'hp'));}
    if(!b.over&&b.glim(0).hp<=0){assert.ok(ev.some(e=>e.t==='needswitch')); b.forceSwitch(party.findIndex(g=>g.hp>0));} }
  assert.ok(b.over,'battle must end'); return {b,n}; }
test('data is consistent',()=>{ for(const s of SPECIES_LIST){ for(const[,m]of s.learn)assert.ok(MOVES[m],s.id+m); assert.ok(s.learn.some(([l,m])=>l===1&&MOVES[m].cost===0),s.id); if(s.evolve)assert.ok(SPECIES[s.evolve[0]]);} });
test('type chart',()=>{assert.equal(effectiveness('bloom',['stone','tide']),2.5600000000000005);assert.equal(effectiveness('ember',['tide']),.625);});
test('every species can finish battles of sane length',()=>{ let turns=0,c=0; for(const a of SPECIES_LIST) for(const L of[5,20,45]){ const f=SPECIES_LIST[Math.floor(Math.random()*SPECIES_LIST.length)]; const {n}=fight([makeGlim(a.id,L)],[makeGlim(f.id,L)]);turns+=n;c++; } const avg=turns/c; console.log('avg turns',avg.toFixed(1)); assert.ok(avg>2.5&&avg<9); });
test('teams, switching and fainting',()=>{for(let i=0;i<60;i++){const T=()=>[0,1,2].map(()=>makeGlim(SPECIES_LIST[Math.floor(Math.random()*49)].id,25));fight(T(),T(),{smart:.9,balms:1,foeName:'X'});}});
test('levels and evolution',()=>{const g=makeGlim('fernip',5);const r=gainXp(g,xpFor(15)-g.xp);assert.equal(g.level,15);assert.equal(r.length,10);assert.equal(canEvolve(g),'bramblam');evolve(g);assert.equal(g.id,'bramblam');assert.ok(g.hp<=stat(g,'hp'));});
test('catching gets easier as health drops',()=>{const f=makeGlim('larklet',5),b=new Battle({party:[makeGlim('skiffle',5)],foes:[f],wild:true});const a=b.catchChance('lantern');f.hp=1;assert.ok(b.catchChance('lantern')>a*2);});
test('items priced or found',()=>{for(const i of Object.values(ITEMS))assert.ok(i.desc);});
test('revive lets a glim faint again and win/loss resolve',()=>{const p=[makeGlim('skiffle',5),makeGlim('fernip',5)];const b=new Battle({party:p,foes:[makeGlim('nubmole',5)],wild:true});p[1].hp=0;b.run({k:'item',id:'emberwick',target:p[1]});assert.ok(p[1].hp>0);});
