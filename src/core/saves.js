// Every journey has a slot of its own, so writing one can never touch another.
// The first slot is the key the game has always used: older saves need no conversion.
export const FIRST='lanternwild.save.v1',PRE='lanternwild.journey.';
const keyOf=id=>id==='first'?FIRST:PRE+id,LS=()=>{try{return globalThis.localStorage;}catch{return null;}};
export const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const ok=s=>s&&typeof s==='object'&&s.starter&&Array.isArray(s.party)&&s.party.length>0;
export function load(id,ls=LS()){try{const s=JSON.parse(ls.getItem(keyOf(id)));if(!ok(s))return null;s.sid=id;return s;}catch{return null;}}
export function save(s,ls=LS()){try{s.sid??=newId();s.savedAt=Date.now();ls.setItem(keyOf(s.sid),JSON.stringify(s));return true;}catch{return false;}}
export function erase(id,ls=LS()){try{ls.removeItem(keyOf(id));return true;}catch{return false;}}
// newest first; anything unreadable is left alone and simply not listed
export function list(ls){try{ls??=LS();const ids=[];for(let i=0;i<ls.length;i++){const k=ls.key(i);if(k===FIRST)ids.push('first');else if(k?.startsWith(PRE))ids.push(k.slice(PRE.length));}return ids.map(i=>load(i,ls)).filter(Boolean).sort((a,b)=>(b.savedAt||0)-(a.savedAt||0));}catch{return[];}}
export const friends=s=>Object.values(s.dex||{}).filter(v=>v===2).length;
export const spent=t=>{const m=Math.floor((t||0)/60);return m<1?'just begun':m<60?`${m} min played`:`${Math.floor(m/60)} h ${m%60} min played`;};
export function when(t,now=Date.now()){if(!t)return'';const a=new Date(t),b=new Date(now),d=Math.round((new Date(b.getFullYear(),b.getMonth(),b.getDate())-new Date(a.getFullYear(),a.getMonth(),a.getDate()))/864e5);return d<=0?'last played today':d===1?'last played yesterday':d<7?`last played ${d} days ago`:'last played '+a.toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});}
export const blocked=()=>{try{const l=LS();if(!l)return true;l.setItem('lanternwild.test','1');l.removeItem('lanternwild.test');return false;}catch{return !(LS()?.length>0);}};
