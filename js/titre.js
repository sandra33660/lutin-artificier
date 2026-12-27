/* L'écran titre : le décor (paysage ou portrait selon l'écran), ses cascades, ses étoiles et ses lanternes.
   Le logo et les boutons sont dans la page, par-dessus : ils se placent tout seuls (css/style.css, « écran titre »).
   Les positions sont en pixels de l'image.  cascades : [x, haut, bas, largeur]     pieds : hauteur où se tiennent les héros     bords : ce qui doit rester visible en largeur */
const TITRES={
 paysage:{im:image('titre_paysage.webp'),l:1672,h:941,bords:[290,1370],cascades:[[177,228,290,11],[227,404,476,16],[181,574,652,18],[1497,212,260,20],[1543,218,248,9],[1468,390,428,14],[1498,508,548,16],[1481,674,742,16]],
  etoiles:[[326,37,1],[238,44,.7],[202,19,.6],[1150,35,.9],[1474,19,.7],[1451,42,.6],[380,105,.5],[484,40,.5],[636,60,.5],[1037,38,.5],[760,120,.5],[930,90,.6]],lanternes:[[428,859],[504,905],[644,887],[1117,893],[1244,858],[843,733],[969,730]]},
 portrait:{im:image('titre_portrait.webp'),l:1024,h:1536,bords:[45,955],cascades:[[95,390,470,13],[165,618,714,18],[149,870,964,22],[890,364,418,24],[948,372,406,11],[854,602,652,18],[872,792,846,20],[830,1008,1074,24]],
  etoiles:[[176,33,1],[236,52,.8],[709,20,.9],[884,131,.7],[829,161,.7],[312,31,.5],[612,45,.5],[430,120,.6],[520,220,.5],[380,300,.5]],lanternes:[[121,1415],[289,1475],[782,1475],[921,1405],[496,1240],[655,1236]]}
};
function dessineTitre(){const D=VW<VH?TITRES.portrait:TITRES.paysage;X.setTransform(cv.s,0,0,cv.s,0,0);X.fillStyle='#1d1650';X.fillRect(0,0,VW,VH);if(!D.im.complete||!D.im.naturalWidth)return;
  // l'image couvre l'écran sans jamais couper un héros ; s'il manque du ciel en haut, on prolonge avec son reflet
  const[g,d]=D.bords,z=Math.min(Math.max(VW/D.l,VH/D.h),Math.max(VW/D.l,VW/(d-g))),x=clamp(VW/2-(g+d)/2*z,VW-D.l*z,0),reste=VH-D.h*z,y=reste>=0?reste:reste*.72;
  X.save();X.translate(x,y);X.scale(z,z);X.imageSmoothingEnabled=true;if(reste>0){X.save();X.scale(1,-1);const n=Math.min(D.h,reste/z+2);X.drawImage(D.im,0,0,D.l,n,0,-1,D.l,n);X.restore();const c=X.createLinearGradient(0,-Math.min(n,170),0,0);c.addColorStop(0,'#1a1250');c.addColorStop(1,'rgba(26,18,80,0)');X.fillStyle=c;X.fillRect(0,-n-2,D.l,n+3)}X.drawImage(D.im,0,0,D.l,D.h);
  const t=calme?0:temps;
  for(const[cx,a,b,l]of D.cascades){X.fillStyle='#fff';for(let i=0;i<l/3;i++){const q=(i*.37+t*(.55+i%3*.12))%1,yy=a+(b-a)*q,hh=9+i%3*5;X.globalAlpha=.5*Math.sin(q*Math.PI);X.fillRect(Math.round(cx-l/2+i*3),yy,2,Math.min(hh,b-yy))}for(let i=0;i<3;i++){const q=(t*.5+i/3)%1;X.globalAlpha=.3*(1-q);X.beginPath();X.ellipse(cx,b,l*(.5+q*.7),4+q*4,0,0,7);X.fill()}}
  X.globalCompositeOperation='lighter';for(const[i,[lx,ly]]of D.lanternes.entries()){X.globalAlpha=.4+.22*Math.sin(t*1.7+i*2);X.drawImage(LUEUR,lx-55,ly-55,110,110)}X.globalCompositeOperation='source-over';
  X.fillStyle='#fff';for(const[i,[ex,ey,k]]of D.etoiles.entries()){const q=calme?.6:Math.max(0,Math.sin(t*(1.1+i%4*.35)+i*1.9)),r=(5+13*q)*k;X.globalAlpha=q;X.fillRect(ex-1.5,ey-r,3,r*2);X.fillRect(ex-r,ey-1.5,r*2,3);X.fillRect(ex-3,ey-3,6,6)}
  for(let i=0;i<14;i++){const q=(i*.271+t*.035*(1+i%3*.4))%1;X.globalAlpha=.75*Math.sin(q*Math.PI);X.fillStyle=['#ffe88a','#ff9ac4','#8fe8ff'][i%3];const lx=g+(d-g)*((i*.618)%1)+Math.sin(t*.8+i)*18,s=i%2?4:6;X.fillRect(lx,D.h*(.86-q*.5),s,s)}
  X.globalAlpha=1;X.restore()}
