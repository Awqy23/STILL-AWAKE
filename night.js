"use strict";
// Small pieces of evidence make the night understandable without a mandatory scavenger hunt.
let dinnerStarted=false,powerOut=false,nextTension=0,heardVoice=false,readNote=false,metOma=false,chaseFlick=0;
const dinnerOpa=seated('opa',scene,1.57,.47,-.66,-pi/2);
const dinnerOma=seated('gran',scene,-.66,.47,-.55,pi/2);
dinnerOpa.visible=dinnerOma.visible=false;
const fuse=group(2.87,1.48,4.1,scene,-pi/2);
box(0,0,0,.37,.45,.075,0x645d4e,fuse);box(0,0,.045,.30,.34,.025,0x26231f,fuse);
const breaker=box(0,.035,.075,.09,.16,.04,0xc0ad8e,fuse);
const notePaper=group(-2.39,.715,6.83,scene);
box(0,0,0,.32,.009,.24,cream,notePaper);box(.028,.006,0,.18,.004,.014,0x796c56,notePaper);
notePaper.visible=false;
const evidenceTextures=new Map();
function evidenceCard(name,line){
 let page=$('evidence');$('evidenceTitle').textContent=name;$('evidenceBody').textContent=line;
 page.hidden=false
}
function hideEvidence(){$('evidence').hidden=true}
function resetNight(){
 dinnerStarted=powerOut=heardVoice=readNote=metOma=false;nextTension=chaseFlick=0;
 dinnerOpa.visible=dinnerOma.visible=notePaper.visible=false;yardDoctor.visible=false;hideEvidence();
 tape.position.set(-7.425,1.004,3.18);noiseMat.color.set(0xffffff);breaker.rotation.z=0;
 pantry.open=0;pantry.progress=0
}
function knock(){
 for(let i=0;i<2;i++){tone('noise',370,94,.14,.12,.19*i,-.6);tone('triangle',101,58,.15,.068,.19*i,-.6)}
}
function birthdaySting(delay=0){
 const melody=[392,392,440,392,523,494];
 melody.forEach((f,i)=>tone('sine',f,f*.998,.51,.035,delay+i*.40,-.1))
}
function eveningTick(dt){
 breaker.rotation.z=powerOut?.65:0;
 if(stage===-14&&dinnerStarted){
  let h=dinnerOma.userData.head;h.rotation.y=sin(total*.85)*.12;
  if(elapsed>1&&elapsed-dt<=1)say('Opa »Das Haus war früher die Praxis einer Ärztin. In der Kammer hängt noch ihre alte Kleiderstange. Letztes Jahr lag dort plötzlich ein weißer Kittel.«',7);
  if(elapsed>8&&elapsed-dt<=8)say('Oma »Ich hab den Kittel weggeworfen. Im Video war er wieder da. Ich will nicht, dass du diese Tür heute öffnest.«',7);
  if(elapsed>16){go(-15);knock();}
 }
 if(stage===-20&&total>=nextTension){
  knock();nextTension=total+5;
  if(elapsed>7&&elapsed<12)say('Oma »Elias? Ich bin in der Küche. Kannst du kurz kommen?«',5);
 }
 if(stage===8){
  // Optional evidence. Answering the phone never depends on resetting portraits.
  if(elapsed>5&&elapsed-dt<=5)say('Elias »Das Bett ist leer. Oma sitzt aber im Wohnzimmer. Warum klingelt das Telefon?«',5)
 }
 if(stage===12&&total>=chaseFlick){
  chaseFlick=total+5.5;
  if(!gentle){tone('noise',420,1200,.08,.048)}
 }
}
function inspectEvidence(add){
 if(stage!==8&&stage!==12&&stage!==13)return;
 if(stage===8){
  add(-2.39,.75,6.83,1.55,'Zettel von Opa lesen',()=>{
   readNote=true;showNote();
  },.16);
  add(-5.71,1.31,1.52,1.9,'Oma fragen',()=>{
   if(!metOma){
    metOma=true;say('Oma »Elias. Komme in die Küche. Ich habe eine Überraschung für dich.«',5);
    nextRing=Math.min(nextRing,total+.8)
   }else say('Sofa »Komme in die Küche. Ich habe eine Überraschung für dich.«',4)
  },.35)
 }
 // The videotape is in the recorder rather than magically returning to the shelf.
 if(!tapeFound&&room(player.x,player.z)==='Wohnzimmer')add(-6,1,-1,1.72,'VHS aus dem Rekorder nehmen',()=>{
  tapeFound=true;heardVoice=true;tape.visible=false;noiseMat.map=tvSnow;noiseMat.color.set(0x000000);
  say('Elias »Das Band bleibt nicht hier. Ich bring es Oma.«',4)
 },.32)
}
function showNote(){
 evidenceCard('Opa · 21:18','Elias, die Nachbarn haben ein Problem mit dem Strom. Wir sind kurz drüben. Der Schlüssel liegt auf meinem Nachttisch. Wenn du uns brauchst, ruf bei Frau Berger an.\n\nFalls du das Klopfen wieder hörst: Bitte lass die Kammer zu.');
 say('Elias »Sie sind wirklich drüben. Wer sitzt dann auf dem Sofa?«',4)
}

const yardDoctor=woman(yard);
yardDoctor.visible=false;
function yardThreat(dt){
 if(stage!==-17&&stage!==-18)return;
 if(elapsed<1.6&&stage===-17)return;
 yardDoctor.visible=true;
 const targetZ=Math.min(8.02,player.z),targetX=clamp(player.x,-.52,.52);
 const p=yardDoctor.position;
 const dx=targetX-p.x,dz=targetZ-p.z,r=Math.hypot(dx,dz);
 if(r>.18){const v=Math.min(dt*(stage===-17?1.32:1.55),r);p.x+=dx/r*v;p.z+=dz/r*v;yardDoctor.rotation.y=Math.atan2(dx,dz)}
 const limbs=yardDoctor.userData;
 for(let i=0;i<2;i++){let g=sin(total*7+i*pi);limbs.legs[i].rotation.x=g*.36;limbs.legs[i].userData.knee.rotation.x=.1+Math.max(0,g)*.5;limbs.arms[i].rotation.x=-.2-g*.2}
 if(stage===-17&&Math.hypot(player.x-p.x,player.z-p.z)<.55){finishGame('caught')}
}
