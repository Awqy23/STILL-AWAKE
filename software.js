"use strict";
// Render the same meshes with a small perspective-correct CPU depth buffer in WebGL-free previews.
function software(canvas){
 const ctx=canvas.getContext('2d',{alpha:false}),maps=new WeakMap(),buffers=new WeakMap();
 const view=new T.Matrix4(),instance=new T.Matrix4(),matrix=new T.Matrix4(),rgb=new T.Color(),frustum=new T.Frustum();
 let w,h,pixels,depth,frame,focal,world;
 function setSize(x,y){
  w=canvas.width=Math.min(384,x);h=canvas.height=Math.round(w*y/x);
  frame=ctx.createImageData(w,h);pixels=new Uint32Array(frame.data.buffer);depth=new Float32Array(w*h)
 }
 function vertex(){return {x:0,y:0,z:0,u:0,v:0}}
 const clipped=[vertex(),vertex()],poly=[];
 function draw(mesh,model){
  const geom=mesh.geometry,mat=mesh.material;
  if(!geom.boundingSphere)geom.computeBoundingSphere();
  const a=model.elements,b=geom.boundingSphere,r=b.radius*model.getMaxScaleOnAxis(),o=b.center;
  const X=a[0]*o.x+a[4]*o.y+a[8]*o.z+a[12],Y=a[1]*o.x+a[5]*o.y+a[9]*o.z+a[13],Z=a[2]*o.x+a[6]*o.y+a[10]*o.z+a[14];
  for(const p of frustum.planes)if(p.normal.x*X+p.normal.y*Y+p.normal.z*Z+p.constant< -r)return;
  matrix.multiplyMatrices(view,model);
  const m=matrix.elements,pos=geom.attributes.position,uv=geom.attributes.uv,idx=geom.index?.array;
  if(-m[14]>r*500||-m[14]>24)return;
  let points=buffers.get(geom);
  if(!points){points=Array.from({length:pos.count},vertex);buffers.set(geom,points)}
  const tex=mat.map,img=tex?.image;let data=null;
  if(img?.getContext){
   if(!maps.has(img))maps.set(img,img.getContext('2d').getImageData(0,0,img.width,img.height).data);
   data=maps.get(img)
  }
  for(let i=0;i<pos.count;i++){
   const p=points[i],x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);
   p.x=m[0]*x+m[4]*y+m[8]*z+m[12];p.y=m[1]*x+m[5]*y+m[9]*z+m[13];p.z=-(m[2]*x+m[6]*y+m[10]*z+m[14]);
   if(data){p.u=uv.getX(i)*tex.repeat.x+tex.offset.x;p.v=1-uv.getY(i)*tex.repeat.y-tex.offset.y}
  }
  rgb.copy(mat.color).convertLinearToSRGB();
  const outsideView=world===yard;
  let light=mat.isMeshBasicMaterial?1:outsideView?(stage<=-17?.47:.79):(.59+Math.max(0,1-Math.hypot(X-.5,Z+.6)/4)*.36)*(Z<2&&X>-3?kitchenFlash():1);
  if(!outsideView&&powerOut&&!mat.isMeshBasicMaterial)light*=.17;
  if(!outsideView&&torch.intensity)light+=.31;
  light*=Math.max(.35,1-Math.max(0,-m[14])*.032);
  const R=rgb.r*light,G=rgb.g*light*(outsideView?1.02:.91),B=rgb.b*light*(outsideView?1.16:.8);
  const count=idx?idx.length:pos.count;
  for(let i=0;i<count;i+=3){
   const A=points[idx?idx[i]:i],C=points[idx?idx[i+1]:i+1],D=points[idx?idx[i+2]:i+2];
   if(A.z>.04&&C.z>.04&&D.z>.04){tri(A,C,D);continue}
   if(A.z<=.04&&C.z<=.04&&D.z<=.04)continue;
   let prev=D,j=0,n=0;
   for(const next of [A,C,D]){
    if((prev.z>.04)!==(next.z>.04)){
     const q=clipped[j++],t=(.04-prev.z)/(next.z-prev.z);
     for(const k of ['x','y','u','v'])q[k]=prev[k]+t*(next[k]-prev[k]);
     q.z=.04;poly[n++]=q
    }
    if(next.z>.04)poly[n++]=next;
    prev=next
   }
   for(let j=2;j<n;j++)tri(poly[0],poly[j-1],poly[j])
  }
  function tri(a,b,c){
   const ia=1/a.z,ib=1/b.z,ic=1/c.z;
   const ax=w/2+a.x*ia*focal,ay=h/2-a.y*ia*focal,bx=w/2+b.x*ib*focal,by=h/2-b.y*ib*focal,cx=w/2+c.x*ic*focal,cy=h/2-c.y*ic*focal;
   const det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
   if(Math.abs(det)<.04||(det>0&&mat.side===T.FrontSide))return;
   const x0=Math.max(0,Math.ceil(Math.min(ax,bx,cx))),x1=Math.min(w-1,Math.floor(Math.max(ax,bx,cx))),y0=Math.max(0,Math.ceil(Math.min(ay,by,cy))),y1=Math.min(h-1,Math.floor(Math.max(ay,by,cy)));
   const shade=mat.isMeshBasicMaterial?1:.73+.27*Math.abs(by-ay)/(Math.abs(by-ay)+Math.abs(bx-ax)+.001);
   for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
    const v=((x-ax)*(cy-ay)-(y-ay)*(cx-ax))/det,u=((y-ay)*(bx-ax)-(x-ax)*(by-ay))/det,t=1-v-u;
    if(v<0||u<0||t<0)continue;
    const z=t*ia+v*ib+u*ic,k=y*w+x;
    if(z<=depth[k])continue;
    let r=255,g=255,bv=255;
    if(data){
     const U=(t*ia*a.u+v*ib*b.u+u*ic*c.u)/z,V=(t*ia*a.v+v*ib*b.v+u*ic*c.v)/z;
     const j=(Math.floor((V-Math.floor(V))*img.height)*img.width+Math.floor((U-Math.floor(U))*img.width))*4;
     r=data[j];g=data[j+1];bv=data[j+2]
    }
    depth[k]=z;pixels[k]=0xff000000|(Math.min(255,bv*B*shade)<<16)|(Math.min(255,g*G*shade)<<8)|(Math.min(255,r*R*shade)|0)
   }
  }
 }
 function render(scene,camera){
  world=scene;scene.updateMatrixWorld();camera.updateMatrixWorld();view.copy(camera.matrixWorldInverse);
  focal=h*.5*camera.projectionMatrix.elements[5];
  frustum.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,view));
  depth.fill(0);pixels.fill(scene===yard&&stage>-17?0xff594536:0xff171110);
  scene.traverseVisible(obj=>{
   if(!obj.isMesh)return;
   if(obj.isInstancedMesh){for(let j=0;j<obj.count;j++){obj.getMatrixAt(j,instance);draw(obj,instance.premultiply(obj.matrixWorld))}}
   else draw(obj,obj.matrixWorld)
  });
  ctx.putImageData(frame,0,0)
 }
 return {shadowMap:{},setSize,render}
}
