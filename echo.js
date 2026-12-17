"use strict";
let speech=null,voiceOn=true,confided=false,reel=0,lockTimer=0,keyboardOnly=false;
const voices={Oma:178,Opa:94,Mama:216,Elias:256,Band:129,Telefon:159,Sofa:152};
function say(line,seconds=4){
 const who=line.match(/^([^ ]+) »/);
 const name=who&&voices[who[1]]?who[1]:'';
 const words=name?line.slice(name.length+1):line;
 $('dialog').textContent='';$('dialog').dataset.voice=name;
 speech={words,name,index:0,time:0,sound:0};
 subTime=Math.max(seconds,words.length*.033+1.6)
}
function speechTick(dt){
 if(!speech||subTime<=0)return;
 const s=speech;
 s.time-=dt;s.sound-=dt;
 while(s.time<=0&&s.index<s.words.length){
  const c=s.words[s.index++];
  s.time+=/[.!?…]/.test(c)?.155:c===','?.09:.022;
  if(s.name&&s.sound<=0&&/[a-zäöüß]/i.test(c)){
   if(voiceOn)syllable(voices[s.name],s.index,c,s.name);
   s.sound=.082
  }
 }
 $('dialog').textContent=s.words.slice(0,s.index);
 if(s.index===s.words.length)speech=null
}
// Short voiced grains with two vowel resonances. No speech service or microphone.
function syllable(base,i,c,name){
 if(!ac)return;
 const t=ac.currentTime,osc=ac.createOscillator(),env=ac.createGain();
 const f=base*(1+.085*sin(i*1.72)+.04*sin(i*.27)),len=.071+.02*cos(i);
 osc.type='sawtooth';osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(.81*f,t+len);
 env.gain.setValueAtTime(0,t);env.gain.linearRampToValueAtTime(.19,t+.009);
 env.gain.exponentialRampToValueAtTime(.0001,t+len);env.connect(master);
 const vowels=/[iée]/i.test(c)?[390,1940]:/[ou]/i.test(c)?[450,910]:[670,1280];
 for(const hz of vowels){
  const b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=hz*(name==='Band'?.71:1);b.Q.value=3;
  osc.connect(b).connect(env)
 }
 osc.start(t);osc.stop(t+len+.01)
}
function chapters(){
 showMenu('Kapitel','Zum Testen direkt einsteigen.',[
 ['01   Ankunft',start],['02   Das Band',()=>skipTo(-10)],['03   Die Kammer',()=>skipTo(5)],
 ['04   Die Bilder',()=>skipTo(8)],['05   Mitternacht',()=>skipTo(10)],['Zurück',main]])
}
function skipTo(n){
 start();outside=false;grandma.visible=n!==5;tin.visible=wire.visible=false;
 bedDoor.open=-1;livingDoor.open=1;kitchenDoor.open=.98;
 if(n===-10){setView(-5.4,-.14,-.6,-.38);tape.visible=false}
 if(n===8)setView(-1,5.63,pi,0);
 if(n===10)setView(-1.55,1.21,.85,-.14);
 go(n);flash=.52
}
function lockFailure(){
 if(mode!=='play'||document.pointerLockElement===cv||keyboardOnly)return;
 pause();
 showMenu('Maus frei','Der Browser hat die Maus nicht eingefangen. Öffne das Spiel bei Bedarf in einem eigenen Tab.',[
 ['Maus einfangen',resume],['Mit Pfeiltasten spielen',()=>resume(true)],['Zum Titel',main]])
}
function capture(){
 clearTimeout(lockTimer);
 if(!cv.requestPointerLock){lockFailure();return}
 lockTimer=setTimeout(lockFailure,2100);
 try{cv.requestPointerLock()?.catch(lockFailure)}catch{lockFailure()}
}
function resume(arrows=false){
 keyboardOnly=arrows===true;
 mode='play';$('hud').hidden=false;$('menu').hidden=true;$('touch').hidden=!mobile;
 cv.focus({preventScroll:true});lastLook=performance.now();
 if(!keyboardOnly&&(!mobile||matchMedia('(pointer:fine)').matches))capture();
 audioStart()
}
document.addEventListener('pointerlockerror',lockFailure);
document.addEventListener('pointerlockchange',()=>{
 clearTimeout(lockTimer);
 if(document.pointerLockElement===cv){
  if(mode!=='play'){document.exitPointerLock();return}
  tracking=true;lastLook=performance.now()
 }else{
  if(tracking&&mode==='play')pause();
  tracking=false
 }
});
addEventListener('mousemove',e=>{
 if(mode==='play'&&document.pointerLockElement===cv&&!drag&&performance.now()-lastLook>80)
  aim(clamp(e.movementX,-250,250),clamp(e.movementY,-250,250))
});
function reelTick(dt){
 if(stage!==-11)return;
 reel=(reel+dt)%10;
 const last=reel>=6.3;
 noiseMat.map=last?secondMovie:homeMovie;
 $('hint').textContent='▶  00:0'+Math.floor(reel)+'   ·   '+(last?'[Eine zweite Stimme]':'[Geburtstagslied]');
 if(last&&reel-dt<6.3)whisper()
}
function answer(tell){
 confided=tell;resume(keyboardOnly);go(-14);
 say(tell?'Oma »Ich hab sie auch gehört. Sie kann nur nachsprechen, was sie von uns hat. Frag sie nach unserem Geheimwort. Es heißt Amsel.«':'Elias »Nur das Geburtstagslied, Oma.«',8)
}
function choice(){
 mode='choice';showMenu('Oma','»Was hat die Frau auf dem Band zu dir gesagt?«',[
 ['»Sie will, dass ich sie hereinbitte.«',()=>answer(true)],['»Da war nur Musik.«',()=>answer(false)]])
}
const photo=group(-5.46,.442,.21);
box(0,0,0,.37,.006,.28,cream,photo);
const familyPrint=paint(96,64,g=>{
 g.fillStyle='#885c3c';g.fillRect(0,0,96,64);
 g.fillStyle='#170f12';g.fillRect(58,3,33,61);
 g.fillStyle='#d5cec2';g.fillRect(61,28,12,35);
 g.fillStyle='#9e8e75';g.fillRect(63,15,8,14);
 g.fillStyle='#100c0c';for(let i=0;i<6;i++)g.fillRect(59+i*3,11,2,i===2||i===3?8:33);
 g.fillStyle='#324945';g.fillRect(16,28,30,36);g.fillStyle='#cf9c74';g.fillRect(23,11,16,19);g.fillStyle='#271711';g.fillRect(21,8,20,7);
 g.fillStyle='#a82e21';g.beginPath();g.arc(40,44,11,0,7);g.fill()
},1,1,29);
box(0,.005,0,.335,.005,.241,finish(familyPrint),photo);
