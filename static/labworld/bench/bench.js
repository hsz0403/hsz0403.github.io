import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {strings} from './strings.js';
import {PlacementGuard} from './placement-guard.js';

const $=id=>document.getElementById(id), viewport=$('viewport');
let lang='en';
try {lang=new URLSearchParams(location.search).get('lang')||localStorage.getItem('labworld-language-v1')||(navigator.language.startsWith('zh')?'zh':'en');} catch {}
if(!strings[lang])lang='en';
const t=key=>strings[lang][key]||key;
const label=value=>typeof value==='string'?value:(value?.[lang]||value?.en||'');
let selected=null, root=null, manifest=null, sourceMode=false, flight=false, dragEnabled=false, dragging=null, look=null, paused=false;
const assets=new Map(), keys=new Set();
let placementGuard=null, placement=null;
let statusKey='helpOrbit', statusSuffix='';
function status(key,suffix=''){statusKey=key;statusSuffix=suffix;$('status').textContent=t(key)+suffix;}
function updateLanguage(value){
  lang=value;document.documentElement.lang=lang==='zh'?'zh-CN':'en';$('language').value=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n));
  for(const option of $('object').options){const a=assets.get(option.value);if(a)option.textContent=label(a.label);}
  document.querySelectorAll('[data-joint-key]').forEach(el=>{const j=selected?.joints?.find(x=>x.node===el.dataset.jointKey);if(j)el.textContent=label(j.name);});
  updateSelectedText();status(statusKey,statusSuffix);
  try{localStorage.setItem('labworld-language-v1',lang);}catch{}
}
$('language').addEventListener('change',()=>updateLanguage($('language').value));
$('retry').onclick=()=>location.reload();
updateLanguage(lang);

let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});}
catch(error){$('load-label').textContent=t('error');$('retry').hidden=false;window.__LOAD_ERROR__=String(error);throw error;}
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
viewport.append(renderer.domElement);
const scene=new THREE.Scene();scene.background=new THREE.Color('#dbe3e6');
const camera=new THREE.PerspectiveCamera(48,1,.005,40);
const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.1;controls.minDistance=.06;controls.maxDistance=8;
const hemisphere=new THREE.HemisphereLight(0xe8f1f8,0x87897e,1.2);scene.add(hemisphere);
const keyLight=new THREE.DirectionalLight(0xfff5e8,2.0);keyLight.position.set(-1,3,1);keyLight.target.position.set(0,0,-.3);keyLight.castShadow=true;
keyLight.shadow.mapSize.set(2048,2048);Object.assign(keyLight.shadow.camera,{left:-1.9,right:1.9,top:1.6,bottom:-1.6,near:.1,far:8});keyLight.shadow.bias=-.0001;keyLight.shadow.normalBias=.0008;scene.add(keyLight,keyLight.target);
const fill=new THREE.DirectionalLight(0xcadff6,.6);fill.position.set(2,1,-1);scene.add(fill);
const studio=new THREE.Scene();studio.background=new THREE.Color(.22,.25,.27);
for(const [position,size,intensity] of [[[0,3,0],[3,2],3],[[-2,1,1],[2,2],1.5],[[2,2,-1],[2,2],2]]){
 const box=new THREE.Mesh(new THREE.PlaneGeometry(...size),new THREE.MeshBasicMaterial({color:new THREE.Color(intensity,intensity,intensity),side:THREE.DoubleSide}));box.position.set(...position);box.lookAt(0,0,0);studio.add(box);
}
const pmrem=new THREE.PMREMGenerator(renderer), environment=pmrem.fromScene(studio,.07);scene.environment=environment.texture;pmrem.dispose();
studio.traverse(o=>{o.geometry?.dispose();o.material?.dispose();});
const selectionBox=new THREE.Box3Helper(new THREE.Box3(),0x3687a0);selectionBox.visible=false;scene.add(selectionBox);
const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2();
const tablePlane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
const temp=new THREE.Vector3();
function resize(){
 const w=viewport.clientWidth,h=viewport.clientHeight;
 if(!w||!h)return;
 const aspect=manifest?.sourceCamera?.aspect||1.6;
 const sw=sourceMode?Math.min(w,h*aspect):w,sh=sourceMode?sw/aspect:h;
 renderer.setPixelRatio($('quality').value==='balanced'?1:Math.min(devicePixelRatio||1,2));
 renderer.setSize(sw,sh,false);Object.assign(renderer.domElement.style,{position:'absolute',left:`${(w-sw)/2}px`,top:`${(h-sh)/2}px`,width:`${sw}px`,height:`${sh}px`});
 camera.aspect=sw/sh;camera.updateProjectionMatrix();
}
new ResizeObserver(resize).observe(viewport);$('quality').onchange=resize;
function clearDamping(){const damp=controls.enableDamping;controls.enableDamping=false;controls.update();controls.enableDamping=damp;}
function exitFlight(){if(flight)controls.target.copy(camera.position).add(new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion));flight=false;look=null;keys.clear();controls.enabled=true;$('fly').setAttribute('aria-pressed','false');status(dragEnabled?'helpDrag':'helpOrbit');}
function setCamera(preset){
 exitFlight();dragging=null;clearDamping();
 const aliases={oblique:'front_oblique',top:'overhead_detail'};
 const p=typeof preset==='string'?(preset==='source'?manifest.sourceCamera:(Array.isArray(manifest.cameraPresets)?manifest.cameraPresets.find(p=>p.id===(aliases[preset]||preset)):manifest.cameraPresets?.[preset])):preset;
 if(!p)return;
 sourceMode=typeof preset==='string'&&preset==='source';camera.fov=p.verticalFovDeg||p.fov||48;camera.up.set(...(p.up||[0,1,0]));camera.position.set(...p.position);controls.target.set(...p.target);camera.lookAt(controls.target);controls.update();resize();
 document.querySelectorAll('[data-camera]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.camera===preset)));render();
}
controls.addEventListener('start',()=>{if(sourceMode){sourceMode=false;resize();}});
document.querySelectorAll('[data-camera]').forEach(b=>b.onclick=()=>manifest&&setCamera(b.dataset.camera));
function render(){if(selected&&selectionBox.visible)selectionBox.box.setFromObject(selected.object);renderer.render(scene,camera);}
function updateSelectedText(){
 $('object-name').textContent=selected?label(selected.label):'';
 $('object-note').textContent=selected?(label(selected.description)||(selected.movable?t('loose'):t('fixed'))):'';
}
function select(id){
 selected=assets.get(id)||null;dragging=null;dragEnabled=false;$('drag').setAttribute('aria-pressed','false');controls.enabled=!flight;
 $('object').value=selected?.id||'';$('focus').disabled=!selected;$('reset').disabled=!selected;$('movement').disabled=!selected?.movable;
 selectionBox.visible=!!selected;updateSelectedText();$('joints').replaceChildren();
 for(const j of selected?.joints||[]){
   const wrap=document.createElement('div');wrap.className='joint';const title=document.createElement('label'),name=document.createElement('span'),value=document.createElement('output');
   const input=document.createElement('input');input.type='range';input.min=j.min;input.max=j.max;input.step='any';input.value=j.value;input.id=`joint-${j.node}`;title.htmlFor=input.id;value.htmlFor=input.id;name.dataset.jointKey=j.node;name.textContent=label(j.name);
   const display=()=>{value.textContent=j.unit==='m'?`${Math.round(j.value*1000)} mm`:`${Math.round(j.value*180/Math.PI)}°`;};display();
   input.oninput=()=>{setJoint(j.node,Number(input.value));display();};title.append(name,value);wrap.append(title,input);$('joints').append(wrap);
 }
 if(selected?.joints?.length){const note=document.createElement('p');note.className='muted';note.dataset.i18n='jointNote';note.textContent=t('jointNote');$('joints').append(note);}
 status(flight?'helpFly':'helpOrbit');render();
}
function applyJoint(j,value){
 j.value=THREE.MathUtils.clamp(value,j.min,j.max);
 if(j.unit==='m'){j.object.position.copy(j.restPosition);j.object.position[j.axis]+=j.value-(j.rest||0);}
 else{const axis=new THREE.Vector3(j.axis==='x'?1:0,j.axis==='y'?1:0,j.axis==='z'?1:0);j.object.quaternion.copy(j.restQuaternion).multiply(new THREE.Quaternion().setFromAxisAngle(axis,j.value-(j.rest||0)));}
}
function syncJoint(j){
 const input=$(`joint-${j.node}`);if(input){input.value=j.value;const output=input.parentElement.querySelector('output');output.textContent=j.unit==='m'?`${Math.round(j.value*1000)} mm`:`${Math.round(j.value*180/Math.PI)}°`;}
}
function setJoint(node,value){
 for(const a of assets.values())for(const j of a.joints||[])if(j.node===node){
  const start=j.value,end=THREE.MathUtils.clamp(value,j.min,j.max);
  const radius=new THREE.Box3().setFromObject(a.object).getSize(new THREE.Vector3()).length();
  const result=placementGuard.transition(a.id,t=>applyJoint(j,start+(end-start)*t),Math.abs(end-start)*(j.unit==='m'?1:radius));
  syncJoint(j);status(result.blocked?'blocked':(dragEnabled?'helpDrag':'helpOrbit'));render();return j.value;
 }
}
function restPose(a){a.object.position.copy(a.restPosition);a.object.quaternion.copy(a.restQuaternion);for(const j of a.joints||[])applyJoint(j,j.rest||0);}
function resetAsset(a){
 const saved={position:a.object.position.clone(),quaternion:a.object.quaternion.clone(),joints:a.joints.map(j=>j.value)};
 restPose(a);placementGuard.refresh(a.id);
 const conflict=placementGuard.conflict(a.id);
 if(conflict){a.object.position.copy(saved.position);a.object.quaternion.copy(saved.quaternion);a.joints.forEach((j,i)=>applyJoint(j,saved.joints[i]));placementGuard.refresh(a.id);}
 a.joints.forEach(syncJoint);status(conflict?'resetBlocked':'helpOrbit');return !conflict;
}
function resetAll(){for(const a of assets.values())restPose(a);placementGuard.refreshAll();selected?.joints.forEach(syncJoint);status('helpOrbit');render();}
function moveAsset(id,point){
 const a=assets.get(id);if(!a?.movable)return {blocked:true,obstacle:'fixed',fraction:0};
 const result=placementGuard.move(id,point.isVector3?point:new THREE.Vector3(...point));
 status(result.blocked?'blocked':'helpDrag');render();return result;
}
$('object').onchange=()=>select($('object').value);$('reset').onclick=()=>{if(selected)resetAsset(selected);render();};$('reset-all').onclick=resetAll;
$('focus').onclick=()=>{if(!selected)return;const bounds=new THREE.Box3().setFromObject(selected.object),center=bounds.getCenter(new THREE.Vector3()),size=bounds.getSize(new THREE.Vector3()).length();setCamera({position:center.clone().add(new THREE.Vector3(.8,.7,1.2).multiplyScalar(Math.max(.13,size))).toArray(),target:center.toArray(),fov:42});};
function rotate(angle){
 if(!selected?.movable)return;
 const a=selected,box=new THREE.Box3().setFromObject(a.object),center=box.getCenter(new THREE.Vector3());
 const position=a.object.getWorldPosition(new THREE.Vector3()),rotation=a.object.getWorldQuaternion(new THREE.Quaternion());
 const inverseParent=a.object.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
 const apply=t=>{const delta=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),angle*t);
  const world=position.clone().sub(center).applyQuaternion(delta).add(center);
  a.object.position.copy(a.object.parent.worldToLocal(world));a.object.quaternion.copy(inverseParent).multiply(delta).multiply(rotation);};
 const result=placementGuard.transition(a.id,apply,Math.abs(angle)*box.getSize(new THREE.Vector3()).length());
 status(result.blocked?'blocked':(dragEnabled?'helpDrag':'helpOrbit'));render();return result;
}
$('rotate-left').onclick=()=>rotate(Math.PI/12);$('rotate-right').onclick=()=>rotate(-Math.PI/12);
$('drag').onclick=()=>{exitFlight();dragEnabled=!dragEnabled;$('drag').setAttribute('aria-pressed',String(dragEnabled));status(dragEnabled?'helpDrag':'helpOrbit');};
$('fly').onclick=()=>{if(flight){exitFlight();return;}flight=true;dragEnabled=false;$('drag').setAttribute('aria-pressed','false');$('fly').setAttribute('aria-pressed','true');controls.enabled=false;sourceMode=false;resize();status('helpFly');viewport.focus();};
function hit(event){const rect=renderer.domElement.getBoundingClientRect();pointer.set((event.clientX-rect.left)/rect.width*2-1,-(event.clientY-rect.top)/rect.height*2+1);raycaster.setFromCamera(pointer,camera);return raycaster.intersectObject(root,true);}
function owner(object){while(object){const a=assets.get(object.userData.benchAsset);if(a)return a;object=object.parent;}return null;}
let down=null;
renderer.domElement.addEventListener('pointerdown',event=>{
 if(!root||event.button!==0)return;viewport.focus();down={x:event.clientX,y:event.clientY};
 if(flight){look={x:event.clientX,y:event.clientY};renderer.domElement.setPointerCapture(event.pointerId);return;}
 const intersections=hit(event),a=intersections.length?owner(intersections[0].object):null;
 if(dragEnabled&&selected?.movable&&a===selected){
  controls.enabled=false;tablePlane.constant=-selected.object.getWorldPosition(temp).y;
  const point=raycaster.ray.intersectPlane(tablePlane,new THREE.Vector3());
  if(point)dragging={pointer:event.pointerId,offset:point.sub(selected.object.getWorldPosition(new THREE.Vector3()))};renderer.domElement.setPointerCapture(event.pointerId);event.stopImmediatePropagation();
 }
},true);
renderer.domElement.addEventListener('pointermove',event=>{
 if(look&&flight){const e=new THREE.Euler().setFromQuaternion(camera.quaternion,'YXZ');e.y-=(event.clientX-look.x)*.004;e.x=THREE.MathUtils.clamp(e.x-(event.clientY-look.y)*.004,-1.5,1.5);camera.quaternion.setFromEuler(e);look={x:event.clientX,y:event.clientY};return;}
 if(!dragging||event.pointerId!==dragging.pointer)return;hit(event);const point=raycaster.ray.intersectPlane(tablePlane,new THREE.Vector3());if(!point)return;point.sub(dragging.offset);
 moveAsset(selected.id,point);
});
function pointerEnd(event){
 const wasDragging=!!dragging;dragging=null;look=null;controls.enabled=!flight;
 if(renderer.domElement.hasPointerCapture(event.pointerId))renderer.domElement.releasePointerCapture(event.pointerId);
 if(down&&!wasDragging&&!flight&&Math.hypot(event.clientX-down.x,event.clientY-down.y)<4){const intersections=hit(event),a=intersections.length?owner(intersections[0].object):null;if(a)select(a.id);}
 down=null;
}
renderer.domElement.addEventListener('pointerup',pointerEnd);renderer.domElement.addEventListener('pointercancel',()=>{down=null;dragging=null;look=null;controls.enabled=!flight;});
window.addEventListener('keydown',event=>{if(event.key==='Escape'){exitFlight();dragEnabled=false;dragging=null;$('drag').setAttribute('aria-pressed','false');return;}if(!flight||event.target.closest('input,select,button,textarea'))return;if(['w','a','s','d','q','e','shift'].includes(event.key.toLowerCase())){keys.add(event.key.toLowerCase());event.preventDefault();}});
window.addEventListener('keyup',event=>keys.delete(event.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
let last=0, visible=true;
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;}).observe(viewport);
function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.05);last=now;if(paused||document.hidden||!visible||!root)return;
 if(flight&&keys.size){const speed=dt*(keys.has('shift')?.8:.25),forward=new THREE.Vector3(0,0,-1).applyQuaternion(camera.quaternion),right=new THREE.Vector3(1,0,0).applyQuaternion(camera.quaternion);camera.position.addScaledVector(forward,(Number(keys.has('w'))-Number(keys.has('s')))*speed).addScaledVector(right,(Number(keys.has('d'))-Number(keys.has('a')))*speed);camera.position.y+=(Number(keys.has('e'))-Number(keys.has('q')))*speed;controls.target.copy(camera.position).add(forward);}
 if(!flight)controls.update();render();
}
requestAnimationFrame(animate);
renderer.domElement.addEventListener('webglcontextlost',event=>{event.preventDefault();paused=true;$('loading').hidden=false;$('load-label').textContent=t('context');$('retry').hidden=false;window.__LOAD_ERROR__='WebGL context lost';});
async function load(){
 const response=await fetch('./manifest.json',{cache:'no-store'});if(!response.ok)throw Error(`Manifest HTTP ${response.status}`);manifest=await response.json();
 if(manifest.round!=='round00'){
  // R00-013: separate the lighting correction from geometry changes.
  hemisphere.intensity=1.45;keyLight.intensity=1.15;fill.intensity=.7;
  renderer.shadowMap.type=THREE.PCFSoftShadowMap;keyLight.shadow.mapSize.set(2048,2048);keyLight.shadow.radius=3;keyLight.shadow.normalBias=.0015;
 }
 if(manifest.lightingProfile){
  const p=manifest.lightingProfile;hemisphere.intensity=p.hemisphere;keyLight.intensity=p.key;fill.intensity=p.fill;
  keyLight.shadow.bias=p.shadowBias;keyLight.shadow.normalBias=p.shadowNormalBias;
 }
 const modelUrl=new URL(manifest.model||'scene.glb',location.href);modelUrl.searchParams.set('revision',manifest.round);
 const model=await fetch(modelUrl);if(!model.ok)throw Error(`Model HTTP ${model.status}`);const reader=model.body.getReader(),chunks=[];let total=0;const length=Number(model.headers.get('content-length'));
 for(;;){const {done,value}=await reader.read();if(done)break;chunks.push(value);total+=value.byteLength;$('load-label').textContent=`${t('download')} · ${length?Math.round(total/length*100)+'%':(total/1048576).toFixed(1)+' MB'}`;}
 $('load-label').textContent=t('prepare');let data=await new Blob(chunks).arrayBuffer();chunks.length=0;
 if(new Uint8Array(data)[0]===31)data=await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const gltf=await new GLTFLoader().parseAsync(data,new URL('./',location.href).href);root=gltf.scene;scene.add(root);root.updateMatrixWorld(true);
 root.traverse(o=>{if(o.isLight)o.visible=false;if(!o.isMesh)return;o.castShadow=true;o.receiveShadow=true;for(const m of (Array.isArray(o.material)?o.material:[o.material])){if((m.transparent&&m.opacity<.5)||(m.transmission>.5))o.castShadow=false;for(const key of ['map','normalMap','roughnessMap','metalnessMap'])if(m[key])m[key].anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());}});
 const placementResponse=await fetch('./placement.json',{cache:'no-store'});if(!placementResponse.ok)throw Error('Placement configuration unavailable');placement=await placementResponse.json();
 for(const item of manifest.assets){const object=root.getObjectByName(item.node);if(!object)throw Error(`Missing asset node ${item.node}`);
  if(placement.offsets[item.id]){const position=object.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(...placement.offsets[item.id]));object.position.copy(object.parent.worldToLocal(position));object.updateWorldMatrix(true,true);}
  const a={...item,object,restPosition:object.position.clone(),restQuaternion:object.quaternion.clone(),joints:[]};object.userData.benchAsset=item.id;
  for(const joint of item.joints||[]){const o=root.getObjectByName(joint.node);if(!o)throw Error(`Missing joint node ${joint.node}`);a.joints.push({...joint,object:o,restPosition:o.position.clone(),restQuaternion:o.quaternion.clone(),value:joint.rest||0});}assets.set(item.id,a);
 }
 placementGuard=new PlacementGuard(assets,root,manifest.supportBounds);
 const placementIssues=placementGuard.audit();if(placementIssues.length)throw Error(`Unsafe initial layout: ${JSON.stringify(placementIssues)}`);
 $('object').replaceChildren(...[...assets.values()].map(a=>new Option(label(a.label),a.id)));$('object').disabled=false;$('reset-all').disabled=false;
 setCamera('source');select(assets.keys().next().value);selectionBox.visible=false;$('loading').hidden=true;window.__CAPTURE_READY__=true;
 window.benchAPI={scene,camera,renderer,controls,assets,manifest,placement,placementGuard,moveAsset,rotate,resetAsset,select,setJoint,resetAll,setCamera,render,
  pause:()=>{paused=true;},resume:()=>{paused=false;},clearSelection:()=>{selectionBox.visible=false;},
  getState:()=>({language:lang,camera:camera.position.toArray(),sourceMode,flight,assets:[...assets.values()].map(a=>({id:a.id,position:a.object.position.toArray(),quaternion:a.object.quaternion.toArray(),joints:a.joints.map(j=>({node:j.node,value:j.value}))}))})};
 status('helpOrbit');render();
}
load().catch(error=>{$('load-label').textContent=t('error');$('retry').hidden=false;window.__LOAD_ERROR__=String(error);console.error(error);});
