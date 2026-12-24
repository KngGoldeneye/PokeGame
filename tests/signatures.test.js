import test from 'node:test'; import assert from 'node:assert/strict';
import {SIG,sigId} from '../src/data/signatures.js'; import {SPECIES_LIST} from '../src/data/species.js'; import {MOVES} from '../src/data/moves.js'; import {makeGlim,evolve,gainXp,xpFor} from '../src/core/glim.js';
const uniq=f=>{const a=SPECIES_LIST.map(s=>f(SIG[s.id]));assert.equal(new Set(a).size,a.length,a.filter((x,i)=>a.indexOf(x)!==i).join());};
test('every glim has its own attack, animation and gait',()=>{for(const s of SPECIES_LIST)assert.ok(MOVES[sigId(s.id)],s.id);uniq(x=>x.name);uniq(x=>[x.act,x.prop,x.pat].join('+'));uniq(x=>x.gait);uniq(x=>JSON.stringify(x.g));});
test('signatures match one of their owner’s types',()=>{for(const s of SPECIES_LIST)assert.ok(s.types.includes(SIG[s.id].type),s.id);});
test('evolving swaps in the new signature',()=>{const g=makeGlim('fernip',5);assert.ok(g.moves.includes('sig_fernip'));gainXp(g,xpFor(15)-g.xp);evolve(g);assert.ok(g.moves.includes('sig_bramblam')&&!g.moves.includes('sig_fernip'));assert.ok(g.moves.length<=4);});
test('default sets keep a free move and the signature',()=>{for(const s of SPECIES_LIST)for(const l of[5,25,50]){const g=makeGlim(s.id,l);assert.ok(g.moves.length<=4&&new Set(g.moves).size===g.moves.length);assert.ok(g.moves.some(m=>MOVES[m].cost===0),s.id);assert.ok(g.moves.includes(sigId(s.id)),s.id+l);}});
