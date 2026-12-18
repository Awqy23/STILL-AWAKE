"use strict";
const mobile=matchMedia('(pointer:coarse)').matches||(!matchMedia('(pointer:fine)').matches&&navigator.maxTouchPoints>0);
const cv=$('scene'),keys={},look=new T.Vector3(),v=new T.Vector3();
const grain=$('grain').getContext('2d'),noise=grain.createImageData(300,180);
function logo(){
 const g=$('logo').getContext('2d');g.clearRect(0,0,920,455);
 for(let [word,y,w] of [['STILL',211,632],['AWAKE',430,878]]){
  g.save();g.font='bold 263px Georgia,serif';g.fillStyle='#efe6d2';g.translate(19,y);g.scale(w/g.measureText(word).width,1.14);g.fillText(word,0,0);g.restore()
 }
 g.globalCompositeOperation='destination-out';
 for(let i=0;i<8700;i++){g.fillStyle='rgba(0,0,0,'+(.18+rnd()*.82)+')';g.fillRect(rnd()*920,rnd()*455,rnd()**5*10+1,rnd()*2.9)}
 for(let j=0;j<90;j++)g.fillRect(rnd()*920,rnd()*455,1,rnd()*116);
 g.globalCompositeOperation='source-over'
}
logo();
let mode='menu',stage=0,elapsed=0,total=0,real=0,sel=0,items=[],subTime=0,flash=0,goal='',target=null,step=0,walking=0,shake=0;
let gentle=false,sensitivity=1,bright=1,ending='',anim=0,tapeFound=false,lastStage=-1,holds=0,nextRing=0,nextNote=0,note=0,seen=0,muted=false;
let phoneY=0,phoneSpeed=0,obstacle=146,points=0,blink=0,nextWhisper=0,turnDelay=0,doorHint='';
let stickX=0,stickZ=0,drag=null,thumb=null,tracking=false;
const player={x:0,z:0,yaw:0,pitch:0},enemy={x:0,z:0};
function setView(x,z,yaw,pitch=0){Object.assign(player,{x,z,yaw,pitch})}
function clearInput(){for(const k in keys)keys[k]=false;stickX=stickZ=0;drag=thumb=null;$('nub').style.transform='none'}
function optionFocus(i){sel=(i+items.length)%items.length;Array.from($('options').children).forEach((b,j)=>b.className=j===sel?'sel':'')}
function showMenu(title,copy,choices,foot='',pos=0){
 stopMouse();clearInput();if(document.pointerLockElement)document.exitPointerLock();
 $('hud').hidden=$('touch').hidden=$('phones').hidden=true;$('menu').hidden=false;
 $('header').textContent=title;$('header').hidden=!title;$('copy').textContent=copy;$('copy').hidden=!copy;
 $('logo').hidden=!!title;$('foot').textContent=foot;$('options').replaceChildren();items=choices;
 choices.forEach(([label,fn],i)=>{let b=document.createElement('button');b.textContent=label;b.onpointerenter=()=>optionFocus(i);b.onfocus=()=>optionFocus(i);b.onclick=fn;$('options').append(b)});optionFocus(pos)
}
function full(){
 let f=document.fullscreenElement?document.exitFullscreen?.():document.documentElement.requestFullscreen?.();
 if(!f){$('foot').textContent='Vollbild im Browser über F11 öffnen.';return}
 f.catch(()=>{$('foot').textContent='Datei direkt im Browser öffnen und F11 drücken.'})
}
function main(){
 if(ac)ac.suspend();
 mode='menu';resetHouse();stage=0;torch.intensity=0;$('scare').style.opacity=0;$('dark').style.opacity=0;
 showMenu('','',[['Spiel starten',start],...(embedded&&!mobile?[['In eigenem Browserfenster spielen',openGameWindow]]:[]),['Kapitel testen',chapters],['Vollbild wechseln',full],['Einstellungen',()=>settings(false)],['Steuerung',()=>help(false)]],'v0.4.0  ·  Mit Kopfhörern spielen  ·  Schreckmomente und flackerndes Licht')
}
function settings(paused,i=0){
 mode=paused?'pause':'menu';
 showMenu('Einstellungen','',[
 ['Ton  '+Math.round(volume*100)+' %',()=>{volume=volume>.82?0:Math.min(1,Math.round((volume+.2)*5)/5);if(master)master.gain.value=volume;settings(paused,0)}],
 ['Flackern  '+(gentle?'Aus':'An'),()=>{gentle=!gentle;settings(paused,1)}],
 ['Helligkeit  '+Math.round(bright*100)+' %',()=>{bright=bright>=1.6?.8:Math.round((bright+.2)*10)/10;cv.style.filter='brightness('+bright+')';settings(paused,2)}],
 ['Blicktempo  '+Math.round(sensitivity*100)+' %',()=>{sensitivity=sensitivity>=1.6?.6:Math.round((sensitivity+.2)*10)/10;settings(paused,3)}],
 ['Dialogton   '+(voiceOn?'An':'Aus'),()=>{voiceOn=!voiceOn;settings(paused,4)}],
 ['Zurück',paused?pause:main]])
}
function help(paused){
 showMenu('Steuerung',mobile?'Links laufen, rechts wischen zum Umsehen.\nE zum Benutzen und Springen im Handyspiel.\nHalte den Stick am Rand, um zu rennen.\nFür mehr Übersicht das Handy quer halten.':'WASD   Gehen      Shift   Rennen\nMaus   Umsehen    F   Taschenlampe\nE   Benutzen      Esc / P   Pause\nLeertaste   Im Handyspiel springen\n\nV   Vollbild wechseln     M   Maus binden',[['Zurück',paused?pause:main]])
}
function pause(){
 
 hideEvidence();mode='pause';if(ac)ac.suspend();showMenu('Pause','',[['Fortsetzen',resume],
 ...(embedded?[['In eigenem Browserfenster spielen',openGameWindow]]:[]),['Vollbild wechseln',full],['Einstellungen',()=>settings(true)],['Steuerung',()=>help(true)],['Zum Titel',main]])
}
function resetHouse(){
 clearPictures();resetNight();photo.visible=false;outside=false;hiddenSpot=null;usedCloset=false;diversion=0;groceries.visible=platter.visible=false;noiseMat.map=tvSnow;noiseMat.color.set(0xffffff);soundRoom();
 tin.position.set(-5.46,.49,.21);impostor.rotation.y=pi;impostor.position.y=-.29;impostor.userData.head.rotation.z=0;doctor.userData.head.rotation.z=.14;doctor.userData.body.rotation.z=doctor.userData.body.rotation.x=0;
 tin.visible=wire.visible=grandma.visible=tape.visible=true;
 key.visible=cake.visible=doctor.visible=impostor.visible=false;
 for(let d of doors){d.progress=d.open=d===pantry?0:d.initial;d.pivot.rotation.y=1.5*d.progress}
 candleLight.intensity=0;renderer.shadowMap.needsUpdate=true
}
function start(){
 resetHouse();confided=false;gait=0;tapeFound=false;total=step=walking=shake=flash=0;nextRing=nextNote=0;note=0;
 setView(-4.3,3.04,-.73,-.13);$('dialog').textContent='';$('prompt').textContent='';$('scare').style.opacity=0;
 resume();go(-9)
}
const objectives=[
 'Geh zu Oma ins Wohnzimmer.','Versteck dich nicht vor der Wahrheit.','Geh in die Küche.',
 'Hol dein Ladekabel aus dem Schlafzimmer.','Lad dein Handy an der Steckdose in der Küche.',
 '','', 'Lauf ins Schlafzimmer zu Oma und Opa!','Das Telefon klingelt. Geh ran.','',
 'Schau nach, woher die Musik kommt.','', 'Hol den Hausschlüssel vom Nachttisch.','Lauf zur Haustür am Ende des Flurs!'
];
function go(n){
 lastStage=stage;stage=n;elapsed=seen=0;target=null;speech=null;$('prompt').textContent='';$('hint').textContent='';$('dialog').textContent='';subTime=0;
 const time=['19:23','19:28','19:30','22:06','22:09','22:11','22:11','23:57','23:59','23:59','00:00','00:00','00:01','00:02'][n];
 $('task').innerHTML=objectives[n]?'<span id="clock">'+time+'</span>'+objectives[n]:'';
 if(n<0){job(n);soundRoom();return}soundRoom();if(n===0)$('hint').textContent=mobile?'Links laufen · Rechts umsehen · E benutzen':'WASD gehen · Maus umsehen · E benutzen · F Licht · Esc Pause';

 if(n===1){photo.visible=true;say('Oma »Der rote Ball? Den hast du letztes Jahr in die Kammer geworfen. Dein Foto liegt unter der Kuchenform.«',4.4)}
 if(n===2){tin.visible=false;say('Auf dem Foto halte ich den Ball. Im Türspalt hinter mir sieht man schwarze Haare.')}
 if(n===3){grandma.visible=false;flash=.8;notePaper.visible=true;say('Elias »Die beiden sind wohl drüben. Ich schreib Mama kurz … Mist. Mein Handyakku ist fast leer.«',6)}
 if(n===4){wire.visible=false;say('Elias »Nur neben der Kammertür ist noch eine Steckdose frei. Ich bleib einfach auf dem Stuhl sitzen.«',4.4)}
 if(n===5){kitchenDoor.open=.98;livingDoor.open=1;setView(1.81,-3.04,-.09,-.09);flash=.52;phoneY=phoneSpeed=points=0;obstacle=142;pantry.open=0;torch.intensity=0;$('hint').textContent=mobile?'E  ·  Springen':'Leertaste  ·  Springen'}
 if(n===5)say("Elias »Ich spiel kurz, bis genug Akku da ist.«",4);
 if(n===6){pantry.open=-.98;creak(true,-.9);doctor.visible=true;doctor.position.set(.56,0,-4.145);doctor.rotation.y=.72;whisper()}
 if(n===7){livingDoor.open=1;kitchenDoor.open=.98;setView(1.5,-2.36,-1.7,-.06);doctor.visible=false;flash=.83;bedDoor.open=-1;grandma.visible=true;creak(true,.34)}
 if(n===8){say('Elias »Oma? Opa? Wo seid ihr?«',3.7);nextRing=total+3.5;notePaper.visible=true;grandma.visible=true;noiseMat.color.set(0x000000);noiseMat.map=tvSnow}
 if(n===9){$('hint').textContent="";say(confided?'Telefon »Amsel. Elias, wir sind noch beim Nachbarn. Opa hat keinen Strom hier. Bist du allein im Haus?«':'Telefon »Elias? Hier ist Oma. Wir sind noch beim Nachbarn. Bist du allein im Haus?«',5);tone('noise',1200,431,.44,.1);turnDelay=0}
 if(n===10){bedDoor.open=-1;grandma.visible=false;impostor.visible=false;livingDoor.open=1;kitchenDoor.open=.98;cake.visible=true;note=0;nextNote=total+.05;renderer.shadowMap.needsUpdate=true;say('Telefon »Der Schlüssel liegt auf Opas Nachttisch. Komm sofort zu uns. Antworte nicht, wenn du noch eine Stimme hörst.«',6)}
 if(n===11){doctor.visible=true;doctor.position.set(.56,0,-4.75);doctor.rotation.y=0;gait=0;pantry.open=-1;torch.intensity=0;tone('noise',550,280,.21,.093);key.visible=true}
 if(n===12){doctor.visible=true;enemy.x=.72;enemy.z=-3.13;doctor.position.set(enemy.x,0,enemy.z);nextPath=0;route=[];say('Die Musik übertönt meine Schritte. Wenn sie aufhört, muss ich still sein oder rennen.',5);chaseFlick=total+6;key.visible=true}
 if(n===13){hiddenSpot=null;key.visible=false;say(tapeFound?'Ich hab den Schlüssel und das Band. Raus hier.':'Ich hab den Schlüssel. Das Band steckt noch im Recorder. Ich kann es mitnehmen oder sofort fliehen.',4);tone('triangle',1479,932,.32,.115)}
}
function finishGame(end){
 mode='end';hiddenSpot=null;ending=end;flash=0;$('dark').style.opacity=.61;$('scare').style.opacity=0;torch.intensity=0;
 let [title,copy]=end==='caught'?['Für immer zehn','Auf dem Band hörst du deine eigene Stimme nach Oma rufen.\nAls du die Augen öffnest, sitzt du wieder auf dem Stuhl. Der Akku steht bei 3 %.']:end==='tape'?['Noch wach','Opa nimmt dir die Kassette ab. Niemand glaubt dir, bis ihr das Band am nächsten Morgen noch einmal anseht.\n\nNach dem Geburtstagslied hörst du deine eigene Stimme: »Das Tor ist zu!« Genau wie gestern Nacht. Auf dem Band von letztem Jahr.\n\nDas Haus bleibt verschlossen.']:['Am Morgen','Du erreichst das Haus der Nachbarn. Deine Großeltern sind wirklich dort. Du erzählst, was passiert ist.\n\nJahre später fragt dich Mama, ob du das alte Geburtstagsvideo noch einmal sehen willst.\nAus dem Fernseher singt jemand mit deiner Stimme.'];
 let choices=[['Noch einmal spielen',start],['Zum Titel',main]];if(end==='caught')choices.unshift(['Ab Mitternacht',checkpoint]);
 showMenu(title,copy,choices,'STILL AWAKE   /   '+(end==='caught'?'02':end==='tape'?'03':'01')+' von 03')
}
function checkpoint(){hideEvidence();powerOut=false;yardDoctor.visible=false;outside=false;hiddenSpot=null;diversion=0;setView(-1.55,1.21,.85,-.14);doctor.visible=key.visible=false;bedDoor.open=-1;kitchenDoor.open=.98;shake=flash=0;resume();go(10)}
function dist(x,z){return Math.hypot(player.x-x,player.z-z)}
function blocked(x,z,r=.19,ignoreDoors=false){
 for(const a of [walls,solid])for(const [x0,z0,x1,z1] of a)if(x>x0-r&&x<x1+r&&z>z0-r&&z<z1+r)return true;
 if(!ignoreDoors)for(const d of doors)if(Math.abs(d.progress)<.60&&Math.abs(x-d.x)<(d.side?.08:d.w/2)+r&&Math.abs(z-d.z)<(d.side?d.w/2:.08)+r)return true;
 return false
}
function room(x,z){return x<-3?'Wohnzimmer':z<2?'Küche':z>4.2&&x<1?'Schlafzimmer':'Flur'}
function facing(x,y,z){v.set(x,y,z).sub(camera.position).normalize();return look.dot(v)}
function nearby(){
 if(stage<0)return jobTarget();
 if(hiddenSpot)return {name:'Versteck verlassen'};
 if(stage===12||stage===13){
 if(stage===12&&room(player.x,player.z)==='Schlafzimmer'&&dist(-2.33,6.81)<1.51&&facing(-2.33,.75,6.81)>.2)return {name:"Hausschlüssel nehmen",act:()=>go(13)};
 if(dist(-1,6.51)<1.17||dist(-5.65,2.4)<1.05||dist(.48,-.55)<1.38)return {name:'Verstecken',act:()=>{hiddenSpot={x:player.x,z:player.z};diversion=total+6;usedCloset=true;say('Leise bleiben …',2)}};
 if(dist(-4,.166)<1.24)return {name:'Telefon als Köder klingeln lassen',act:()=>{ring();diversion=total+5;nextPath=0}}
 }
 const x=player.x,z=player.z,r=room(x,z);
 let list=[];
 function add(tx,y,tz,rad,name,act,face=.34){
 let d=dist(tx,tz),a=facing(tx,y,tz);
 if(d<rad&&(a>face||d<.54))list.push({score:a-d*.16,name,act})
 }
 inspectEvidence(add);
 for(const d of doors){
 if(d===pantry||d===front)continue;
 add(d.x,1.17,d.z,1.46,Math.abs(d.open)>.5?'Tür schließen':d.name+' öffnen',()=>{
 if(Math.abs(d.side?x-d.x:z-d.z)<.27){say('Ich stehe im Weg.',1);return}
 d.open=Math.abs(d.open)>.5?0:d===bedDoor?-1:1;creak(true)
 },.59)
 }
 if(r==='Wohnzimmer'){
 if(stage===0)add(-5.71,1.31,1.52,2.52,'Mit Oma sprechen',()=>{go(-2);say('Oma »Ich hab die alte Aufnahme gefunden. Die Kassette liegt hinter dem Sofa. Hol sie, ich will dir etwas zeigen.«',6)},.16);
 if(stage===1)add(-5.46,.57,.21,1.71,'Kuchenform nehmen',()=>go(2));
 if(stage===8)add(-4.035,.89,.16,1.61,'Abheben',()=>go(9));

 }
 if(r==='Küche'){
 if(stage===2)add(-1.54,.94,-3.43,1.71,'Form abstellen',()=>{tin.position.set(-1.54,.959,-3.5);go(-2)});
 if(stage===4)add(1.65,1.12,-3.46,1.86,'Handy laden und hinsetzen',()=>go(5),.05);
 if(stage<5&&stage!==4)add(.68,1.3,-4,1.17,'Abstellkammer',()=>say('Da stehen nur alte Kartons.',2.4),.84)
 }
 if(r==='Schlafzimmer'){
 if(stage===3)add(.45,.91,5.55,1.62,'Ladekabel nehmen',()=>go(4));

 }
 if(r==='Flur')add(2,1.2,8.29,1.7,'Haustür öffnen',()=>stage===13?escapeYard():say('Abgeschlossen.',1.4),.14);
 list.sort((a,b)=>b.score-a.score);return list[0]
}
function interact(){
 if(mode!=='play')return;
 if(!$('evidence').hidden){hideEvidence();return}
 if(stage<0){nextJob();return}if(hiddenSpot){hiddenSpot=null;say('Raus hier.',1);return}if(stage===5){if(phoneY===0){phoneSpeed=108;tone('square',240,487,.102,.018)}return}
 if(stage===6){if(elapsed<3.7)say('Ich kann mich nicht bewegen.',1.4);return}
 if([9,11].includes(stage))return;
 let obj=nearby();if(obj){obj.act();tone('noise',780,161,.113,.09)}
}
function changeTorch(){if(mode==='play'&&stage!==5&&stage!==6){torch.intensity=torch.intensity?0:5.7;tone('noise',2346,441,.082,.08)}}
function aim(dx,dy,touch=false){if(mode!=='play')return;let m=sensitivity*(touch?.0052:.0025);player.yaw+=dx*m;player.pitch=clamp(player.pitch-dy*m,-1.23,1.17)}
addEventListener('keydown',e=>{
 if(e.repeat)return;let k=e.code;if(k==='KeyV'){full();return}
 if(mode==='locking'){if(k==='Escape'||k==='KeyP')pause();return}
 if(mode!=='play'){
 if(k==='ArrowDown'||k==='KeyS'){e.preventDefault();optionFocus(sel+1)}
 if(k==='ArrowUp'||k==='KeyW'){e.preventDefault();optionFocus(sel-1)}
 if(k==='Enter'||k==='Space'){e.preventDefault();items[sel][1]()}
 if((k==='Escape'||k==='KeyP')&&mode==='pause')resume();
 return
 }
 if(k==='KeyM'){if(!mobile&&document.pointerLockElement!==cv)resume();return}
 keys[k]=true;
 if(k==='KeyE'||k==='Space'){e.preventDefault();interact()}
 if(k==='KeyF')changeTorch();
 if(k==='Escape'||k==='KeyP')pause();
});
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{clearInput();if(mode==='play'||mode==='locking')pause()});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='play')pause()});
cv.onpointerdown=e=>{if(mode!=='play')return;if(e.pointerType==='mouse'){if(document.pointerLockElement!==cv){resume();return}if(e.button===0)interact();return}drag={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(drag&&drag.id===e.pointerId){aim(e.clientX-drag.x,e.clientY-drag.y,true);drag.x=e.clientX;drag.y=e.clientY}};
cv.onpointerup=cv.onpointercancel=()=>drag=null;
$('action').onpointerdown=interact;$('torch').onclick=changeTorch;$('pause').onclick=pause;
function joystick(e){
 if(thumb!==e.pointerId)return;let b=$('stick').getBoundingClientRect(),x=e.clientX-b.left-52,z=e.clientY-b.top-52,n=Math.max(36,Math.hypot(x,z));stickX=x/n;stickZ=z/n;$('nub').style.transform='translate('+stickX*34+'px,'+stickZ*34+'px)'
}
$('stick').onpointerdown=e=>{thumb=e.pointerId;$('stick').setPointerCapture(thumb);joystick(e)};
$('stick').onpointermove=joystick;
$('stick').onpointerup=$('stick').onpointercancel=()=>{stickX=stickZ=0;thumb=null;$('nub').style.transform='none'};
function walk(dt,canWalk){
 let k=a=>keys[a]?1:0;
 let x=k('KeyD')-k('KeyA')+stickX,z=k('KeyW')-k('KeyS')-stickZ;
 let len=Math.hypot(x,z),speed=(keys.ShiftLeft||keys.ShiftRight||(mobile&&len>.85)?3.65:2.08)*dt/Math.max(1,len),a=player.yaw;
 if(!canWalk||len<.07){if(stage===6&&len>.1&&elapsed<3&&subTime<=0)say('Meine Beine …',1.5);return}
 let tx=player.x+(x*cos(a)+z*sin(a))*speed,tz=player.z+(x*sin(a)-z*cos(a))*speed,ox=player.x,oz=player.z;
 const hit=outside?yardBlock:blocked;if(!hit(tx,player.z))player.x=tx;if(!hit(player.x,tz))player.z=tz;
 let moved=dist(ox,oz);step+=moved;walking+=moved;
 if(step>(speed>dt*2.6?.97:.79)){step=0;footstep()}
}
const screen2=$('screen').getContext('2d');
function handset(dt){
 const g=screen2;phoneSpeed-=277*dt;phoneY=Math.max(0,phoneY+phoneSpeed*dt);obstacle-=68*dt;
 if(obstacle<0){obstacle=165;points++;tone('sine',554,783,.12,.028)}
 if(obstacle<45&&obstacle>21&&phoneY<12){points=0;obstacle=159;blink=.16;tone('square',134,55,.13,.024)}
 blink-=dt;g.fillStyle=blink>0?'#ab725a':'#a0b596';g.fillRect(0,0,160,226);g.fillStyle='#192e25';g.font='bold 10px monospace';g.fillText('22:11',8,14);g.fillText('3% +',126,14);g.fillRect(7,22,146,1);
 g.font='bold 16px monospace';g.fillText('NIGHT HOP',9,48);g.font='bold 11px monospace';g.fillText(('000'+points).slice(-3),126,47);g.fillRect(0,168,160,3);
 for(let i=0;i<38;i++)g.fillRect((i*37+160-Math.floor(elapsed*9)%160)%160,61+i*i%67,1,1);
 let y=151-Math.round(phoneY);g.fillRect(27,y,15,14);g.fillRect(29,y-8,3,9);g.fillRect(36,y-6,3,6);g.fillRect(25,y+13,5,4);g.fillRect(37,y+13,5,4);g.fillRect(obstacle,155,8,13);g.fillStyle='#a0b596';g.fillRect(37,y+3,2,2);g.fillStyle='#192e25';g.fillText('SPRINGEN  '+(mobile?'[E]':'[LEERTASTE]'),11,199)
}
// Pursuit uses a small walkable grid, including the changing doors.
const spacing=.2,cols=56,rows=64;
function point(i){return [i%cols*spacing-8,Math.floor(i/cols)*spacing-4]}
function cell(x,z){return Math.round((z+4)/spacing)*cols+Math.round((x+8)/spacing)}
const free=new Uint8Array(cols*rows);
for(let i=0;i<free.length;i++){let [x,z]=point(i);free[i]=x>-8&&x<3&&z<8.5&&z>-4&&(x>=-3||z>=-2&&z<=4.2)&&!blocked(x,z,.166,true)}
let route=[],nextPath=0;
function findRoute(){
 let a=cell(enemy.x,enemy.z),b=total<diversion?cell(-4.2,.8):cell(player.x,player.z),parent=new Int32Array(free.length).fill(-1),q=[a];parent[a]=a;let nearest=a,best=Infinity;
 for(let j=0;j<q.length;j++){
  let h=q[j],u=point(h),d=total<diversion?Math.hypot(u[0]+4.2,u[1]-.8):dist(...u);if(d<best){nearest=h;best=d}if(h===b)break;
  for(let k of [1,-1,cols,-cols])if(free[h+k]&&parent[h+k]===-1){parent[h+k]=h;q.push(h+k)}
 }
 route=[];for(let i=nearest;i!==a;i=parent[i])route.push(point(i));route.reverse()
}
function pursue(dt){
 if(total>=nextPath){findRoute();nextPath=total+.43}
 let sprint=note%32>=24,velocity=sprint?2.75:.79;
 for(const d of [livingDoor,bedDoor,kitchenDoor])if(Math.abs(d.open)<.5&&Math.hypot(d.x-enemy.x,d.z-enemy.z)<.73){d.open=d===bedDoor?-1:1;creak(true)}
 const ox=enemy.x,oz=enemy.z;
 if(route.length){
 let [x,z]=route[0],dx=x-enemy.x,dz=z-enemy.z,l=Math.hypot(dx,dz),m=Math.min(1,dt*velocity/Math.max(.001,l));
 enemy.x+=dx*m;enemy.z+=dz*m;if(l<.095)route.shift()
 }
 let r=dist(enemy.x,enemy.z),before=gait;
 gait+=Math.hypot(enemy.x-ox,enemy.z-oz)*(sprint?3.9:5.7);
 if(Math.floor(gait/pi)!==Math.floor(before/pi)){
  let pan=sin(Math.atan2(enemy.x-player.x,player.z-enemy.z)-player.yaw);
  tone('noise',201,69,.31,.29/(1+r*.5),0,pan);
  tone('noise',820,370,.19,.12/(1+r*.5),.084,pan)
 }
 doctor.position.set(enemy.x,-.022*cos(gait*2),enemy.z);
 const turn=Math.atan2(enemy.x-ox,enemy.z-oz)-doctor.rotation.y;
 if(gait>before)doctor.rotation.y+=Math.atan2(sin(turn),cos(turn))*Math.min(1,dt*11);
 doctor.userData.body.rotation.z=sin(gait)*.052;doctor.userData.head.rotation.z=.42+.074*sin(total*16);
 if((!hiddenSpot||total>=diversion)&&r<.61&&room(enemy.x,enemy.z)===room(player.x,player.z)){
 stinger();go(14);shake=.46
 }
}
function nearFace(u){
 doctor.visible=true;
 const a=player.yaw,reach=.95-.54*u;
 doctor.position.set(camera.position.x+sin(a)*reach,camera.position.y-1.727+player.pitch*.29,camera.position.z-cos(a)*reach);
 doctor.rotation.y=-a;doctor.userData.head.rotation.z=.25+sin(25*real)*.04;
}
function story(dt){
 if(stage===0&&elapsed>9)$('hint').textContent='';
 if(stage!==8&&elapsed>15&&elapsed-dt<=15){
  const helpLine={1:'Vor dem Sofa, zwischen Oma und Fernseher.',2:'Gegenüber vom Schlafzimmer ist die Küche.',3:'Im Flur ist die Tür direkt gegenüber der Küche.',4:'Der einzelne Stuhl links vom Spülbecken.',7:'Durch die Küchentür geradeaus!',8:'Das rote Telefon steht neben dem Couchtisch.',10:'Die Musik kommt vom Küchentisch.',12:'Links neben dem Bett!',13:'Die Tür am Ende des langen Flurteppichs!'};
  if(helpLine[stage])say(helpLine[stage],4)
 }
 
 if(stage===5){
  handset(dt);
  if(elapsed>8&&elapsed-dt<=8)knock();
  if(elapsed>13&&elapsed-dt<=13){tone('noise',870,173,.34,.052,0,-.8);say('Oma »Elias?«',2)}
  if(elapsed>17&&elapsed-dt<=17){whisper();$('hint').textContent='[Links flüstert jemand.]';phoneSpeed=0}
  if(elapsed>19&&elapsed-dt<=19){pantry.open=-.72;creak(true,-1);doctor.visible=true;doctor.rotation.y=.71}
  if(elapsed>19){
   const f=clamp((elapsed-19)/3.2,0,1);
   gait=f*pi;doctor.position.set(.18+.38*f,.019*sin(gait*2),-4.84+.695*f)
  }
  if(elapsed>22.2&&(facing(.7,1.42,-4)>.70||elapsed>30))go(6)
 }else if(stage===6){
  const u=clamp((elapsed-3.63)/.44,0,1);
  if(elapsed>1&&elapsed-dt<=1)say('Ich kann nicht aufstehen.',1.9);
  let creep=clamp(elapsed/3.63,0,1);
  gait=pi+creep*2*pi;doctor.position.set(.56+.36*creep,.022*sin(creep*13)-.16*creep,-4.145+.53*creep);
  doctor.userData.head.rotation.z=.09+.46*creep;
  doctor.userData.body.rotation.x=.18*creep;
  if(elapsed>1.3&&elapsed-dt<=1.3)creak(false,-.84);
  if(elapsed>3.63&&elapsed-dt<=3.63){stinger();shake=.45}
  if(elapsed>=3.63){
   player.yaw+=Math.atan2(sin(-.86-player.yaw),cos(-.86-player.yaw))*Math.min(1,dt*12);
   player.pitch+=(-.03-player.pitch)*Math.min(1,dt*12);
   doctor.visible=true;doctor.position.set(.92+u*u*.59,-.16-.37*u,-3.615+u*u*.33);doctor.rotation.y=.79;doctor.userData.head.rotation.z=.4
  }
  if(elapsed>4.1)flash=Math.min(.76,(elapsed-4.1)*3);if(elapsed>4.42){doctor.userData.body.rotation.x=0;go(7)}
 }else if(stage===7){
  if(room(player.x,player.z)==='Schlafzimmer'&&player.z>5.43)go(8)
 }else if(stage===8){
  if(total>=nextRing){ring();nextRing=total+3.46}
 }else if(stage===9){
  if(elapsed>=5&&elapsed-dt<5)say('Elias »Aber … Oma sitzt doch direkt neben mir.«',3);
  if(elapsed>=8&&elapsed-dt<8)say(confided?'Sofa »Am … Am … Amsel. Komm mal her.«':'Sofa »Aber Oma sitzt doch direkt neben mir. Komm mal her.«',4);
  if(elapsed>=11.5&&elapsed-dt<11.5){say('Telefon »Elias! Das ist nicht deine Oma. Leg auf. Geh zur Haustür!«',4);whisper()}
  if(elapsed>14&&(facing(-5.71,1.7,1.46)>.55||elapsed>19)){
   if(grandma.visible){flash=.38;grandma.visible=false;impostor.visible=true;turnDelay=elapsed;creak(true)}
  }
  if(impostor.visible){
   let u=clamp((elapsed-turnDelay)/1.2,0,1);
   impostor.rotation.y=pi-u*1.25;impostor.position.y=-.29+u*.44;impostor.userData.head.rotation.z=.55;
   if(u===1){stinger();shake=.25;flash=.55;go(10)}
  }
 }else if(stage===10){
  // The birthday trigger stays dormant until the cake is in sight.
  let sees=room(player.x,player.z)==='Küche'&&dist(.48,-.55)<3.45&&facing(.48,1.13,-.55)>.953;
  seen=sees?seen+dt:0;
  if(seen>.28)go(11);
 }else if(stage===11){
  const advance=clamp(elapsed/1.92,0,1);gait=advance*pi*3;
  doctor.position.set(.56+.16*advance,-.02*sin(gait*2),-4.75+1.62*advance);
  if(!gentle)for(const t of [.08,.625,1.18])if(elapsed>=t&&elapsed-dt<t)tone('noise',2773,193,.115,.076);
  if(elapsed>1.92)go(12)
 }else if(stage===12||stage===13)pursue(dt);
 else if(stage===14){nearFace(clamp(elapsed*4,0,1));if(elapsed>.72)finishGame('caught')}
 if(stage>=10&&stage<14&&total>=nextNote){
  const k=note%32;if(k<24)chime(lullaby[k]);if(k===24)creak(false,-.5);
  note++;nextNote=total+.334
 }
}
function kitchenFlash(){
 if(stage!==11)return 1;
 if(gentle)return 1-.34*sin(pi*clamp(elapsed/1.92,0,1));
 return [[.08,.245],[.625,.78],[1.18,1.46]].some(([a,b])=>elapsed>=a&&elapsed<b)?.022:1
}
function lights(){
 const factor=powerOut?.07:kitchenFlash();let power=(mode==='menu'?.64:stage===6?.47:stage>=10?.66:1)*factor;
 lamp.intensity=8*power;pool.intensity=15*power;moon.intensity=mode==='menu'?2.9:3.64;
 candleLight.intensity=cake.visible?.76+.114*sin(real*11):0;
 for(let i=0;i<flames.length;i++){let f=flames[i];f.scale.y=.043+sin(i+real*13)*.009;f.rotation.z=sin(real*5+i)*.16}
 tvLight.intensity=(stage>7?2.23:3.96)+.37*sin(real*19);if(noiseMat.map===tvSnow)tvSnow.offset.y=real*7;
 if(stage>=10){hall.intensity=2.23;amber.intensity=1.97;bedside.intensity=3.12}
 else{hall.intensity=4.9;amber.intensity=5.7;bedside.intensity=3.9}
 if(powerOut){hall.intensity=.12;amber.intensity=.16;bedside.intensity=.15;tvLight.intensity=.04;entry.intensity=.25;moon.intensity=.7}else entry.intensity=3.4;
 torch.position.copy(camera.position);torch.target.position.copy(camera.position).add(look)
}
function update(dt){
 total+=dt;elapsed+=dt;subTime-=dt;flash=Math.max(0,flash-dt);shake=Math.max(0,shake-dt);
 speechTick(dt);reelTick(dt);eveningTick(dt);if(subTime<=0)$('dialog').textContent='';
 for(const d of doors){let prev=d.progress;d.progress+=clamp(d.open-d.progress,-dt*1.35,dt*1.35);d.pivot.rotation.y=1.5*d.progress;if(prev!==d.progress&&d.progress===d.open)renderer.shadowMap.needsUpdate=true}
 let mobileNow=!$('evidence').hidden?false:![5,6,9,14,-19].includes(stage);if(outside)driveFrame(dt);animateCast(total,dt);
 walk(dt,mobileNow&&stage!==-9&&!hiddenSpot);
 camera.position.set(player.x,(hiddenSpot?.56:stage===-9?1.268:stage===5||stage===6?1.17:1.415)+sin(walking*3.83)*.019,player.z);
 camera.rotation.set(player.pitch+shake*(Math.random()-.5)*.11,-player.yaw,shake*.074*sin(real*39),'YXZ');camera.getWorldDirection(look);
 story(dt);if(mode!=='play')return;
 $('phones').hidden=stage!==5&&stage!==6;
 if(!$('phones').hidden)$('phones').style.transform='translateY('+((stage===6?79:0)+clamp(Math.abs(player.yaw+.09)*25,0,39))+'%)';
 $('dot').hidden=[5,6,9,14].includes(stage);
 target=mobileNow&&stage!==11?nearby():null;
 $('prompt').textContent=target?'[E]  '+target.name:'';
 $('dot').className=target?'hot':'';
 $('dark').style.opacity=clamp(flash*1.75,0,1);$('scare').style.opacity=shake*1.46;
}
let lastTime=0,lastNoise=0;
function frame(now){
 const dt=Math.min(.28,Math.max(0,(now-lastTime)/1000));lastTime=now;real+=dt;
 if(mode==='menu'){
  camera.position.set(-1.57,1.36,1.84);camera.lookAt(camera.aspect<1?.26:-.65,1.23+.01*sin(real*.48),-2.4)
 }
 if(mode==='play'){const steps=Math.max(1,Math.ceil(dt/.05));for(let j=0;j<steps&&mode==='play';j++)update(dt/steps)}
 if(mode!=='pause'){
  lights();renderer.render(outside?yard:scene,camera)
 }
 if(real-lastNoise>.078&&mode!=='pause'){
  lastNoise=real;const a=new Uint32Array(noise.data.buffer);for(let i=0;i<a.length;i++)a[i]=0xff000000|Math.floor(Math.random()*233)*65793;grain.putImageData(noise,0,0)
 }
 requestAnimationFrame(frame)
}
main();requestAnimationFrame(frame);
