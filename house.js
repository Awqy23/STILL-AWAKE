"use strict";
const $=id=>document.getElementById(id),T=THREE,pi=Math.PI,cos=Math.cos,sin=Math.sin,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
let seed=7365;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const scene=new T.Scene(),camera=new T.PerspectiveCamera(67,1,.028,30);
scene.background=new T.Color(0x080e14);scene.fog=new T.FogExp2(0x101014,.069);
const renderer=new T.WebGLRenderer({canvas:$('scene'),antialias:false,powerPreference:'low-power'});
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap;renderer.shadowMap.autoUpdate=false;
function resize(){
 let a=innerWidth/innerHeight,w=Math.round(Math.min(800,Math.max(426,410*a)));
 renderer.setSize(w,Math.round(w/a),false);camera.aspect=a;camera.fov=clamp(74-9*a,56,70);camera.updateProjectionMatrix()
}
resize();addEventListener('resize',resize);
function group(x=0,y=0,z=0,p=scene,a=0){let m=new T.Group();p.add(m);m.position.set(x,y,z);m.rotation.y=a;return m}
const cache=new Map(),unit=new T.BoxGeometry(),walls=[],solid=[],doors=[];
function mat(c){if(c.isMaterial)return c;if(!cache.has(c))cache.set(c,new T.MeshLambertMaterial({color:c}));return cache.get(c)}
function glow(c){return new T.MeshBasicMaterial({color:c})}
function mesh(g,c,x,y,z,w,h,d,p){let m=new T.Mesh(g,mat(c));p.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=!m.material.isMeshBasicMaterial;m.receiveShadow=true;return m}
function box(x,y,z,w,h,d,c,p=scene){return mesh(unit,c,x,y,z,w,h,d,p)}
function cyl(x,y,z,r,h,c,p=scene,n=10,r2=r){return mesh(new T.CylinderGeometry(r2,r,1,n),c,x,y,z,1,h,1,p)}
function shape(x,y,z,w,h,d,c,p=scene){return mesh(new T.SphereGeometry(1,8,6),c,x,y,z,w,h,d,p)}
function block(x,z,w,d,a=solid){a.push([x-w/2,z-d/2,x+w/2,z+d/2])}
function paint(w,h,draw,rx=1,ry=1,noise=0){
 let cv=document.createElement('canvas');cv.width=w;cv.height=h;let g=cv.getContext('2d');draw(g);
 if(noise){let data=g.getImageData(0,0,w,h),v=data.data;for(let i=0;i<v.length;i+=4){let b=(rnd()-.5)*noise;for(let j=0;j<3;j++)v[i+j]+=b}g.putImageData(data,0,0)}
 let m=new T.CanvasTexture(cv);m.colorSpace=T.SRGBColorSpace;m.wrapS=m.wrapT=T.RepeatWrapping;m.repeat.set(rx,ry);m.magFilter=T.NearestFilter;m.minFilter=T.LinearMipmapLinearFilter;return m
}
function finish(map,color=0xffffff){return new T.MeshLambertMaterial({map,color})}
const floorMap=paint(256,256,g=>{
 for(let i=0;i<12;i++){let x=i*22;g.fillStyle=['#7b5641','#895f4a','#75523c','#704832'][i%4];g.fillRect(x,0,22,256);
 for(let j=0;j<80;j++){g.fillStyle=rnd()>.45?'#210e0944':'#fffaca12';g.fillRect(x+rnd()*21,rnd()*256,1,rnd()*80)}
 let y=rnd()*226+10;g.fillStyle='#21160f';g.fillRect(x,0,1.3,256);g.fillRect(x,y,22,1);g.fillRect(x+4,y+3,1.8,1.8);g.fillRect(x+16,y-4,2,2)}
},4,4,36);
const oak=finish(paint(64,128,g=>{g.fillStyle='#855e42';g.fillRect(0,0,64,128);for(let n=0;n<270;n++){g.fillStyle=n%2?'#21070230':'#ffe6b316';g.fillRect(64*rnd(),128*rnd(),1,50*rnd())}},1,1,25));
const darkWood=finish(oak.map,0x936b55),pale=finish(oak.map,0xffe6be);
const paper=paint(64,92,g=>{
 g.fillStyle='#ad9b74';g.fillRect(0,0,64,92);
 for(let i=0;i<3;i++){let x=i*32,y=i%2?66:20;g.fillStyle='#796843';g.fillRect(x,y-8,1,33);
 for(let k of [-1,1])for(let j=0;j<2;j++){g.beginPath();g.ellipse(x+k*5,y+j*10,3,7,-k*.68,0,7);g.fill()}g.fillStyle='#864e37';g.beginPath();g.arc(x,y-8,4,0,7);g.fill()}
 g.fillStyle='#47371b38';g.fillRect(15,0,2,92);g.fillRect(47,0,2,92)
},1,1,31);
const cloth=finish(paint(64,64,g=>{g.fillStyle='#d5c6a9';g.fillRect(0,0,64,64);g.fillStyle='#6b1f1b91';for(let i=0;i<64;i+=16){g.fillRect(i,0,8,64);g.fillRect(0,i,64,8)}},3,2,23));
const black=0x1d1716,cream=0xe5d3ab,iron=0x3e3931,brass=0xc79043;
function repeat(map,x,y){let m=map.clone();m.repeat.set(x,y);m.needsUpdate=true;return finish(m)}
function light(x,y,z,color,intensity,reach,p=scene){let m=new T.PointLight(color,intensity,reach,1.62);m.position.set(x,y,z);p.add(m);return m}
scene.add(new T.HemisphereLight(0xb3cadc,0x866958,.37));
const lamp=light(.48,2,-.55,0xffb565,8,5.3),moon=light(2.5,1.65,-1.7,0x88c7ff,3.8,4.2);
const pool=new T.SpotLight(0xffcd86,15,5,1.13,.77,1.65);pool.position.set(.48,2.1,-.55);pool.target.position.set(.48,0,-.55);scene.add(pool,pool.target);pool.castShadow=true;pool.shadow.mapSize.set(512,512);pool.shadow.bias=-.0006;pool.shadow.normalBias=.018;renderer.shadowMap.needsUpdate=true;
const torch=new T.SpotLight(0xffe5b7,0,8,.56,.63,1.3);scene.add(torch,torch.target);
const amber=light(-5.95,1.6,2.83,0xffa45f,5.7,4.6),hall=light(-.4,2.19,3.1,0xe6824a,4.9,5),bedside=light(-2.2,1.24,6.6,0xff9f58,3.9,4),entry=light(2,2.1,7.3,0x8db7f7,3.4,4.6);
const tvLight=light(-6,1,-1.24,0x87c9ff,4.4,5.5);
box(-2.5,-.075,2.18,11,.15,12.7,finish(floorMap));
box(-2.5,3.13,2.18,11,.15,12.7,0x736855);
function wall(x,z,l,side=false){
 let p=group(x,0,z,scene,side?pi/2:0);
 block(x,z,side?.15:l,side?l:.15,walls);
 box(0,2,0,l,2.13,.14,repeat(paper,l*1.73,2.65),p);
 box(0,.485,0,l,.97,.16,repeat(oak.map,l*3,1),p);
 for(let y of [.08,.95,1.01,2.97])box(0,y,0,l,y==.08?.16:.075,.214,darkWood,p);
 for(let j=.08;j<l;j+=.42)box(j-l/2,.51,0,.026,.81,.19,darkWood,p)
}
function door(x,z,side,name,open=0,width=1.28){
 let root=group(x,0,z,scene,side?pi/2:0),r=width/2;
 for(let s of [-1,1])box(s*(r+.046),1.16,0,.12,2.32,.25,darkWood,root);
 box(0,2.31,0,width+.3,.14,.25,darkWood,root);box(0,2.73,0,width+.06,.69,.14,repeat(paper,2,1),root);
 let pivot=group(-r,0,0,root);box(r,1.12,0,width,.01+2.21,.067,oak,pivot);
 for(let s of [-1,1]){
 for(let u of [.26,.74])for(let y of [.55,1.63]){box(u*width,y,s*.04,width*.39,.89,.036,darkWood,pivot);box(u*width,y,s*.06,width*.334,.81,.02,oak,pivot)}
 box(width-.14,1.08,s*.07,.12,.26,.04,iron,pivot);shape(width-.14,1.11,s*.15,.065,.065,.085,brass,pivot)}
 let d={x,z,w:width,side,name,pivot,open,progress:open,initial:open};doors.push(d);pivot.rotation.y=1.5*open;return d
}
wall(-8,1.1,6.2,true);wall(-5.5,-2,5);wall(-5.5,4.2,5);
wall(-3,-.83,6.34,true);wall(-3,6.06,4.88,true);wall(3,2.25,12.5,true);
wall(0,8.5,6);wall(1,6.35,4.3,true);
wall(-2.665,2,.67);wall(.995,2,4.01);wall(-2.32,4.2,1.36);wall(.32,4.2,1.36);
wall(-1.48,-4,3.04);wall(2.16,-4,1.68);
const kitchenDoor=door(-1.67,2,false,'Küche',.98,1.32),livingDoor=door(-3,2.98,true,'Wohnzimmer',1),bedDoor=door(-1,4.2,false,'Schlafzimmer'),pantry=door(.68,-4,false,'Abstellkammer',-.82);
const front=door(2,8.37,false,'Haustür',0,1.49);
box(.68,1.4,-5.04,1.74,2.9,.05,glow(0x030304));box(.68,0,-4.5,1.7,.1,1.1,black);for(let x of [-.03,1.39])box(x,1.3,-4.54,.12,2.6,1.1,black);
block(.67,-4.1,1.46,.25);block(2,8.22,1.8,.22);
function shadow(x,z,w,d,p=scene,y=.009){
 let m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shade,transparent:true,opacity:.83,depthWrite:false}));m.rotation.x=-pi/2;m.position.set(x,y,z);p.add(m)}
const shade=paint(64,64,g=>{let m=g.createRadialGradient(32,32,1,32,32,32);m.addColorStop(0,'#000e');m.addColorStop(.58,'#0009');m.addColorStop(1,'#0000');g.fillStyle=m;g.fillRect(0,0,64,64)});
function carpet(x,z,w,d){
 box(x,.008,z,w,.012,d,finish(paint(128,192,g=>{
 g.fillStyle='#632e27';g.fillRect(0,0,128,192);for(let i of [3,6,14,16,19]){g.strokeStyle=i%2?'#b18c5a':'#321e1c';g.strokeRect(i,i,128-i*2,192-i*2)}
 for(let i=0;i<7;i++)for(let j=0;j<11;j++){g.save();g.translate(28+i*12,32+j*13);g.rotate(.7854);g.fillStyle=(i+j)%2?'#46231c':'#ac7346';g.fillRect(-3,-3,6,6);g.restore()}},1,1,47)))}
carpet(-5.63,1.24,3.42,3.29);carpet(1.97,5.26,1.42,4.93);carpet(-1.07,5.9,1.7,2.5);
function pend(x,z,y,r){
 cyl(x,(3+y)/2,z,.015,3-y,black);cyl(x,y+.13,z,.081,.19,brass);
 cyl(x,y,z,r,.22,0x335342,scene,12,r*.27);
 cyl(x,y-.11,z,r+.005,.022,brass);cyl(x,y-.13,z,r*.95,.018,glow(0xffdb94));shape(x,y-.17,z,.088,.09,.088,glow(0xffedb5))
}
pend(.48,-.55,2.29,.43);pend(-.4,3.1,2.45,.28);pend(2,7.3,2.5,.24);
function table(x,z,w,d,h,p=scene){
 box(x,h,z,w,.082,d,oak,p);box(x,h-.087,z,w-.1,.11,d-.1,darkWood,p);
 for(let a of [-1,1])for(let b of [-1,1])box(x+a*(w*.5-.105),h*.5,z+b*(d*.5-.105),.089,h,.089,oak,p);
 if(p==scene){block(x,z,w,d);shadow(x,z,w*1.6,d*1.6)}
}
function chair(x,z,ang){
 let p=group(x,0,z,scene,ang);table(0,0,.53,.52,.45,p);for(let a of [-1,1])box(.222*a,.78,.228,.054,.78,.052,darkWood,p);
 for(let u=-2;u<=2;u++)box(u*.074,.83,.225,.033,.55,.037,oak,p);box(0,1.13,.227,.52,.12,.06,oak,p);shadow(x,z,.95,.9);block(x,z,.48,.46)
}
table(.48,-.55,1.82,1.18,.79);box(.45,.84,-.55,1.25,.022,1.21,cloth);for(let z of [.055,-1.154])box(.45,.698,z,1.25,.286,.018,cloth);
chair(-.66,-.55,-pi/2+.1);chair(1.57,-.66,pi/2+.23);chair(.36,.43,-.29);chair(.37,-1.51,pi);
chair(1.83,-3.04,-.09);
function mug(x,y,z,p=scene){cyl(x,y+.08,z,.06,.16,cream,p,10,.079);cyl(x,y+.162,z,.066,.005,0x36211c,p);mesh(new T.TorusGeometry(.051,.012,4,9),cream,x+.083,y+.09,z,1,1,1,p)}
mug(-.22,.84,-.67);cyl(1.15,.85,-.64,.177,.02,cream);cyl(1.15,.865,-.64,.133,.01,0xbbab8b);
function cabinet(x,z,w,h,ang=0,base=0,d=.64,c=0x929075){
 let p=group(x,base,z,scene,ang);if(!base){block(x,z,ang?d:w,ang?w:d);shadow(x,z,w*1.4,d*1.6)}
 box(0,h/2,0,w,h,d,c,p);
 for(let s of [-1,1]){box(s*w/4,h*.5,d/2,w*.47,h-.09,.04,0x4c4839,p);box(s*w/4,h*.5,d/2+.025,w*.44,h-.128,.039,c,p);box(s*w/4,h*.5,d/2+.055,w*.36,h-.23,.035,c,p);shape(s*.07,h*.74,d/2+.114,.032,.032,.031,brass,p)}
 box(0,h,0,w+.052,.055,d+.09,base?darkWood:0xb8ab95,p);return p
}
for(let i=0;i<3;i++){
 let x=-2.44+i*.88;cabinet(x,-3.55,.88,.86);cabinet(x,-3.68,.862,.81,0,1.59,.41);
 for(let j=0;j<4;j++)for(let k=0;k<3;k++)box(x+(j-1.5)*.216,1.015+k*.22,-3.904,.208,.21,.03,(k+j)%4==0?0x86836c:0xb1a488)
}
for(let i=0;i<6;i++)cyl(-2.67+i*.13,1.03,-3.43,.055,.27,[0x6a4621,0x4f5c34,0x907c59][i%3]);
box(-1.53,.91,-3.55,.73,.02,.56,iron);for(let x of [-1.72,-1.37])for(let z of [-3.69,-3.4])cyl(x,.932,z,.127,.02,black);
box(-1.56,.46,-3.112,.8,.68,.06,0x423e38);box(-1.56,.44,-3.075,.62,.44,.03,black);box(-1.56,.74,-3.039,.61,.038,.06,cream);
for(let z of [-2.26,-1.28,-.3])cabinet(2.58,z,.98,.88,-pi/2);
box(2.52,.92,-1.36,.51,.034,.76,iron);cyl(2.74,1.09,-1.4,.03,.38,0x868077);box(2.62,1.28,-1.4,.29,.05,.05,0x9c9887);
box(2.85,1.37,-3.09,.033,.19,.15,cream);
box(1.6,1.22,-3.884,.16,.235,.05,cream);for(let x of [1.57,1.63])box(x,1.22,-3.854,.018,.05,.02,black);
box(-2.49,1,-1.92,.76,2,.86,0xaaa590);block(-2.49,-1.92,.82,.9);
for(let y of [.68,1.67]){box(-2.08,y,-1.92,.094,y<1?1.26:.62,.844,0xbfb8a1);box(-1.993,y+.1,-1.57,.055,.29,.042,iron)}
for(let j=0;j<4;j++){let z=-2.1+rnd()*.4;box(-2.023,1.1+j*.2,z,.013,.16,.135,cream).rotation.x=.1+j*.2;box(-1.998,1.14+j*.2,z,.026,.04,.04,0x7d3123)}
function windowFrame(x,z,a){
 let p=group(x,0,z,scene,a);let night=paint(160,134,g=>{
 let grad=g.createLinearGradient(0,0,0,134);grad.addColorStop(0,'#1c344b');grad.addColorStop(1,'#7896a3');g.fillStyle=grad;g.fillRect(0,0,160,134);
 for(let i=0;i<17;i++){let x=rnd()*170,y=rnd()*90;g.fillStyle=i<8?'#263645':'#121f2b';g.fillRect(x-2,y+22,4,125);for(let j=0;j<7;j++){g.beginPath();g.moveTo(x,y+j*10);g.lineTo(x-8-j*2,y+27+j*10);g.lineTo(x+10+2*j,y+27+j*10);g.fill()}}
 g.fillStyle='#bad8d743';for(let i=0;i<220;i++)g.fillRect(rnd()*160,rnd()*134,1,rnd()*9)
 },1,1,16);box(0,1.81,0,1.78,1.43,.04,new T.MeshBasicMaterial({map:night}),p);
 for(let v of [-1,0,1]){box(v*.885,1.81,.06,v?.086:.043,1.5,.095,darkWood,p);box(0,1.81+v*.72,.066,1.84,v?.09:.042,.1,darkWood,p)}
 box(0,1.075,.08,2,.08,.23,pale,p);box(0,2.65,.16,2.46,.04,.04,brass,p);
 for(let s of [-1,1])for(let i=0;i<6;i++)box(s*(.75+i*.068),1.86,.19+.041*(i%2),.097,1.58+rnd()*.065,.05,i%2?0xa38c69:0x736047,p);
}
windowFrame(2.89,-1.47,-pi/2);windowFrame(-7.88,.37,pi/2);windowFrame(-1.26,8.38,pi);
function portrait(x,z,a,w=.7,y=1.76){
 const p=group(x,y,z,scene,a);box(0,0,0,w,.86,.06,darkWood,p);box(0,0,.028,w-.06,.8,.02,brass,p);
 const pic=paint(48,64,g=>{g.fillStyle='#847457';g.fillRect(0,0,48,64);
 for(let i=0;i<3;i++){let x=10+i*14,y=i==1?33:21;g.fillStyle='#261e17';g.beginPath();g.ellipse(x,y,7,10,0,0,7);g.ellipse(x,y+29,11,20,0,0,7);g.fill();g.fillStyle='#b49b77';g.fillRect(x-4,y-4,9,10);g.fillStyle='black';g.fillRect(x-3,y-1,2,2);g.fillRect(x+2,y,2,2)}},1,1,44);
 box(0,0,.054,w-.11,.756,.025,finish(pic),p)
}
portrait(-2.87,.29,pi/2);portrait(-.57,2.12,0,.53);portrait(.37,2.12,0,.48);portrait(.87,6.65,-pi/2);portrait(-7,4.07,pi);portrait(-2.87,5.57,pi/2);
function tableLamp(x,y,z){
 cyl(x,y+.028,z,.14,.056,brass);cyl(x,y+.26,z,.032,.47,iron);shape(x,y+.18,z,.12,.17,.12,0x714523);
 cyl(x,y+.48,z,.253,.34,glow(0xf6b266),scene,10,.143);cyl(x,y+.315,z,.258,.019,iron);cyl(x,y+.652,z,.145,.019,brass)
}
table(-6,-1.41,1.64,.8,.5);box(-6,.976,-1.39,1.28,.88,.69,darkWood);
box(-6.07,.987,-1.025,.965,.71,.071,black);
const noiseMat=new T.MeshBasicMaterial({map:paint(128,96,g=>{g.fillStyle='#607a89';g.fillRect(0,0,128,96)},1,1,133)});
box(-6.07,.987,-.977,.876,.615,.064,noiseMat);
for(let y of [.93,1.2])shape(-5.482,y,-1.023,.069,.069,.04,iron);
for(let s of [-1,1])box(-6+s*.18,1.63,-1.48,.016,.65,.016,iron).rotation.z=-s*.58;
const moss=0x5b5942;
box(-5.71,.32,1.56,2.17,.54,1,moss);box(-5.71,.66,1.98,2.19,.88,.245,moss);block(-5.71,1.6,2.3,1.18);shadow(-5.71,1.58,3.8,2);
for(let i of [-1,1]){box(-5.71+i*1.065,.51,1.56,.235,.73,1.17,moss);box(-5.71+i*.48,.6,1.43,.928,.168,.779,0x79745c)}
table(-6.1,2.98,.83,.62,.741);tableLamp(-6.1,.79,2.98);
table(-4.035,.166,.9,.72,.68);box(-4.035,.806,.166,.38,.16,.28,0x8c1f12);
for(let j of [-1,1])box(-4.035+j*.164,.942,.166,.123,.14,.186,black);
box(-4.035,1,.166,.426,.081,.13,black);
for(let j=0;j<8;j++)box(-4.14+j%4*.073,.891,.204+Math.floor(j/4)*.044,.045,.02,.034,cream);
cabinet(-7.534,2.84,1.32,.94,pi/2,0,.5,darkWood);
for(let j=0;j<5;j++)box(-7.48,1+.065*j,2.5,.25,.06,.36,[0x765034,0x453533,0x222020][j%3]);
table(-5.68,.209,1.52,.645,.42);mug(-6,.47,.27);
const tin=group(-5.46,.49,.21);cyl(0,.044,0,.217,.13,0xaaa799,tin,12);cyl(0,.113,0,.193,.018,0x463b32,tin);
box(-.91,.28,7.23,2.03,.44,2.1,darkWood);box(-.91,.55,7.23,2,.19,2.12,cream);block(-.91,7.24,2.04,2.14);
box(-.91,.685,6.964,2.05,.17,1.56,0x756257);for(let s of [-1,1])box(-.91+s*.5,.702,7.979,.84,.2,.4,cream).rotation.y=s*.15;
cabinet(-2.39,6.93,.746,.628,0,0,.5);tableLamp(-2.39,.68,6.93);
cabinet(.483,5.53,1.46,.82,-pi/2,0,.55,darkWood);
const wire=group(.43,.88,5.55);
for(let j=0;j<4;j++)mesh(new T.TorusGeometry(.098,.011,4,12),cream,0,j*.013,0,1,1,1,wire).rotation.x=pi/2;
box(-.1,.04,.089,.092,.073,.12,cream,wire);
const key=group(-2.34,.69,6.81);mesh(new T.TorusGeometry(.055,.014,5,10),glow(0xffcc66),0,0,0,1,1,1,key).rotation.x=pi/2;
box(.11,0,0,.16,.021,.022,brass,key);box(.163,0,.025,.04,.022,.053,brass,key);
const tape=group(-7.425,1.004,3.18);box(0,0,0,.21,.062,.36,black,tape);box(0,.033,0,.12,.008,.23,cream,tape);
const cake=group(.48,.868,-.55);cyl(0,.016,0,.347,.035,cream,cake,20);cyl(0,.123,0,.295,.185,0x7d3523,cake,16);cyl(0,.119,0,.301,.025,0xecc993,cake,16);cyl(0,.217,0,.306,.046,0xffe6c6,cake,16);
const flames=[];for(let i=0;i<20;i++){let a=pi*i/10,x=cos(a),z=sin(a);shape(x*.269,.251,z*.269,.038,.033,.039,i%2?0xffe7c4:0x9d1520,cake);
 if(i%2==0){cyl(x*.197,.323,z*.197,.013,.182,i%4?0xf05742:0x7094a1,cake,6);flames.push(shape(x*.197,.453,z*.197,.019,.045,.019,glow(0xffdf75),cake))}
}
const candleLight=light(.48,1.48,-.55,0xff7226,0,2.4);
function woman(){
 const p=group(),dress=0xd4cabc,hair=0x100d0d,skin=0x988875;
 const body=group(0,0,0,p);cyl(0,.84,0,.365,1.21,dress,body,8,.192);cyl(0,1.36,0,.182,.34,dress,body,7,.263);
 for(let j=0;j<2;j++){let s=j?1:-1;box(.13*s,.18,0,.115,.35,.129,skin,body);box(.13*s,.046,.048,.128,.09,.241,skin,body);
 let arm=group(.218*s,1.463,0,body);arm.rotation.z=s*.147;arm.rotation.x=j?-.245:-.06;
 cyl(0,-.335,0,.067,.71,dress,arm,6,.102);box(0,-.742,0,.092,.189,.11,skin,arm);
 if(j){box(0,-.807,.064,.053,.074,.231,black,arm);box(0,-.887,.296,.026,.148,.312,0xa3a5a3,arm).rotation.x=.22}
 }
 const head=group(0,1.718,.061,body);shape(0,0,.02,.175,.239,.181,skin,head);shape(0,.055,-.033,.21,.253,.199,hair,head);
 for(let s of [-1,1]){shape(s*.069,.013,.182,.052,.04,.025,black,head);shape(s*.066,.017,.206,.009,.009,.005,glow(0xebe0cb),head)}
 shape(0,-.095,.185,.054,.056,.021,0x230b0a,head);
 for(let j=0;j<35;j++){let a=j*.18,r=.19,h=.36+rnd()*.69,x=sin(a)*r,z=cos(a)*r;
 if(z>.11&&Math.abs(x)<.1)h=.09+rnd()*.15;
 box(x,.15-h/2,z,.06,h,.053,hair,head).rotation.z=(rnd()-.5)*.177}
 for(let j=0;j<47;j++){let y=.63+rnd()*.85,x=(rnd()-.44)*.255;box(x,y,.345-(y-.24)*.132,.016+rnd()*.044,.021+rnd()*.104,.027,0x591e17,body).rotation.z=rnd()*.6}
 p.userData={head,body};return p
}
const doctor=woman(),impostor=woman();impostor.position.set(-5.67,-.29,1.46);impostor.rotation.y=pi;
const grandma=group(-5.75,.65,1.53,scene,pi);shape(0,.215,0,.32,.428,.21,0x694343,grandma);shape(0,.702,.012,.178,.211,.17,0xc59b78,grandma);shape(0,.783,-.048,.202,.176,.175,0x998e7c,grandma);shape(0,.842,-.18,.108,.107,.099,0xaaa595,grandma);
for(let s of [-1,1]){box(s*.11,-.041,.266,.165,.172,.51,0x403531,grandma);box(s*.11,-.322,.48,.165,.495,.16,0x403531,grandma);box(s*.24,.191,.191,.14,.17,.42,0x694343,grandma);box(s*.074,.717,.172,.043,.018,.02,black,grandma)}
doctor.visible=impostor.visible=cake.visible=key.visible=false;
// Merge identical fixed meshes for modest graphics hardware.
scene.updateMatrixWorld(true);
const batches=new Map();
for(const m of scene.children.slice())if(m.isMesh&&m.geometry===unit&&m.material!==noiseMat){
 if(!batches.has(m.material))batches.set(m.material,[]);batches.get(m.material).push(m)
}
for(const [material,list] of batches)if(list.length>3){
 const pack=new T.InstancedMesh(unit,material,list.length);
 list.forEach((v,i)=>{pack.setMatrixAt(i,v.matrix);scene.remove(v)});
 pack.receiveShadow=true;pack.castShadow=!material.isMeshBasicMaterial;scene.add(pack)
}
