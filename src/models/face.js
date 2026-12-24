// Faces are painted onto a clear shell over the head, so features stay crisp and free of ink outlines.
import * as THREE from 'three'; import {mix} from '../core/toon.js';
const cache={};
function paint(o,shut){ const c=document.createElement('canvas');c.width=512;c.height=384;const x=c.getContext('2d'),F=o.F,ink='#2a1a26',brow=mix(o.hair,'#1a1016',.35); x.lineCap=x.lineJoin='round';
  for(const q of[-1,1]){ x.save();x.translate(256+q*83,190);x.scale(q,1); // +x points to the outside of the face
    const g=x.createRadialGradient(26,72,2,26,72,38);g.addColorStop(0,F?'rgba(255,96,104,.5)':'rgba(240,96,80,.26)');g.addColorStop(1,'rgba(255,96,96,0)');x.fillStyle=g;x.fillRect(-20,30,95,85);
    const w=F?37:33,h=F?47:36;
    if(shut){x.strokeStyle=ink;x.lineWidth=F?9:8;x.beginPath();x.moveTo(-w*.85,8);x.quadraticCurveTo(0,30,w*.9,6);x.stroke();if(F){x.lineWidth=6;x.beginPath();x.moveTo(w*.7,14);x.lineTo(w*1.2,22);x.stroke();}}
    else{ x.save();x.beginPath();x.moveTo(-w,4);x.bezierCurveTo(-w*.8,-h*1.05,w*.75,-h*1.12,w,-2);x.bezierCurveTo(w*.85,h*.95,-w*.7,h*1.02,-w,4);x.closePath();x.fillStyle='#fff';x.fill();x.clip();
      const ir=F?27:23,iy=F?0:-2,ig=x.createLinearGradient(0,iy-ir*1.3,0,iy+ir*1.3);ig.addColorStop(0,mix(o.eye,'#120a18',.6));ig.addColorStop(.55,o.eye);ig.addColorStop(1,mix(o.eye,'#ffffff',.5));x.fillStyle=ig;x.beginPath();x.ellipse(-3,iy,ir,ir*1.28,0,0,7);x.fill();x.fillStyle='#150c18';x.beginPath();x.ellipse(-3,iy,ir*.46,ir*.64,0,0,7);x.fill();x.fillStyle='rgba(42,26,50,.2)';x.fillRect(-60,-70,120,70-h*.52);
      x.restore();x.fillStyle='#fff';x.beginPath();x.ellipse(q*-9-3,iy-14,F?9.5:8,F?11.5:9,0,0,7);x.fill();x.beginPath();x.arc(q*9-3,iy+14,4.5,0,7);x.fill();
      x.strokeStyle=ink;x.lineWidth=F?10:7.5;x.beginPath();x.moveTo(-w,2);x.bezierCurveTo(-w*.8,-h*1.05,w*.75,-h*1.12,w+(F?5:1),-4);x.stroke();
      if(F){x.lineWidth=7;for(const[a,b,d,e]of[[w*.72,-h*.55,w*1.2,-h*.92],[w*.98,-h*.2,w*1.46,-h*.46]]){x.beginPath();x.moveTo(a,b);x.quadraticCurveTo((a+d)/2+5,b,d,e);x.stroke();}}
      x.lineWidth=3;x.globalAlpha=.55;x.beginPath();x.moveTo(-w*.3,h*.78);x.quadraticCurveTo(w*.4,h*.86,w*.86,h*.34);x.stroke();x.globalAlpha=1; }
    x.strokeStyle=brow;x.lineWidth=F?7:13;x.beginPath();x.moveTo(-w*.75,F?-66:-56);x.quadraticCurveTo(w*.3,F?-82:-66,w*1.08,F?-62:-52);x.stroke(); x.restore(); }
  x.strokeStyle=mix(o.skin,'#8a3a30',.5);x.lineWidth=F?5:7;x.beginPath();x.moveTo(249,238);x.quadraticCurveTo(257,F?245:248,266,238);x.stroke();
  if(F){x.fillStyle=mix(o.skin,'#d8384f',.62);x.beginPath();x.moveTo(231,277);x.quadraticCurveTo(247,268,256,273);x.quadraticCurveTo(265,268,281,277);x.quadraticCurveTo(256,302,231,277);x.fill();x.strokeStyle=mix(o.skin,'#6a1c2c',.75);x.lineWidth=4;x.beginPath();x.moveTo(228,276);x.quadraticCurveTo(256,289,284,276);x.stroke();}
  else{x.strokeStyle=mix(o.skin,'#4a1820',.75);x.lineWidth=6.5;x.beginPath();x.moveTo(225,276);x.quadraticCurveTo(258,295,289,271);x.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t; }
export const jaw=F=>v=>{if(v.y<0){const k=1+v.y*(F?.27:.1);v.x*=k;v.z*=1+v.y*.07;if(!F)v.y*=1.05;}};
export function face(o){ const k=JSON.stringify(o),T=cache[k]||(cache[k]=[paint(o,false),paint(o,true)]); const R=.2205,g=new THREE.SphereGeometry(1,28,20,Math.PI/2-.98,1.96,.86,1.42),a=g.attributes.position,f=jaw(o.F),v=new THREE.Vector3(); for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i);f(v);a.setXYZ(i,v.x*R,v.y*R,v.z*R);}
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:T[0],transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.material.onBeforeCompile=s=>{};m.renderOrder=2;m.userData.T=T;return m; }
