import test from 'node:test'; import assert from 'node:assert/strict';
import {SEA,SKY} from '../src/data/habitat.js'; import {SPECIES} from '../src/data/species.js'; import {REGIONS} from '../src/data/world.js'; import {FIELD} from '../src/data/field.js';
test('sea and sky glims exist and belong there',()=>{assert.equal(SEA.length,REGIONS.length);assert.equal(SKY.length,REGIONS.length);for(const t of SEA)for(const k in t||{})assert.ok(SPECIES[k]&&FIELD[k]==='surf',k);for(const t of SKY)for(const k in t)assert.ok(SPECIES[k]&&FIELD[k]==='fly',k);});
