import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const ramp=new THREE.DataTexture(new Uint8Array([120,175,225,255]),4,1,THREE.RedFormat); ramp.minFilter=ramp.magFilter=THREE.NearestFilter; ramp.needsUpdate=true;
export const V3=THREE.Vector3, col=c=>new THREE.Color(c);
export const mix=(a,b,t)=>'#'+col(a).lerp(col(b),t).getHexString();
function rim(m,amt){ m.onBeforeCompile=s=>{ s.uniforms.uFlash=m.userData.flash; s.uniforms.uFlashC=m.userData.flashC;
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uFlash; uniform vec3 uFlashC;')
  .replace('#include <opaque_fragment>',`float rimv=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.); outgoingLight+=diffuseColor.rgb*rimv*${amt.toFixed(2)}; outgoingLight=mix(outgoingLight,uFlashC,uFlash);\n#include <opaque_fragment>`);}; }
export function toonMat(o={}){ const m=new THREE.MeshToonMaterial({vertexColors:true,gradientMap:ramp,...o}); m.userData={flash:{value:0},flashC:{value:new THREE.Color('#fff')}}; rim(m,.55); return m; }
export const glowMat=()=>new THREE.MeshBasicMaterial({vertexColors:true,fog:true});
export const outlineMat=(w=.022,c='#1b1426')=>{ const m=new THREE.MeshBasicMaterial({color:c,side:THREE.BackSide,fog:true}); m.onBeforeCompile=s=>{ s.vertexShader=s.vertexShader.replace('#include <begin_vertex>',`vec3 transformed=position+normal*${w.toFixed(4)};`);}; m.customProgramCacheKey=()=>'ol'+w; return m; };
const E=new THREE.Euler(),Q=new THREE.Quaternion(),M4=new THREE.Matrix4();
// Small parts do not need round-the-clock curves: swap in a coarser copy to suit the size it ends up.
const lite=new Map();const coarse=(g,m)=>{const p=g.parameters,t=g.type;let l=lite.get(g);if(!l)lite.set(g,l={});if(l[m])return l[m];const k=m==='s';let r=g;
  if(t==='SphereGeometry'&&p.widthSegments>12)r=new THREE.SphereGeometry(p.radius,k?8:12,k?5:8,p.phiStart,p.phiLength,p.thetaStart,p.thetaLength);
  else if(t==='CapsuleGeometry'&&p.radialSegments>8)r=new THREE.CapsuleGeometry(p.radius,p.length,k?2:3,k?6:9);
  else if(t==='TorusGeometry')r=new THREE.TorusGeometry(p.radius,p.tube,k?4:6,Math.max(5,Math.round((k?12:16)*p.arc/6.2832)),p.arc);
  else if(t==='LatheGeometry')r=new THREE.LatheGeometry(p.points,k?6:9);
  else if(t==='CylinderGeometry'&&p.radialSegments>12)r=new THREE.CylinderGeometry(p.radiusTop,p.radiusBottom,p.height,k?8:12);
  return l[m]=r;};
const fitted=(g,s)=>{const v=(Array.isArray(s)?[...s]:[s,s,s]).map(Math.abs).sort((a,b)=>b-a),r=v[1];return r<.05?coarse(g,'s'):r<.15?coarse(g,'m'):g;};
// Sculpt gathers coloured primitives and merges them into one mesh per joint.
const G={}; const prim=(k,f)=>G[k]||(G[k]=f());
export const P={
  ball:()=>prim('ball',()=>new THREE.SphereGeometry(1,20,14)), low:()=>prim('low',()=>new THREE.IcosahedronGeometry(1,1)),
  // coarse versions for small or repeated things
  bit:()=>prim('bit',()=>new THREE.SphereGeometry(1,7,5)), stem:(l=1)=>prim('stem'+l,()=>new THREE.CapsuleGeometry(1,l,2,6)),
  gem:()=>prim('gem',()=>new THREE.OctahedronGeometry(1,0)), rock:()=>prim('rock',()=>new THREE.DodecahedronGeometry(1,0)),
  cyl:(t=1,b=1,n=14)=>prim(`c${t}|${b}|${n}`,()=>new THREE.CylinderGeometry(t,b,1,n)), cone:(n=14)=>prim('k'+n,()=>new THREE.ConeGeometry(1,1,n)),
  cap:(l=1)=>prim('cap'+l,()=>new THREE.CapsuleGeometry(1,l,6,14)), box:()=>prim('box',()=>new THREE.BoxGeometry(1,1,1)),
  tor:(r=.25,a=6.2832)=>prim(`t${r}|${a}`,()=>new THREE.TorusGeometry(1,r,8,22,a)), drop:()=>prim('drop',()=>new THREE.LatheGeometry([[0,-.5],[.45,-.46],[.82,-.33],[.96,-.14],[.88,.06],[.62,.25],[.3,.41],[0,.5]].map(p=>new THREE.Vector2(...p)),12)),half:()=>prim('half',()=>new THREE.SphereGeometry(1,20,10,0,6.2832,0,1.5708)),
};
export class Sculpt{
  constructor(){this.a=[];this.g=[];}
  add(geo,color,p=[0,0,0],s=1,r=[0,0,0],o={}){
    let g=(o.fn?geo:fitted(geo,s)).clone();if(o.fn){const a=g.attributes.position,v=new V3();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);o.fn(v);a.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();}if(g.index)g=g.toNonIndexed(); for(const k of Object.keys(g.attributes)) if(k!=='position'&&k!=='normal') g.deleteAttribute(k);
    const sc=Array.isArray(s)?new V3(...s):new V3(s,s,s);
    g.applyMatrix4(M4.compose(new V3(...p),Q.setFromEuler(E.set(...r)),sc));
    const n=g.attributes.position.count,c=new Float32Array(n*3),c1=col(color),c2=o.to?col(o.to):null,t=new THREE.Color();
    let lo=Infinity,hi=-Infinity; if(c2){for(let i=0;i<n;i++){const y=g.attributes.position.getY(i);lo=Math.min(lo,y);hi=Math.max(hi,y);}}
    for(let i=0;i<n;i++){t.copy(c1);if(c2)t.lerp(c2,(g.attributes.position.getY(i)-lo)/(hi-lo||1));c.set([t.r,t.g,t.b],i*3);}
    g.setAttribute('color',new THREE.BufferAttribute(c,3)); (o.glow?this.g:this.a).push(g); return this; }
  // mirrored left/right copy
  two(geo,color,p,s,r=[0,0,0],o){this.add(geo,color,p,s,r,o);this.add(geo,color,[-p[0],p[1],p[2]],s,[r[0],-r[1],-r[2]],o);return this;}
  geo(){return this.a.length?mergeGeometries(this.a):null;}
  build(mats,grp=new THREE.Group()){
    const g=this.geo(); if(g){const m=new THREE.Mesh(g,mats.toon);m.castShadow=mats.shadow!==false;grp.add(m); if(mats.outline){const o=new THREE.Mesh(g,mats.outline);grp.add(o);}}
    if(this.g.length){const m=new THREE.Mesh(mergeGeometries(this.g),mats.glow);grp.add(m);} return grp; }
}
export const mats=(w)=>({toon:toonMat(),glow:glowMat(),outline:w===0?null:outlineMat(w)});
// lets go of a scene's models on the graphics card; anything still in use is simply sent again
export function disposeTree(o){o.traverse(m=>{if(m.isMesh||m.isPoints){m.geometry.dispose();if(m.isInstancedMesh)m.dispose();}});}
