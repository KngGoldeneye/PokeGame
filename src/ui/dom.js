import * as THREE from 'three'; import {Creature} from '../models/creature.js'; import {play} from '../core/audio.js';
export const ui=()=>document.getElementById('ui');
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function el(html,p=ui()){const t=document.createElement('template');t.innerHTML=html.trim();const n=t.content.firstChild;p?.append(n);return n;}
export const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let tr,ts,tc;const th={};
export function thumb(id,gilded){const k=id+(gilded?'*':'');if(th[k])return th[k];if(!tr){tr=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});tr.setSize(220,220);ts=new THREE.Scene();ts.add(new THREE.HemisphereLight('#fff','#b8a890',1.7));const d=new THREE.DirectionalLight('#fff3d8',2.4);d.position.set(3,6,5);ts.add(d);tc=new THREE.PerspectiveCamera(20,1,.1,60);}
  const c=new Creature(id,{gilded});c.j.orbit?.removeFromParent();c.inner.scale.setScalar(1);c.size=1;c.t=1;c.update(.01);c.inner.position.y=0;c.obj.rotation.y=.45;ts.add(c.obj);const b=new THREE.Box3().setFromObject(c.obj),o=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3());const D=Math.max(s.x,s.y)*.5/Math.tan(.1745)*1.06+s.z*.4;tc.position.set(o.x,o.y+D*.12,o.z+D);tc.lookAt(o);tr.render(ts,tc);ts.remove(c.obj);return th[k]=tr.domElement.toDataURL();}
let tq;export function toast(m){tq=tq?.isConnected?tq:el('<div class="toasts" role="status"></div>');const n=el('<div class="card"></div>',tq);n.textContent=m;setTimeout(()=>n.remove(),3400);}
export async function wipe(fn){const w=document.getElementById('wipe');w.classList.add('on');await sleep(470);await fn();await sleep(90);w.classList.remove('on');await sleep(380);}
let cur=null;export const advance=()=>cur?.();export const talking=()=>!!cur;
export async function say(who,lines,opts){ const b=el(`<div class="talk card"><div class="who"></div><div class="tx" aria-live="polite"></div></div>`);if(who)b.querySelector('.who').textContent=who;else b.querySelector('.who').remove();const tx=b.querySelector('.tx');let ans; lines=[].concat(lines);
  for(let i=0;i<lines.length;i++){const l=lines[i];b.querySelector('.more')?.remove();let n=0,done=false;tx.textContent='';await new Promise(res=>{const t=setInterval(()=>{n+=2;tx.textContent=l.slice(0,n);if(n%6===0)play('type');if(n>=l.length)fin();},22);const fin=()=>{clearInterval(t);tx.textContent=l;if(!done){done=true;if(opts&&i===lines.length-1)res();else el('<div class="more"></div>',b);}};cur=()=>{if(!done)fin();else{play('ui');res();}};b.onclick=()=>cur?.();});}
  if(opts){cur=()=>{};b.onclick=null;ans=await new Promise(r=>{const o=el('<div class="opts"></div>',b);opts.forEach((t,i)=>{const q=el(`<button class="btn ${i?'':'go'}"></button>`,o);q.textContent=t;q.onclick=e=>{e.stopPropagation();play('ok');r(i);};});o.firstChild.focus({preventScroll:true});});}
  b.remove();cur=null;return ans; }

// thumbnail of any model, cached by name
export function thumbObj(key,make){if(th[key])return th[key];thumb('fernip');const o=make(),g=new THREE.Group();g.add(o);o.position.set(0,0,0);o.rotation.set(0,0,0);g.rotation.y=-.5;ts.add(g);const b=new THREE.Box3().setFromObject(g),c=b.getCenter(new THREE.Vector3()),s=b.getSize(new THREE.Vector3()),D=Math.max(s.x,s.y,s.z*.8)*.5/Math.tan(.1745)*1.12+s.z*.5;tc.position.set(c.x,c.y+D*.32,c.z+D);tc.lookAt(c);tr.render(ts,tc);ts.remove(g);return th[key]=tr.domElement.toDataURL();}
