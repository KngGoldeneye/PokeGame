// The player's house: what it holds, what it costs, what fits.
export const ROOMS=[null,{w:7,d:6,name:'Cottage',cost:0},{w:9,d:7,name:'Townhouse',cost:900},{w:12,d:8,name:'Lantern Hall',cost:3000}];
const F=(name,price,w,d,cozy,o={})=>({name,price,w,d,cozy,...o});
export const FURN={
 bed:F('Patchwork bed',120,2,2,6),nest:F('Glim nest',90,2,2,5),rug:F('Star rug',80,3,2,4,{flat:1}),moonrug:F('Moon rug',160,3,3,7,{flat:1}),table:F('Round table',90,2,2,4),chair:F('Stool',35,1,1,2),sofa:F('Cloud sofa',220,3,1,8),
 lamp:F('Lantern post',60,1,1,4),plant:F('Potted fern',45,1,1,3),tree:F('Indoor blossom',260,1,1,9),shelf:F('Bookshelf',130,2,1,5),desk:F('Map desk',180,2,1,6),clock:F('Tall clock',210,1,1,7),stove:F('Kettle stove',240,1,1,8),fire:F('Hearth',420,3,1,14),
 tank:F('Glow tank',360,2,1,12),harp:F('Moon harp',480,1,1,13),scope:F('Star scope',540,1,1,14),fountain:F('Spring bowl',700,2,2,18),crystal:F('Saltglass cluster',380,1,1,11,{need:3}),beaconet:F('Little beacon',900,1,1,24,{need:6}),throne:F('Warden’s chair',1200,1,1,30,{need:7}),
};
export const WALLS=['#e9d3b0','#b7d9c8','#c9b8ec','#f0b7b0','#a9c9e8','#3d3266'],FLOORS=['#a87848','#d9b884','#6a4a5c','#7f9aa8','#8fae78','#e6e0f0']; export const PAINT=120;
export const newHome=()=>({lv:1,items:[{k:'rug',x:2,z:2,r:0},{k:'lamp',x:0,z:0,r:0}],store:{bed:1},wall:0,floor:0,own:{w0:1,f0:1}});
export const size=it=>{const f=FURN[it.k];return it.r%2?[f.d,f.w]:[f.w,f.d];};
export function fits(home,it,skip=-1){ const R=ROOMS[home.lv],[w,d]=size(it); if(it.x<0||it.z<0||it.x+w>R.w||it.z+d>R.d)return false; const flat=!!FURN[it.k].flat, dx=Math.floor(R.w/2);
  if(!flat&&it.x<=dx&&it.x+w>dx&&it.z+d>=R.d)return false; // keep the doorway clear
  return home.items.every((o,i)=>{if(i===skip||!!FURN[o.k].flat!==flat)return true;const[a,b]=size(o);return it.x+w<=o.x||o.x+a<=it.x||it.z+d<=o.z||o.z+b<=it.z;}); }
export function findSpot(home,k){const R=ROOMS[home.lv];for(let r=0;r<2;r++)for(let z=0;z<R.d;z++)for(let x=0;x<R.w;x++){const it={k,x,z,r};if(fits(home,it))return it;}return null;}
export function buy(S,k){const f=FURN[k];if((S.beacons+(S.beat?.final?1:0))<(f.need||0)||S.coin<f.price)return false;S.coin-=f.price;S.home.store[k]=(S.home.store[k]||0)+1;return true;}
export function upgrade(S){const n=ROOMS[S.home.lv+1];if(!n||S.coin<n.cost)return false;S.coin-=n.cost;S.home.lv++;return true;}
export const cozy=h=>h?h.items.reduce((a,i)=>a+FURN[i.k].cozy,0)+(h.lv-1)*10:0;
export const coinBonus=h=>Math.min(25,Math.floor(cozy(h)/5)); // percent more coins from battles
export const BED=[0,8,6,4]; // wins between free nights at home
export const bedLeft=S=>Math.max(0,BED[S.home.lv]-((S.wins||0)-(S.slept??-99)));
