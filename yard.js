"use strict";
const yard=new T.Scene();yard.fog=new T.FogExp2(0x465269,.046);yard.background=new T.Color(0x465269);
const skyLight=new T.HemisphereLight(0xb1ccff,0x44435a,.91);yard.add(skyLight);
const dusk=new T.DirectionalLight(0xb5caff,1.05);dusk.position.set(-6,8,2);yard.add(dusk);
const lawn=group(0,0,0,yard),street=0x23252b,trim=0x463a34;
function slab(...v){return box(...v,lawn)}
slab(0,-.12,3,100,.21,60,finish(paint(128,128,g=>{g.fillStyle='#30392a';g.fillRect(0,0,128,128)},24,12,61)));
slab(0,0,14,100,.025,5,street);slab(0,.01,6,2,.05,12,repeat(floorMap,1,6));for(let i=-20;i<=20;i++)slab(i*3,.022,14,1.48,.01,.084,0xd4c597);
for(let i=0;i<125;i++){
 let x=rnd()*88-32,z=i<60?-6-rnd()*9:24+rnd()*8;if(Math.abs(x)>8&&i%2)z=rnd()*10;
 let h=4+8*rnd();cyl(x,h*.32,z,.21,h*.64,0x201c1a,lawn,6);
 for(let k=0;k<4;k++)cyl(x,h*(.41+.135*k),z,h*(.225-k*.029),h*.42,k%2?0x192423:0x101c1a,lawn,7,.01)
}
slab(0,3,-3.1,10,6,6,0x776b5a);
for(let i=0;i<32;i++)slab(0,.1+i*.188,-.064,10,.174,.086,i%3?0x807666:0x756b60);
for(let s of [-1,1]){
 slab(0,6.83,-3.1+s*1.72,10.94,.26,4.2,0x2d2627).rotation.x=.48*s;
 slab(4.91*s,3,.026,.18,6,.12,trim);
 for(let i=0;i<39;i++){
 let x=s*(1.15+i*.263);slab(x,.536,8.35,.2,1.07+.08*sin(i),.078,0x665848);
 slab(x,.55,8.35,.19,.19,.076,0x665848).position.y=1.028;
 if(i%5===0)slab(x,.62,8.35,.16,1.24,.19,trim)
 }
 for(let y of [.29,.87])slab(6*s,y,8.3,9.97,.1,.085,trim);
 for(let y of [1.73,4.54]){
  const x=s*2.85;
  slab(x,y,0,1.84,1.84,.151,trim);slab(x,y,.088,1.62,1.62,.041,glow(y>3?(s===1?0x252838:0xd49756):0xffbc69));
  for(let k of [-1,1]){
   slab(x+k*.72,y,.147,.19,1.58,.04,0x926540);
   slab(x+k*1.18,y,.128,.421,1.84,.093,0x313633)
  }
  slab(x,y,.19,.069,1.65,.068,trim);slab(x,y,.188,1.65,.07,.07,trim);slab(x,y-.91,.16,2,.12,.32,trim)
 }
 slab(1.48*s,1.55,1.52,.146,3.1,.147,trim);
 for(let i=0;i<18;i++)shape(s*(1.8+rnd()*3.5),.17,1.6+rnd(),.57,.48*rnd()+.2,.6,0x273125,lawn)
}
slab(3.62,6.78,-2,.69,3.6,.79,0x503532);slab(0,3.05,.82,3.55,.19,2.38,0x382d2a).rotation.x=.16;
slab(0,.08,.846,3.46,.17,2,oak);slab(0,1.41,.03,1.57,2.69,.13,darkWood);
for(let x of [-.32,.32])for(let y of [.86,2])slab(x,y,.115,.52,.912,.056,y>1?glow(0xad6d32):oak);
shape(.59,1.32,.211,.075,.075,.073,brass,lawn);slab(0,2.72,.71,.24,.25,.24,glow(0xffe6a3));
light(0,2.4,.85,0xffac59,11,6,yard);
const gate=group(-1,0,8.35,yard);for(let i=0;i<9;i++)box(.1+i*.222,.55,0,.172,1.1,.07,trim,gate);
for(let y of [.29,.87])box(1,y,0,2,.12,.09,oak,gate);
for(let x=-23;x<40;x+=13){
 cyl(x,2.7,11,.079,5.4,black,lawn,7);slab(x,5.39,11.51,.12,.1,1.21,black);slab(x,5.29,12,.31,.14,.56,glow(0xffd99d))
}
light(3,4.9,11.72,0xffce84,19,10,yard);
const car=group(0,0,13,yard,-pi/2);
function auto(...v){return box(...v,car)}
auto(0,.492,0,1.99,.53,4.25,0x462521);auto(0,1.67,-.26,1.992,.105,2.53,0x352428);
auto(0,.847,1.519,1.946,.223,1.26,0x592e2c);auto(0,.845,-1.69,1.946,.222,.88,0x592e2c);
for(let s of [-1,1]){
 for(let z of [-1.46,-.523,.99])auto(s*.92,1.178,z,.1,.92,.123,black).rotation.x=z==.99?-.31:0;
 auto(s*.936,.831,0,.11,.25,3,0x512420);
 for(let z of [-1.36,1.39])cyl(s*.924,.343,z,.336,.218,black,car,12).rotation.z=pi/2;
 auto(s*.67,.737,2.165,.43,.153,.045,glow(0xffe8af));auto(s*.68,.699,-2.14,.42,.15,.062,glow(0xd52f17));
 auto(s*.466,.942,-.49,.62,.85,.132,0x262533)
}
auto(0,.822,.762,1.82,.33,.41,0x201d1c);auto(0,1.48,.76,.327,.105,.032,0x444754);
auto(0,.913,.547,.36,.076,.02,glow(0x934119));for(let i=0;i<5;i++)auto(-.12+i*.06,.906,.523,.03,.014,.025,glow(0xffbb60));
mesh(new T.TorusGeometry(.164,.019,6,16),black,.466,1,.415,1,1,1,car).rotation.x=.31;
const mother=seated('mom',car,.466,.685,-.023,0);light(.31,1.318,.51,0xffb170,.57,1.6,car);
const bags=group(0,.152,10.32,yard);for(let j of [-1,1]){box(j*.207,.13,0,.359,.51,.271,0xac8153,bags);mesh(new T.TorusGeometry(.102,.013,4,8),trim,j*.207,.401,0,1,1,1,bags)}
const ball=shape(-3.39,.23,5.52,.236,.236,.236,0xc5412e,yard);
const grandpa=seated('opa',yard,3.41,.59,4.85,-.95);box(3.41,.5,4.85,1.56,.14,.81,oak,yard);
for(let x of [2.83,3.99])box(x,.26,4.85,.14,.52,.47,trim,yard);
const opa=grandpa.userData.head;
shape(0,-.126,.061,.101,.068,.071,0x706151,opa);
const rainGeo=new T.BufferGeometry(),rainPos=[];for(let i=0;i<1100;i++){let x=rnd()*29-14,y=rnd()*15,z=rnd()*22-11;rainPos.push(x,y,z,x-.022,y+.157,z)}
rainGeo.setAttribute('position',new T.Float32BufferAttribute(rainPos,3));const drops=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0xbfcfdd,transparent:true,opacity:.22}));yard.add(drops);
const packageMap=finish(paint(64,64,g=>{g.fillStyle='#a98255';g.fillRect(0,0,64,64);g.fillStyle='#77462f';g.fillRect(20,0,14,64)},1,1,21));
const groceries=group(2.57,.92,-.43);box(0,.155,0,.31,.31,.32,packageMap,groceries);groceries.visible=false;
const platter=group(.45,.87,-.53);for(let x of [-.35,0,.35]){cyl(x,0,0,.16,.022,cream,platter);shape(x,.045,0,.098,.045,.086,0x8c4c22,platter)}platter.visible=false;
const silhouette=group(2.5,4.13,.124,yard);box(0,.36,0,.379,.68,.038,glow(0x080808),silhouette);shape(0,.82,0,.143,.193,.026,glow(0x080808),silhouette);silhouette.visible=false;
const staticSets=new Map();
for(let m of lawn.children.slice())if(m.isMesh&&m.geometry===unit){if(!staticSets.has(m.material))staticSets.set(m.material,[]);staticSets.get(m.material).push(m)}
for(let [material,list] of staticSets){let inst=new T.InstancedMesh(unit,material,list.length);list.forEach((m,i)=>{m.updateMatrix();inst.setMatrixAt(i,m.matrix);lawn.remove(m)});lawn.add(inst)}
let outside=false,gateOpen=false,drive=0,hiddenSpot=null,diversion=0,usedCloset=false,feet=0;
const jobs={
 '-19':['00:05','Warte, bis die Tür geöffnet wird.'],
 '-17':['00:03','Öffne das Gartentor.',0,8.35,'Riegel lösen',-18,'Oma »Elias? Ich bin hier. Dreh dich um.«'],
 '-18':['00:04','Über die Straße. Klingel beim Nachbarn.',0,19.23,'Klingeln',-19,''],
 '-9':['18:42','Ein Besuch bei Oma und Opa.'],
 '-8':['18:46','Hol die Einkaufstaschen am Straßenrand.',0,10.32,'Taschen nehmen',-7,'Mama »Morgen bin ich zum Geburtstag wieder da. Grüß Oma von mir!«'],
 '-7':['18:47','Öffne das Gartentor.',0,8.35,'Riegel lösen',-6,'Opa »Elias! Komm kurz zu mir.«'],
 '-6':['18:48','Geh zu Opa auf der Bank.',3.41,4.85,'Mit Opa sprechen',-4,'Opa »Morgen wirst du zehn. Weißt du noch, als du letztes Jahr in der Küche eingeschlafen bist? Deine Oma hat das Band gefunden.«'],
 '-4':['18:54','Geh durch die Haustür.',0,.12,'Haustür öffnen',-3,'Oma »Da bist du ja! Stell die Taschen bitte in die Küche.«'],
 '-3':['18:56','Stell die Taschen neben die Spüle.',2.57,-.43,'Taschen abstellen',0,'Oma »Komm ins Wohnzimmer, wenn du fertig bist. Ich hab etwas gefunden.«'],
 '-2':['19:02','Oma hat das Band auf den Schrank hinter dem Sofa gelegt.',-7.43,3.18,'VHS-Kassette nehmen',-1,'Auf der Kassette steht „Elias, 9. Geburtstag“. Darunter steht in kleiner Schrift: „Nicht bis zum Schluss ansehen.“'],
 '-1':['19:04','Leg das Band in den Videorekorder.',-6,-1,'Band einlegen',-10,''],
 '-10':['19:07','Sieh dir die Geburtstagsaufnahme an.',-6,-1,'Zum Bandende spulen',-11,''],
 '-11':['19:09','Hör zu, was nach dem Lied gesagt wird.',-6,-1,'Aufnahme anhalten',-12,''],
 '-12':['19:12','Frag Oma nach der fremden Stimme.',-5.71,1.52,'Mit Oma sprechen',-14,''],
 '-14':['20:13','Geh zum Abendessen in die Küche.',.48,-.55,'An den Tisch setzen',-15,''],
 '-15':['21:19','In der Abstellkammer klopft es. Geh nachsehen.',.68,-4,'An der Tür lauschen',-20,''],
 '-20':['21:22','Der Strom ist ausgefallen. Opa hat den Sicherungskasten im Flur gezeigt.',2.87,4.1,'Sicherung hochschalten',-16,''],
 '-16':['21:24','Der Fernseher ist von alleine angegangen.',-6,-1,'Fernseher ausschalten',3,'']
};
function job(n){
 if(n===-2||n===-3||n===-20||n===-16){livingDoor.open=1;kitchenDoor.open=.98}
 let j=jobs[n];$('task').innerHTML='<span id="clock">'+j[0]+'</span>'+j[1];
 if(n===-9){midnightYard(false);outside=true;drive=0;gateOpen=false;gate.rotation.y=0;bags.visible=true;ball.position.set(-3.39,.23,5.52);setView(22,12.54,-1.28,-.04);flash=1.25;say('Mama »Du hast doch dein Ladekabel eingepackt? Ruf mich an, wenn irgendwas ist, ja?«',3.6)}
 if(n===-8){setView(.24,11.72,-.05,-.21);flash=.52;doorNoise()}
 if(n===-7)bags.visible=false;
 if(n===-6){gateOpen=true;creak(true)}
 if(n===-3){outside=false;setView(2,7.56,0,-.04);flash=.84;doorNoise();$('hint').textContent='F · Taschenlampe'}
 if(n===-1)tape.visible=false;
 if(n===-10){noiseMat.map=homeMovie;noiseMat.needsUpdate=true;say('Oma »Das war letztes Jahr. Kurz nach dem Kuchen hast du gesagt, dass jemand aus der Kammer mit dir redet. Ich dachte, du wärst eingeschlafen.«',6);birthdaySting(.4)}
 if(n===-11){reel=0;noiseMat.map=secondMovie}
 if(n===-12){noiseMat.map=secondMovie;say('Band »Elias. Elias, komm mal her. Ich bin doch deine Oma.«',5)}
 if(n===-14){flash=1;tin.visible=false;platter.visible=true;dinnerOpa.visible=true;dinnerOma.visible=true;grandma.visible=false;}
 if(n===-15){flash=.88;platter.visible=false;dinnerOpa.visible=dinnerOma.visible=false;pantry.open=-.02;knock();say('Opa »Der Nachbar hat gerade angerufen. Wir sind kurz drüben. Mach der Haustür niemandem auf, wir haben einen Schlüssel.«',6)}
 if(n===-20){powerOut=true;flash=.4;knock();tone('noise',2700,75,.38,.16);say('Elias »Opa?«',2);nextTension=total+3}
 if(n===-19){yardDoctor.visible=false;silhouette.visible=false;flash=.2;say('Oma »Elias? Um Gottes willen, was ist passiert? Du zitterst ja.«',5)}
 if(n===-16)powerOut=false
 if(n===-16){groceries.visible=false;pantry.open=-.29;creak(true);noiseMat.map=homeMovie;noiseMat.color.set(0xffffff);birthdaySting(.1);say('Elias »Ich habe den Fernseher doch gar nicht angemacht.«',4)}
}
const tvSnow=noiseMat.map;
function movie(dark){
 return paint(144,100,g=>{
 g.fillStyle='#956946';g.fillRect(0,0,144,100);g.fillStyle='#281817';g.fillRect(92,7,39,74);
 for(let [x,y,c] of [[27,35,'#824536'],[65,48,'#465b69'],...(dark?[[108,24,'#c7c3af']]:[])]){
 g.fillStyle=c;g.fillRect(x-12,y,24,44);g.fillStyle=x===27?'#aaa59a':'#2a1716';g.fillRect(x-8,y-18,17,x===108?41:19);g.fillStyle='#cca584';g.fillRect(x-6,y-13,12,12);g.fillStyle='#110e0d';g.fillRect(x-4,y-9,8,2)}
 g.fillStyle='#483526';g.fillRect(0,73,144,27);g.fillStyle='#efceb2';g.fillRect(44,72,48,14);for(let i=0;i<9;i++)g.fillRect(47+5*i,63,2,9);
 g.fillStyle='white';g.font='9px monospace';g.fillText('PLAY >',5,11)
 },1,1,39)
}
const homeMovie=movie(false),secondMovie=movie(true);
function nextJob(){
 const j=jobs[stage];if(!j)return;
 if(stage===-9){if(drive>=7.8)go(-8);return}
 if(!jobTarget())return;
 if(stage===-11&&reel<6.3&&!heardVoice){say('Noch ist nur das Lied zu hören.');return}
 if(stage===-12){choice();return}
 if(stage===-14){if(!dinnerStarted){dinnerStarted=true;elapsed=0;$('task').innerHTML='<span id="clock">20:13</span>Hör zu, was Opa erzählt.'}return}
 if(stage===-18){ring();go(-19);return}
 if(stage===-17){gateOpen=true;creak(true);whisper()}
 const prev=stage;go(j[5]);if(j[6])say(j[6],5);
 if(prev===-7)gateOpen=true;
 if(prev===-3)groceries.visible=true;
 if(prev===-11)tone('noise',510,2750,.76,.085);
 if(prev===-16){noiseMat.map=tvSnow;noiseMat.color.set(0x000000);tape.visible=false}
}
function jobTarget(){
 if(stage===-14&&dinnerStarted)return null;
 if(stage===-19)return null;
 if(stage===-9)return drive>=7.8?{name:'Aussteigen'}:null;
 const j=jobs[stage];if(!j)return null;
 if(!outside&&room(j[2],j[3])!==room(player.x,player.z))return null;
 if(stage===-10&&elapsed<5)return null;
 const d=dist(j[2],j[3]);return d<(stage===-6?2.16:1.75)&&(d<.72||facing(j[2],1,j[3])>.1)?{name:j[4]}:null
}
function yardBlock(x,z){return Math.abs(x)>5.6||z<.51||z>(stage===-18?18.92:11.88)||(z>8.09&&z<8.61&&(!gateOpen||Math.abs(x)>.75))||Math.abs(x)>1.1&&z<2.66||Math.abs(x-3.41)<.95&&Math.abs(z-4.85)<.69}
function driveFrame(dt){
 drive+=dt;
 car.position.x=22*Math.max(0,1-drive/7.8)**1.68;
 if(stage===-9){
  player.x=car.position.x;player.z=12.54;
  if(drive>=4&&drive-dt<4)say('Elias »Ja, Mama. Ich bin morgen sowieso wieder zuhause.«',3.6)
  if(drive>=7.8&&drive-dt<7.8)$('hint').textContent=mobile?'E · Aussteigen':'WASD · Gehen    E · Benutzen    Umschalt · Rennen';
 }
 if(gateOpen)gate.rotation.y=Math.min(1.48,gate.rotation.y+dt*1.52);
 if(stage===-4){let a=clamp(elapsed/1.53,0,1);ball.position.set(-3.39+6.03*a,.23+.69*Math.abs(sin(a*pi*2))*(1-a),5.52-.36*a)}
 if(stage===-17){
  const u=Math.min(1,elapsed/2.98);
  ball.position.set(2.64*(1-u),.23+.46*Math.abs(sin(3*pi*u))*(1-u),5.16+2.6*u);
  if(u<1&&Math.floor(elapsed)!==Math.floor(elapsed-dt))tone('noise',227,87,.31,.22)
 }
 opa.rotation.y=.18*sin(total*.8);grandpa.userData.upper.rotation.x=.07+.02*sin(total*2);
 mother.userData.head.rotation.y=stage===-9?-.06-.47*Math.exp(-((drive-4)**2)):-.51;
 silhouette.visible=stage===-18;yardThreat(dt);
 if(stage===-19&&elapsed>5){finishGame(tapeFound&&heardVoice?'tape':'out')}
 drops.position.set(player.x,-(total*6%4),player.z)
}

// Across the street, the light by the neighbours' door stays on all night.
const neighbours=group(0,0,19.5,yard,pi);
function facade(...args){box(...args,neighbours)}
facade(0,1.98,-2,10,4,4,0x44484a);
facade(0,4.2,-2,10.5,.51,5,trim);
facade(0,1.17,.08,1.45,2.34,.16,oak);
facade(0,1.64,.17,1.05,.96,.04,glow(0xfdd59e));
for(const s of [-1,1]){
 facade(s*2.85,1.84,.12,1.87,1.78,.11,glow(0xf8c486));
 for(let d of [-.79,0,.79])facade(s*2.85+d,1.84,.21,.091,1.95,.08,trim);
 facade(s*2.85,1.84,.22,1.99,.081,.082,trim);
 facade(s*1.14,1.52,.98,.12,3,.12,trim)
}
facade(0,2.89,.84,3.8,.18,2.4,trim);
facade(0,.044,.88,3.8,.122,2.47,oak);
facade(.89,1.18,.13,.162,.26,.12,black);
facade(.89,1.18,.21,.081,.081,.05,glow(0xffcd6c));
light(0,2.33,1.1,0xffb05a,12,5,neighbours);
function midnightYard(night){
 car.visible=grandpa.visible=!night;
 yard.fog.color.set(night?0x101524:0x465269);yard.background.copy(yard.fog.color);
 dusk.intensity=night?.22:1.05;skyLight.intensity=night?.31:.91
}
function escapeYard(){
 outside=true;midnightYard(true);bags.visible=false;gateOpen=false;gate.rotation.y=0;
 flash=1;doorNoise();setView(0,1.34,pi,-.12);go(-17);
 yardDoctor.position.set(0,0,.62);yardDoctor.visible=false;
 say('Elias »Das Tor ist zu! Schnell raus, bevor sie mich einholt.«',4)
}
