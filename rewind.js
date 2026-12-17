"use strict";
// Three family portraits appear in the final frames of the recording.
const pictures=[
 {mesh:kitchenPhoto,room:'Küche',clue:'Dort, wo die Kerzen brennen.'},
 {mesh:bedPhoto,room:'Schlafzimmer',clue:'Dort, wo zwei Kissen liegen.'},
 {mesh:loungePhoto,room:'Wohnzimmer',clue:'Dort, wo Omas Strickzeug liegt.'}
];
let sequence=[],turned=-1,frames=[];
function clearPictures(){
 for(const p of pictures){p.mesh.rotation.z=0;p.flipped=false}
 for(const texture of frames)texture.dispose();
 frames=[];turned=-1
}
function rewind(){
 clearPictures();
 sequence=pictures.slice();
 for(let i=2;i>0;i--){let j=Math.floor(Math.random()*(i+1));[sequence[i],sequence[j]]=[sequence[j],sequence[i]]}
 livingDoor.open=1;kitchenDoor.open=.98;bedDoor.open=-1;
 noiseMat.color.set(0xffffff);noiseMat.map=secondMovie;
 tone('noise',780,3300,1.7,.16,0,-.8);
 $('task').innerHTML='<span id="clock">23:58</span>Der Fernseher läuft wieder. Sieh nach.';
 frames=sequence.map((p,i)=>paint(160,112,g=>{
  g.fillStyle='#212124';g.fillRect(0,0,160,112);
  g.fillStyle='#ddceae';g.font='10px monospace';g.fillText('PLAY ►   23:58:0'+i,7,14);
  g.strokeStyle='#e2d9be';g.strokeRect(56,22,47,51);
  for(let n=0;n<3;n++){let x=65+14*n,y=n===1?46:37;g.fillRect(x-4,y,9,10);g.fillRect(x-6,y+11,13,14)}
  g.font='bold 14px monospace';g.textAlign='center';g.fillText(p.room.toUpperCase(),80,93);g.fillRect(0,101,160,1)
 },1,1,71))
}
function frameClue(){
 if(turned<0)turned=0;
 noiseMat.map=frames[turned];
 $('task').innerHTML='<span id="clock">23:58</span>Dreh die drei Familienbilder um. '+turned+' / 3';
 say('Auf dem Band ist meine Stimme. »Dreh uns weg. Sie sieht durch unsere Augen.«\n'+sequence.map(p=>p.clue).join('  '),10);
 tone('noise',2180,110,.48,.19)
}
function inspectPhotos(add){
 if(turned===3)return;
 add(-6,1,-1,1.7,turned<0?'Band anhalten':'Hinweise wiederholen',frameClue);
 if(turned<0)return;
 for(const p of pictures){
  const pos=p.mesh.position;
  if(!p.flipped&&room(player.x,player.z)===p.room)add(pos.x,pos.y,pos.z,1.96,'Familienbild umdrehen',()=>{
   if(sequence[turned]!==p){
    whisper();shake=.12;turned=0;
    for(const q of pictures)q.flipped=false;
    say('Das Band springt zurück. Wieder das erste Bild. '+sequence[0].clue,5)
   }else{
    p.flipped=true;turned++;creak(false);
    if(turned===3){
     noiseMat.map=tvSnow;nextRing=total+.9;
     $('task').innerHTML='<span id="clock">23:59</span>Geh im Wohnzimmer ans Telefon.';
     say('Auf der Rückseite steht etwas. »Sie hat die Stimme von jedem, der hier wohnt.«',5)
    }else{
     noiseMat.map=frames[turned];$('task').innerHTML='<span id="clock">23:58</span>Familienbilder   '+turned+' / 3';
     say(['','»Elias?« Die Stimme kam aus dem Rahmen.','Das Glas ist von innen beschlagen.'][turned]+'   '+sequence[turned].clue,6)
    }
   }
   if(!turned){noiseMat.map=frames[0];$('task').innerHTML='<span id="clock">23:58</span>Familienbilder   0 / 3'}
  },.52)
 }
}
function pictureTick(dt){
 for(const p of pictures)p.mesh.rotation.z+=clamp((p.flipped?pi:0)-p.mesh.rotation.z,-dt*5,dt*5);
 if(stage!==8||turned===3)return;
 if(turned>=0)noiseMat.map=frames[Math.floor(elapsed/2)%3];
 if(elapsed>17&&turned>=0)$('hint').textContent='Bild '+(turned+1)+'   ·   '+sequence[turned].room+'   ·   F für Taschenlampe'
}
