// Springs help, but they are not a free full heal.
import {stat,healFull} from './glim.js';
export const REFILL=4; // battles won before the shared water returns
export const refillLeft=S=>Math.max(0,REFILL-((S.wins||0)-(S.dip??-REFILL)));
export const restCost=S=>20+7*Math.max(1,...S.party.map(g=>g.level));
export function drink(S){ if(refillLeft(S))return 0; let n=0; for(const g of S.party){const mx=stat(g,'hp');if(g.hp>0&&g.hp<mx){g.hp=Math.min(mx,g.hp+Math.ceil(mx*.4));n++;}} if(n)S.dip=S.wins||0; return n; }
export function rest(S){ const c=restCost(S); if((S.coin||0)<c)return false; S.coin-=c; S.party.forEach(healFull); S.dip=(S.wins||0)-REFILL; return true; }
// glims in storage mend only while the others are out winning
export const store=(S,g)=>{g.dw=S.wins||0;return g;};
export const fetch=(S,g)=>{if((S.wins||0)-(g.dw??-REFILL)>=REFILL)healFull(g);delete g.dw;return g;};
