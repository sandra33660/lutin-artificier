/* La vie qui revient : là où le monde a retrouvé ses couleurs, des fleurs poussent et des papillons arrivent.
   Les fleurs suivent les zones de restauration.js, donc une partie reprise les retrouve toutes seules.
   Images provisoires, par thème : FLEURS[thème] = liste de fleurs [pousse, bouton, ouverte]. */
const fleur=(tige,petale,coeur,bonbon)=>[
 dessin(9,13,p=>{p(tige,4,9,1,4);p(tige,3,9,1,1);p(tige,5,8,1,1)}),
 dessin(9,13,p=>{p(tige,4,6,1,7);p(tige,2,9,2,1);p(tige,5,10,2,1);p(petale,3,4,3,3)}),
 dessin(9,13,p=>{p(tige,4,7,1,6);p(tige,2,10,2,1);p(tige,5,9,2,1);
  if(bonbon){p(petale,2,1,5,6);p(petale,1,2,7,4);p(coeur,3,2,3,1);p(coeur,5,3,1,2);p(coeur,3,4,2,1)}
  else{p(petale,3,1,3,2);p(petale,3,5,3,2);p(petale,1,3,2,2);p(petale,6,3,2,2);p(coeur,3,3,3,2)}})];
const FLEURS={
 village:[fleur('#1f8a7a','#ff8ab0','#facc32'),fleur('#1f8a7a','#fff4dc','#f48020'),fleur('#1f8a7a','#7ab4ff','#fff4dc')],
 confiseries:[fleur('#3f9a5a','#ff5a9a','#fff4dc',1),fleur('#3f9a5a','#ffd84a','#ff8a2a'),fleur('#3f9a5a','#8f7af0','#fff4dc',1)]
};
const aile=fn=>fond(13,10,g=>fn((c,x,y,a=1,b=1)=>{g.fillStyle=c;g.fillRect(x,y,a,b)})); // sans contour, pour rester léger
const PAPILLONS=[['#ff8a2a','#ffe07a'],['#5aa4ff','#e0f4ff'],['#ff5a9a','#ffd0e4'],['#a070ff','#f0e0ff']].map(([a,b])=>[
 aile(p=>{p(a,1,0,4,1);p(a,0,1,6,4);p(a,8,0,4,1);p(a,7,1,6,4);p(a,2,5,4,3);p(a,7,5,4,3);p(b,2,2,2,2);p(b,9,2,2,2);p(b,3,6,1,1);p(b,9,6,1,1);p('#3a2030',6,1,1,8)}),
 aile(p=>{p(a,4,0,2,5);p(a,7,0,2,5);p(a,4,5,2,3);p(a,7,5,2,3);p(b,4,2,1,2);p(b,8,2,1,2);p('#3a2030',6,1,1,8)})]);
const PAPILLONS_MAX=16;
let papillons=[];
const hasard=i=>{const v=Math.sin(i*127.1+11.7)*43758.5;return v-Math.floor(v)}; // toujours pareil pour une même zone
function prepareVie(){papillons=[];zones.forEach((z,i)=>{z.vie=z.ok?1:0;z.pap=false;const r=hasard(i);
  z.fleur=at(Math.floor(z.x/T),Math.floor((z.y+30)/T))!=4&&r<.42?{k:Math.floor(hasard(i+500)*3),dx:Math.round((hasard(i+900)-.5)*26)}:null})}
function pasVie(dt){
  for(let i=0;i<zones.length;i++){const z=zones[i];if(!z.ok||!z.fleur)continue;
    if(z.vie<1)z.vie=Math.min(1,z.vie+dt*(.55+hasard(i+77)*.5));
    // un papillon pour une fleur sur trois, quand elle est ouverte et près du héros
    if(!calme&&z.vie>=1&&!z.pap&&papillons.length<PAPILLONS_MAX&&hasard(i+300)<.34&&Math.abs(z.x-h.x)<VW*.7){z.pap=true;papillons.push({z,x:z.x+rnd(-60,60),y:z.y-rnd(60,170),k:Math.floor(hasard(i+40)*4),t:rnd(0,9),a:0})}}
  papillons=papillons.filter(p=>{p.t+=dt;p.a=Math.min(1,p.a+dt*1.5);
    const bx=p.z.x+Math.sin(p.t*.7)*70+Math.sin(p.t*1.9)*22,by=p.z.y-62+Math.sin(p.t*1.3)*34+Math.sin(p.t*3.1)*8;
    let vx=(bx-p.x)*1.4,vy=(by-p.y)*1.4;const dx=p.x-h.x,dy=p.y-(h.y-40),d=Math.hypot(dx,dy)||1;
    if(d<95){vx+=dx/d*240;vy+=dy/d*200-60} // s'écarte du héros
    p.x+=vx*dt;p.y+=vy*dt;p.d=vx<0?-1:1;
    if(Math.abs(p.z.x-h.x)>VW){p.z.pap=false;return false}return true})}
function dessineFleurs(){const l=FLEURS[N.id]||FLEURS.village;
  for(const z of zones){if(!z.fleur||!z.vie||z.x<cam.x-60||z.x>cam.x+VW+60)continue;
    const im=l[z.fleur.k][z.vie<.35?0:z.vie<.75?1:2],pousse=z.vie<1?.75+.25*Math.sin(Math.min(1,z.vie%.37/.12)*1.57):1,x=z.x+z.fleur.dx,pres=Math.abs(h.x-x)<30&&Math.abs(h.y-z.y-20)<30?clamp(h.vx/900,-.3,.3):0;
    X.save();X.translate(Math.round(x),Math.round(z.y+22));X.transform(1,0,-(calme?0:Math.sin(temps*1.7+z.x*.02)*.07)-pres,1,0,0);X.scale(1,pousse);X.drawImage(im,-13.5,-39,27,39);X.restore()}}
function dessinePapillons(){for(const p of papillons){X.globalAlpha=p.a;spr(PAPILLONS[p.k][Math.sin(p.t*17)>-.1?0:1],p.x,p.y+12,p.d,2.5)}X.globalAlpha=1}
