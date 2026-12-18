"use strict";
let speech=null,voiceOn=true,confided=false,reel=0,lockTimer=0;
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
 ['01   Ankunft',start],['02   Das Familienvideo',()=>skipTo(-10)],['03   Die Kammer',()=>skipTo(5)],
 ['04   Die zweite Stimme',()=>skipTo(8)],['05   Mitternacht',()=>skipTo(10)],['Zurück',main]])
}
function skipTo(n){
 start();outside=false;grandma.visible=n!==5;tin.visible=wire.visible=false;
 bedDoor.open=-1;livingDoor.open=1;kitchenDoor.open=.98;
 if(n===-10){setView(-5.4,-.14,-.6,-.38);tape.visible=false}
 if(n===8)setView(-1,5.63,pi,0);
 if(n===10)setView(-1.55,1.21,.85,-.14);
 go(n);flash=.52
}
let attempt=0,lockTimerId=0;
const embedded=window.self!==window.top;
function openGameWindow(){
 // A real top-level document is necessary if an embedding sandbox denies lock.
 window.open(location.href,'_blank','noopener')
}
function stopMouse(){
 ++attempt;clearTimeout(lockTimerId);tracking=false;$('mouseGate').hidden=true
}
function lockFailure(id){
 if(id!==attempt||mode!=='locking')return;
 clearTimeout(lockTimerId);
 $('lockStatus').textContent=embedded?'Diese Vorschau erlaubt keine feste Mausbindung. Öffne das Spiel in einem eigenen Browserfenster.':'Die Mausbindung wurde nicht erlaubt. Klicke einmal auf „Maus aktivieren“. Falls nötig, öffne die HTML-Datei direkt in Chrome oder Edge.';
 $('mouseGate').hidden=false
}
function capture(){
 if(mode!=='locking')return;
 clearTimeout(lockTimerId);const id=++attempt;
 $('lockStatus').textContent='Maus wird eingefangen …';
 if(!cv.requestPointerLock){lockFailure(id);return}
 // Make the lock request inside the click event, without a promise or fullscreen first.
 lockTimerId=setTimeout(()=>lockFailure(id),1700);
 try{
  cv.focus({preventScroll:true});
  if(document.pointerLockElement===cv){activateMouse();return}
  const result=cv.requestPointerLock();
  if(result&&typeof result.catch==='function')result.catch(()=>lockFailure(id))
 }catch{lockFailure(id)}
}
function activateMouse(){
 clearTimeout(lockTimerId);
 if(mode!=='locking'&&mode!=='play'){document.exitPointerLock();return}
 tracking=true;mode='play';$('mouseGate').hidden=true;$('hud').hidden=false;
 cv.focus({preventScroll:true});if(ac)ac.resume()
}
function resume(){
 $('hud').hidden=false;$('menu').hidden=true;$('touch').hidden=!mobile;
 audioStart();
 if(mobile){mode='play';return}
 mode='locking';$('mouseGate').hidden=false;
 capture()
}
$('lockAgain').onclick=capture;
$('openWindow').onclick=openGameWindow;
$('lockBack').onclick=()=>pause();
document.addEventListener('pointerlockerror',()=>lockFailure(attempt));
document.addEventListener('pointerlockchange',()=>{
 if(document.pointerLockElement===cv){activateMouse()}
 else if(tracking&&mode==='play'){tracking=false;pause()}
});
// No mouse-look without actual pointer lock. Hardware motion maps directly to yaw and pitch.
addEventListener('mousemove',e=>{
 if(mode!=='play'||drag||document.pointerLockElement!==cv||e.sourceCapabilities?.firesTouchEvents)return;
 if(Number.isFinite(e.movementX)&&Number.isFinite(e.movementY))aim(e.movementX,e.movementY)
});
function reelTick(dt){
 if(stage!==-11)return;
 reel=(reel+dt)%10;
 const last=reel>=6.3;
 noiseMat.map=last?secondMovie:homeMovie;
 $('hint').textContent='▶  00:0'+Math.floor(reel)+'   ·   '+(last?'[Eine zweite Stimme]':'[Geburtstagslied]');
 if(last&&reel-dt<6.3){heardVoice=true;whisper();say('Band »Elias. Elias, komm mal her. Ich bin doch deine Oma.«',4)}
}
function answer(tell){
 confided=tell;resume();go(-14);
 say(tell?'Oma »Das hast du also auch gehört. Wenn ich dich heute Nacht rufe, frag mich nach unserem Geheimwort. Amsel. Sag es niemandem.«':'Elias »Ich hab mir das bestimmt nur eingebildet. Da war nichts.«',8)
}
function choice(){
 mode='choice';showMenu('Oma','»Elias? Du siehst so blass aus. Hast du noch etwas gehört?«',[
 ['»Da war eine Stimme aus der Kammer. Sie kannte meinen Namen.«',()=>answer(true)],['»Nein. Alles gut.«',()=>answer(false)]])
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
