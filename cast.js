"use strict";
// Cross-sections are specified as height, half-width, depth, and forward offset.
function loft(p,rows,c,n=10){
 const pos=[],uv=[],ix=[];
 for(let j=0;j<rows.length;j++){
  const [y,w,d,z=0]=rows[j];
  for(let i=0;i<=n;i++){
   let a=(i/n-.5)*2*pi;
   pos.push(w*sin(a),y,z+d*cos(a));uv.push(i/n,(y-rows[0][0])/(rows.at(-1)[0]-rows[0][0]));
   if(i<n&&j>0){const v=j*(n+1)+i;ix.push(v-n-1,v-n,v,v-n,v+1,v)}
  }
 }
 for(let i=1;i<n-1;i++){let b=(rows.length-1)*(n+1);ix.push(0,i+1,i,b,b+i,b+i+1)}
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(ix);
 g=g.toNonIndexed();g.computeVertexNormals();return mesh(g,c,0,0,0,1,1,1,p)
}
function rod(p,from,to,r1,r2,c,n=6){
 const a=new T.Vector3(...from),b=new T.Vector3(...to),m=a.clone().lerp(b,.5);
 let ob=cyl(m.x,m.y,m.z,r1,a.distanceTo(b),c,p,n,r2);
 ob.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize());return ob
}
function triangle(p,a,b,c,color){
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([...a,...b,...c],3));g.computeVertexNormals();
 let m=mat(color).clone();m.side=T.DoubleSide;return mesh(g,m,0,0,0,1,1,1,p)
}
function weave(bg,line){
 return finish(paint(64,64,g=>{g.fillStyle=bg;g.fillRect(0,0,64,64);g.fillStyle=line;
 for(let y=0;y<64;y+=4)for(let x=0;x<64;x+=4)g.fillRect(x+y%8/2,y,1,2);
 for(let i=0;i<64;i+=8){g.fillStyle='#160f1620';g.fillRect(i,0,2,64)}},4,2,24))
}
const wine=weave('#834439','#bb7860'),skirt=weave('#383d45','#58585c'),jacket=weave('#386068','#799094');
const stained=finish(paint(192,192,g=>{
 g.fillStyle='#c2baa4';g.fillRect(0,0,192,192);
 for(let i=0;i<180;i++){g.fillStyle='rgba(36,28,21,'+rnd()*.14+')';g.fillRect(192*rnd(),192*rnd(),rnd()*4,96*rnd())}
 for(let [x,y,r] of [[85,44,10],[104,99,15],[90,147,8],[42,164,9],[149,75,11],[114,30,4]]){
  for(let k=0;k<110;k++){
   let a=pi*2*rnd(),l=r*rnd()**1.5*1.35;
   g.fillStyle=['#641c15b0','#4c100ede','#571a0fe7','#54150a51'][k%4];
   g.fillRect(x+l*cos(a),y+1.25*l*sin(a),1+rnd()*3,1+Math.pow(rnd(),6)*r*1.9)
  }
 }
 g.fillStyle='#32201577';g.fillRect(95,0,1,192);g.fillRect(0,188,192,2)
},1,1,32));
function headModel(kind,p,y){
 const sick=kind==='doctor',old=kind==='gran'||kind==='opa',h=group(0,y,.034,p),skin=sick?0xa9a191:old?0xce9b78:0xc79576;
 const face=finish(paint(256,128,g=>{
  g.fillStyle=sick?'#aaa290':old?'#d09f7c':'#d5a182';g.fillRect(0,0,256,128);
  function patch(x,y,w,b,col){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,b,0,0,7);g.fill()}
  for(let s of [-1,1]){
   let x=128+s*16;patch(x,66,12,10,sick?'#433835':'#ae765d');patch(x,62,11,7,sick?'#282020':'#99614d');
   patch(x+s*4,78,10,6,sick?'#62554788':'#bf735caa');
   if(old){for(let i=0;i<3;i++){g.fillStyle='#60332088';g.fillRect(x-7,71+3*i,14-2*i,1);g.fillRect(106,32+i*5,44,1)}}
   if(sick)for(let i=0;i<11;i++){g.fillStyle='#25120f55';g.fillRect(x-7+rnd()*14,67,1,6+rnd()*32)}
  }
  patch(128,85,6,2,'#633b3099');patch(128,96,10,sick?10:2,sick?'#451b18':'#8a4c40')
 },1,1,sick?24:11));
 loft(h,[[-.161,.043,.058,.035],[-.126,.083,.086,.029],[-.059,.121,.113,.013],[.003,.128,.114,.006],[.073,.129,.124],[.13,.098,.103],[.154,.043,.062]],face,16);
 const hair=sick?0x120e10:old?0x99928a:0x43261c;
 for(let s of [-1,1]){
  shape(.122*s,-.029,.001,.019,.044,.02,skin,h);
  const eye=group(s*.047,-.009,.114,h,-s*-.29);
  shape(0,0,0,.032,sick?.018:.009,.009,sick?0x1a1111:0xd9c7ad,eye);
  shape(0,0,.008,.009,.009,.005,sick?glow(0xdacba7):0x251d16,eye);
  if(sick)shape(.002,0,.014,.004,.006,.003,0x100b09,eye);
  rod(eye,[-s*.03,.016,.005],[s*.017,sick?.033:.022,0],.006,.005,sick?black:old?0x64554e:hair);
  if(kind==="gran"){mesh(new T.TorusGeometry(.04,.0034,4,12),brass,0,-.013,.028,1,.77,1,eye);rod(h,[s*.091,-.021,.123],[s*.134,-.008,-.021],.003,.003,brass);shape(s*.126,-.076,.007,.009,.012,.009,cream,h)}
 }
 if(kind==="gran")rod(h,[-.011,-.014,.151],[.011,-.014,.151],.003,.003,brass);
 rod(h,[0,.008,.111],[0,-.055,.141],.008,.016,skin);
 shape(0,-.057,.135,.021,.01,.014,skin,h);
 if(sick){
  shape(0,-.105,.113,.037,.046,.017,0x270f10,h);shape(0,-.103,.122,.028,.039,.012,black,h);
  for(let i=-2;i<=2;i++)box(i*.009,-.079+Math.abs(i)*.002,.133,.008,.008,.004,0xb7aa8c,h)
 }else{
  for(let s of [-1,1])rod(h,[0,-.094,.126],[s*.033,-.09,.119],.004,.002,0x763a34)
 }
 loft(h,[[.064,.14,.136,-.004],[.116,.13,.127,-.017],[.159,.087,.092,-.021],[.171,.036,.059,-.029]],hair,12);
 const colors=sick?[0x131014,0x09090d,0x201c1c,0x171413]:old?[0x847e76,0xb3ada3,0x9c9489,0x877b74]:[hair,0x3e231d,0x533023,0x301c1a];
 for(let i=0;i<32;i++){
  const a=i/32*2*pi,s=sin(a),z=cos(a),k=colors[i%4],bang=z>.66;
  let length=bang?.034+.028*rnd():old?.11+(.06-z*.06):.40+.13*rnd();
  if(sick)length=bang?((i===2||i===31||i===28)?.48:.07+rnd()*.066):.54+rnd()*.46;
  const x=s*.141,depth=z*.142-.005,tipX=x*(old?.87:1.28)+.018*sin(i*2);
  let edge=bang&&sick?.18:depth+(sick&&z>-.35?.146:0);
  rod(h,[x*.48,.141,depth*.5],[x,.055,depth],.029,.022,k,5);
  rod(h,[x,.055,depth],[tipX,.092-length,edge],.022,bang?.002:sick?.005:.024,k,5)
 }
 if(kind==='opa'){for(let s of [-1,1])rod(h,[0,-.076,.13],[s*.055,-.095,.108],.013,.018,0x766c61);h.scale.x=1.09}
 if(kind==='gran'){shape(0,.086,-.145,.091,.092,.084,hair,h);for(let i=0;i<7;i++)rod(h,[0,.166,-.146],[.082*sin(i),.073,-.147+.078*cos(i)],.012,.013,colors[i%4])}
 return h
}
function hand(p,x,y,z,s,c){
 shape(x,y,z,.039,.066,.029,c,p);
 for(let i=0;i<4;i++){let h=.083-.014*Math.abs(i-1);rod(p,[x+(i-1.5)*.017,y-.036,z],[x+(i-1.5)*.02,y-h-.033,z+.014],.009,.006,c)}
 rod(p,[x-s*.025,y+.022,z],[x-s*.059,y-.026,z+.01],.015,.009,c)
}
function woman(p=scene){
 const root=group(0,0,0,p),body=group(0,0,0,root),skin=0x9a8b7b;
 loft(body,[[.29,.274,.197],[.58,.244,.173],[.91,.191,.164],[1.13,.143,.117],[1.34,.192,.155],[1.46,.214,.132],[1.526,.112,.089]],stained,12);
 cyl(0,1.533,.017,.065,.187,skin,body,8,.055);
 const head=headModel('doctor',body,1.732);head.scale.set(1.05,1.19,1);
 let arms=[],legs=[];
 for(let s of [-1,1]){
  triangle(body,[s*.057,1.52,.092],[s*.148,1.399,.13],[0,1.19,.176],0xe8dfce);
  triangle(body,[s*.06,1.51,.1],[s*.12,1.493,.126],[s*.089,1.395,.176],cream);
  box(s*.117,1.008,.144,.101,.105,.017,0xb6ac9c,body).rotation.y=s*.34;
  let leg=group(.098*s,.88,0,body);legs.push(leg);
  let knee=leg.userData.knee=group(0,-.42,.02,leg);
  rod(leg,[0,0,0],[0,-.42,.02],.085,.06,skin);
  rod(knee,[0,0,0],[0,-.403,-.014],.066,.034,skin);shape(0,-.415,.035,.054,.041,.108,skin,knee);
  let arm=group(.204*s,1.447,0,body);arms.push(arm);
  rod(arm,[0,0,0],[.046*s,-.34,.02],.085,.06,0xb5ab96);
  rod(arm,[s*.046,-.325,.02],[.052*s,-.64,.084],.059,.051,0xada591);
  cyl(s*.052,-.631,.082,.056,.046,0x766151,arm,7);
  hand(arm,.05*s,-.714,.091,s,skin);
  if(s===1){
   rod(arm,[.05,-.708,.01],[.05,-.715,.212],.024,.024,black);
   for(let j of [-1,1]){
    let x=.05+.007*j;
    triangle(arm,[x,-.69,.195],[x,-.792,.197],[x,-.702,.484],0xbbbdbb);
    triangle(arm,[x,-.764,.197],[x,-.796,.197],[x,-.702,.484],0x582820)
   }
  }
 }
 for(let y=1.177;y>.53;y-=.142)shape(.009,y,.134+(1.2-y)*.078,.011,.012,.008,0x64584d,body);
 root.userData={head,body,arms,legs};return root
}
function seated(kind,p,x,y,z,a){
 let old=kind==='gran',r=group(x,y,z,p,a),c=old?wine:kind==="opa"?weave("#564d39","#6c624e"):jacket,skin=old?0xc99c7f:0xd8a682;
 let upper=group(0,0,0,r);
 loft(upper,[[0,.184,.146],[.15,.188,.15],[.321,.174,.165],[.441,.201,.133],[.483,.111,.095]],c);
 cyl(0,.51,0,.061,.16,skin,upper);
 const head=headModel(kind,upper,.656);
 for(let s of [-1,1]){
  triangle(upper,[.11*s,.458,.106],[.049*s,.48,.123],[0,.352,.183],old?cream:0x729299);
  rod(upper,[s*.188,.404,.002],[s*.228,.152,.073],.077,.059,c);
  let wrist=old?[s*.055,.152,.317]:[s*.136,.256,.395];
  rod(upper,[s*.228,.155,.073],wrist,.064,.043,c);
  shape(...wrist,.061,.032,.051,skin,upper);
  rod(r,[s*.105,0,.02],[s*.123,-.01,.429],.113,.081,skirt);
  rod(r,[s*.123,-.01,.429],[s*.142,-.526,.418],.078,.04,skirt);
  shape(s*.142,-.553,.458,.069,.056,.145,0x332220,r);
  if(old)rod(upper,[s*.115,.15,.235],[s*-.025,.198,.42],.005,.004,brass)
 }
 if(old){
  shape(0,.088,.334,.14,.056,.092,0x8e783e,upper);
  for(let i=0;i<4;i++)shape(0,.154-i*.034,.162,.012,.012,.007,brass,upper)
 }
 r.userData={head,upper};return r
}
const doctor=woman(),impostor=woman();impostor.position.set(-5.67,-.29,1.46);impostor.rotation.y=pi;
const grandma=seated('gran',scene,-5.75,.688,1.53,pi);
doctor.visible=impostor.visible=cake.visible=key.visible=false;
let gait=0;
function animateCast(t,dt){
 let h=grandma.userData.head;
 let desired=stage<=2&&dist(-5.75,1.53)<3.05?clamp(Math.atan2(-player.x-5.75,1.53-player.z),-1.11,1.11):-.04;
 h.rotation.y+=(desired-h.rotation.y)*Math.min(1,dt*3.1);
 grandma.userData.upper.rotation.y=h.rotation.y*.47;h.rotation.x=.066+.037*sin(t*1.9);
 grandma.userData.upper.rotation.x=.049+.017*sin(t*2.7);
 let d=doctor.userData,pace=stage===12||stage===13?(note%32<24?5:10):0;
 for(let i=0;i<2;i++){
  let a=(i?1:-1)*sin(gait);
  d.legs[i].userData.knee.rotation.x=.06+Math.max(0,(i?1:-1)*cos(gait))*(pace>5?.93:.49);
  d.legs[i].rotation.x=-.09+a*(pace>5?.62:.35);
  d.arms[i].rotation.x=-.19-.26*a-.12*sin(t*2+i);
  d.arms[i].rotation.z=(i?1:-1)*(.113+.074*sin(t*3+i))
 }
 d.head.rotation.x=.04+.067*sin(t*2.7);impostor.userData.arms[1].rotation.x=-.53
}
