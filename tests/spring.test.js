import test from 'node:test'; import assert from 'node:assert/strict';
import {drink,rest,refillLeft,restCost,store,fetch} from '../src/core/spring.js'; import {makeGlim,stat} from '../src/core/glim.js';
const mk=()=>{const S={party:[makeGlim('fernip',10),makeGlim('skiffle',10)],coin:100,wins:0};S.party[0].hp=1;S.party[1].hp=0;return S;};
test('a drink is partial, skips the fainted and needs refilling',()=>{const S=mk();assert.equal(drink(S),1);assert.ok(S.party[0].hp<stat(S.party[0],'hp')/2);assert.equal(S.party[1].hp,0);S.party[0].hp=1;assert.equal(drink(S),0);S.wins=3;assert.equal(refillLeft(S),1);S.wins=4;assert.equal(drink(S),1);});
test('a drink is not wasted on a healthy team',()=>{const S=mk();S.party.forEach(g=>g.hp=stat(g,'hp'));assert.equal(drink(S),0);assert.equal(refillLeft(S),0);});
test('full rest costs coins',()=>{const S=mk(),c=restCost(S);assert.ok(rest(S));assert.equal(S.coin,100-c);assert.equal(S.party[1].hp,stat(S.party[1],'hp'));assert.ok(!rest(S));});
test('storage is not a free heal',()=>{const S=mk(),g=S.party[0];store(S,g);fetch(S,g);assert.equal(g.hp,1);store(S,g);S.wins+=4;fetch(S,g);assert.equal(g.hp,stat(g,'hp'));});
