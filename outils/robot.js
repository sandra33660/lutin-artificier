// Vérifie que le niveau reste faisable et que les règles marchent. Usage : node outils/robot.js [dossier de captures]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(),shots=process.argv[2];const url='file://'+path.join(__dirname,'..','index.html');let rate=0;
const ouvre=async o=>{const c=await b.newContext(o&&!o.neuf?o:{viewport:{width:1100,height:640}}),p=await c.newPage();await p.addInitScript(()=>{addEventListener('DOMContentLoaded',()=>{const t=(a,v)=>v?Actions.appuie('robot',a):Actions.relache('robot',a);window.K={set d(v){t('droite',v)},set g(v){t('gauche',v)},set s(v){t('sauter',v)}};window.appui=()=>t('sauter',1)})});p.on('pageerror',e=>{rate++;console.log('ERREUR',e.message,(e.stack||'').split('\n').slice(1,3).join(' '))});await p.goto(url);await p.waitForTimeout(400);if(!o?.neuf)await p.evaluate(()=>{for(const q of['ninja','neige']){rejoint(q);sauve.heros.push(q)}enregistre()});return p};
const dit=(n,ok,x='')=>{if(!ok)rate++;console.log(ok?'ok  ':'RATE',n,x)};
const parcours=async qui=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[0]));
 const r=await p.evaluate(qui=>{if(h.qui!=qui)changeHeros();h.change=0;const morts=[];let avant=0;
  const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};
  for(let f=0;f<60*120&&!finT;f++){h.inv=1;let D=1;if(h.mort&&!avant)morts.push(h.x/T|0);avant=h.mort;const m=mobiles[0],zone=h.x>116*T&&h.x<129*T;
   if(zone&&h.sol&&!h.mob&&h.x>120*T&&m.x>123*T)D=0;if(zone&&h.mob&&m.x<124.6*T)D=0;if(zone&&!h.sol&&h.x>m.x+90&&h.x<m.x+m.w&&h.vy>0)D=0;
   K.d=D;const mur=[10,60].some(y=>solide(h.x+h.def.l+21,h.y-y))||h.x>36.5*T&&h.x<39*T&&h.y>9*T;
   if(h.sol&&(mur||vide(Math.floor((h.x+24)/T))&&D&&!(h.mob&&h.x<m.x+m.w-20))){K.s=0;appui('s')}
   else if(!h.sol&&h.vy>90&&(h.accroche||h.air&&(h.fus>0||h.qui!='artificier')&&(mur||vide(Math.floor(h.x/T))&&h.y>8*T&&!zone))){K.s=0;appui('s')}
   pas(1/60)}
  return{fini:!!finT,morts,x:+(h.x/T).toFixed(1),s:+temps.toFixed(0),score,pc:bilan?.total}},qui);
 dit('parcours '+qui,r.fini,JSON.stringify(r));await p.close()};
const regles=async()=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[0]));
 const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)},met=(x,y,q)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.mal=h.att=h.tir=h.change=0;h.d=1;K.d=K.g=K.s=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}if(h.qui!=q)throw Error('changement bloqué en '+x)};
  ennemis=[];met(93,10,'ninja');tire();av(40);o.murIntact=map[9][96]==3;met(93,10,'artificier');tire();av(60);o.murCasse=map[9][96]==0;
  met(37,11,'artificier');K.d=1;av(60);o.tropGrand=h.x<39*T;met(37,11,'ninja');K.d=1;av(60);K.d=0;o.tunnel=h.x>40*T;o.secret=secretsVus.length==1;const q=h.qui;h.x=42*T;h.change=0;changeHeros();o.pasDePlace=h.qui==q;
  met(95,10,'ninja');K.d=1;for(let i=0;i<150&&h.y>6*T+1;i++){if(h.sol||h.accroche&&h.vy>0){K.s=0;appui('s')}pas(1/60)}av(40);o.grimpe=h.y<=6*T+1&&h.x>96*T;
  const cible=()=>nouvelEnnemi(99,'flamme',h.x+60,[0,170,h.y/T]);met(80,10,'ninja');ennemis=[cible()];frappe();av(15);o.coup=!ennemis.length&&libres.length>0;ennemis=[cible()];ennemis[0].x+=130;h.att=0;tire();av(30);o.shuriken=!ennemis.length;
  met(80,10,'artificier');h.inv=0;h.vie=3;ennemis=[cible()];ennemis[0].x=h.x+5;av(1);o.degats=h.vie==2;
  ennemis=[];met(104.5,10,'ninja');K.d=1;av(40);K.d=0;o.sauve=sauve.partie?.cp==105&&sauve.partie.qui=='ninja';return o});
 for(const k in r)dit(k,r[k]);
 await p.evaluate(()=>{sauve.appris=true;enregistre()});await p.reload();await p.waitForTimeout(400);if(shots)await p.screenshot({path:shots+'/reprise.png'});await p.click('#suite');dit('continuer',await p.evaluate(()=>cp==105&&h.qui=='ninja'&&etat=='jeu'));dit('couleurs gardées',await p.evaluate(()=>taches.length>3&&secretsVus.length==1&&pourcent()>5));
 await p.evaluate(()=>{localStorage.setItem(CLE,'{"v":1,"partie":{"id":"rien"}}')});await p.reload();await p.waitForTimeout(300);dit('sauvegarde abîmée',await p.textContent('#suite')=='Jouer');
 await p.evaluate(()=>localStorage.setItem(CLE,'{"v":1,"appris":true,"partie":{"id":"village","cp":52,"score":4,"pris":[1],"tues":[0],"qui":"ninja"},"niveaux":{"village":{"fini":true,"meilleur":9}}}'));await p.reload();await p.waitForTimeout(300);await p.click('#suite');dit('ancienne sauvegarde',await p.evaluate(()=>cp==52&&sauves[0]===0));
 dit('100 % possible',await p.evaluate(()=>ORDRE.flatMap(niveauxDe).every(id=>{commence(id);for(const z of zones)colore(z.x,z.y,90);etinc.forEach(e=>pris.push(e.n));[...ennemis].forEach(libere);const a=pourcent();N.secrets.forEach(([a,b,c,d,g],i)=>(g=='echo'?()=>trouveDisque(i):g?eveilleGraine:chercheSecrets)({x:(a+1)*T-(g?90:0),y:(d+1)*T,d:1,vie:1}));return a==85&&pourcent()==100})));await p.close()};
const fin=async()=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[0]));await p.evaluate(()=>{ennemis=[];h.x=164*T;h.y=10*T;score=12;K.d=1});await p.waitForTimeout(6500);if(shots)await p.screenshot({path:shots+'/fin.png'});dit('écran de fin',await p.isVisible('#ecran')&&await p.isVisible('#suite')&&await p.evaluate(()=>sauve.niveaux.village.meilleur>=12&&bilan.total<100));await p.click('#go');dit('rejouer',await p.evaluate(()=>etat=='jeu'&&!finT));await p.close()};
const musique=async()=>{const p=await ouvre();
 const r=await p.evaluate(async()=>{const o=[];for(const nom in MORCEAUX)for(const pc of[0,20,100]){const c=new OfflineAudioContext(1,44100*18,44100),g=c.createGain();g.gain.value=.6;g.connect(c.destination);const m=MORCEAUX[nom];for(let n=0;n<64;n++)Musique.croche(c,g,m,n,n*30/m.tempo,pc);const d=(await c.startRendering()).getChannelData(0);let max=0,s=0;for(const v of d){max=Math.max(max,Math.abs(v));s+=v*v}o.push([pc,+max.toFixed(2),+Math.sqrt(s/d.length).toFixed(3)])}
  return{o,mesures:Object.values(MORCEAUX).every(m=>m.accords.length==m.melodie.length&&m.melodie.every(l=>l.length==8))}});
 dit('musique sans saturation',r.mesures&&r.o.every(x=>x[1]<.9&&x[2]>.01),JSON.stringify(r.o));
 await p.evaluate(()=>lance(null,ORDRE[0]));await p.waitForTimeout(900);dit('musique lancée',await p.evaluate(()=>Musique.pas>1));await p.click('#zik');const a=await p.evaluate(()=>Musique.pas);await p.waitForTimeout(500);dit('musique coupée',await p.evaluate(a=>Musique.pas<=a+1&&son&&sauve.musique===false,a));await p.close()};
const signatures=async()=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[0]));await p.evaluate(()=>{ennemis=[];cam.x=75*T;h.x=80*T;h.y=10*T;colore(79*T,7*T,230,'gerbe');changeHeros();h.x=84*T;h.change=0;tire();setTimeout(()=>{h.x=90*T;frappe()},650)});await p.waitForTimeout(900);if(shots)await p.screenshot({path:shots+'/signatures.png'});await p.close()};
const confiseries=async()=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[1]));
 const r=await p.evaluate(()=>{const o={},morts=[],av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}},prend=q=>{for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}};
  let avant=0,bloque=0,mx=0;prend('ninja');const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};const ou=[];
  for(let f=0;f<60*150&&!finT;f++){h.inv=1;if(h.mort&&!avant)morts.push(+(h.x/T).toFixed(1));avant=h.mort;const x=h.x/T;
   const tunnel=x>50&&x<67&&h.y>12*T;if(x>78&&x<93&&h.y>10*T){if(h.qui!='artificier'&&h.sol)prend('artificier');if(x>80&&map[13][85]==3){h.fus=3;tire()}}else if(h.qui!='ninja'&&!h.mort)prend('ninja');
   K.d=x>80&&x<84&&map[13][85]==3?0:1;const mur=!tunnel&&[10,60].some(y=>solide(h.x+h.def.l+21,h.y-y));
   if(h.sol&&(mur||vide(Math.floor((h.x+24)/T)))){K.s=0;appui('s')}else if(!h.sol&&h.vy>90&&(h.accroche||h.air&&(mur||vide(Math.floor(h.x/T))))){K.s=0;appui('s')}
   pas(1/60);if(f%300==0)ou.push(+(h.x/T).toFixed(0))}
  o.parcours=!!finT;o.info={morts,x:+(h.x/T).toFixed(1),y:+(h.y/T).toFixed(1),s:+temps.toFixed(0),pc:pourcent(),secrets:secretsVus.length,ou};
  const met=(x,y,q)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.mal=h.mort=0;h.sol=true;K.d=K.g=K.s=0;prend(q)};
  return o});dit('parcours confiseries',r.parcours,JSON.stringify(r.info));await p.close();
 const g=await ouvre();await g.evaluate(()=>lance(null,ORDRE[1]));
 const s=await g.evaluate(()=>{const o={},av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}},prend=q=>{for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}};ennemis=[];
  for(const q of EQUIPE){prend(q);for(const tenu of[0,1]){h.x=21.9*T;h.y=15*T;h.vx=0;h.vy=100;h.sol=false;K.s=tenu;h.buf=0;let m=99;av(70,()=>m=Math.min(m,h.y/T));o['gelée '+q+(tenu?' tenu':'')]=16-m}}
  K.s=0;prend('artificier');h.x=51.8*T;h.y=14*T;h.vy=0;h.sol=true;K.d=1;av(60);o.lutinBloque=h.x<53*T;K.d=0;
  for(const k of['bonbon','macaron','guimauve']){const e=nouvelEnnemi(99,k,h.x-80,[40,52,14]);ennemis=[e];toucheEnnemi(e,2);if(!libres.some(l=>l.k==k))o.rate=k}return o});
 dit('gelée et créatures',s['gelée artificier tenu']>6&&s['gelée artificier']>4&&s.lutinBloque&&!s.rate,JSON.stringify(s));
 const vue=async(n,x,y,c,q)=>{await g.evaluate(([x,y,c,q])=>{commence('confiseries');annonceT=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}h.x=x*T;h.y=y*T;h.inv=30;temps=1;cam.x=h.x+70-VW/2;cam.y=clamp(h.y-VH*.62,-300,H*T-VH);if(c)for(const t of c)colore(t[0]*T,t[1]*T,t[2],t[3]||'rond');if(c?.length>1){const e=ennemis.filter(e=>Math.abs(e.x-h.x)<500);e.slice(0,2).forEach(libere)}},[x,y,c,q]);await g.waitForTimeout(700);if(shots)await g.screenshot({path:shots+'/c_'+n+'.png'})};
 await vue('depart',12,17,null,'ninja');await vue('couleurs',46,14,[[46,8,1400],[46,12,1400]],'ninja');await vue('fissure',80,14,[[80,10,500,'gerbe']],'artificier');await vue('gelees',108,12,[[110,10,900],[116,12,600]],'ninja');await vue('haut',142,2,[[142,2,700],[146,4,700]],'ninja');await vue('descente',156,6,[[156,8,900],[160,8,600]],'artificier');
 await g.close();const {devices}=require('playwright');const m=await ouvre(devices['iPhone 13']);dit('titre visible sur téléphone',await m.evaluate(()=>{const e=$('ecran'),b=document.querySelector('#menu button:last-child').getBoundingClientRect();return b.bottom<=innerHeight&&b.right<=innerWidth}));if(shots)await m.screenshot({path:shots+'/m_titre.png'});await m.evaluate(()=>lance(null,'confiseries'));await m.evaluate(()=>{colore(6*T,12*T,900);ennemis[0].x=9*T});await m.waitForTimeout(4000);if(shots)await m.screenshot({path:shots+'/m_jeu.png'});await m.close()};
const cavernes=async()=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[2]));
 const r=await p.evaluate(()=>{const morts=[],ou=[],prend=q=>{for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}};let avant=0,eau=0,bv=3;
  const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y)&&at(x,y)<7)return false;return true},lac=x=>{for(let y=Math.floor(h.y/T);y<H;y++){if(at(x,y)==7)return true;if(at(x,y))return false}return false};
  for(let f=0;f<60*170&&!finT;f++){h.vie=3;h.fus=3;if(h.mort&&!avant)morts.push(+(h.x/T).toFixed(1));avant=h.mort;h.inv=1;const x=h.x/T;let D=1;
   const cas=at(44,14),q=x>20&&x<31.6||x>83&&x<103.6||x>38&&x<44&&cas==6?'neige':x>38&&x<44&&cas==3?'artificier':'ninja';if(h.qui!=q&&h.sol&&!h.mort)prend(q);
   if(h.qui=='neige')tire();if(h.qui=='artificier'&&x>40)tire();
   if(h.qui=='neige'&&lac(Math.floor((h.x+30)/T)))D=0;if(x>41&&x<44&&cas)D=0;K.d=D;
   const tunnel=x>116&&x<131&&h.y>11*T,mur=!tunnel&&!(x>174&&x<179)&&h.qui=='ninja'&&[10,60].some(y=>solide(h.x+h.def.l+21,h.y-y));
   if(h.sol&&(mur||D&&vide(Math.floor((h.x+24)/T))&&!lac(Math.floor((h.x+24)/T)))){K.s=0;appui('s')}else if(!h.sol&&h.vy>90&&h.qui=='ninja'&&(h.accroche||h.air&&(mur||vide(Math.floor(h.x/T))))){K.s=0;appui('s')}
   pas(1/60);if(f%300==0)ou.push(+x.toFixed(0))}
  return{fini:!!finT,morts,x:+(h.x/T).toFixed(1),y:+(h.y/T).toFixed(1),qui:h.qui,s:+temps.toFixed(0),pc:pourcent(),secrets:secretsVus.length,ou}});
 dit('parcours cavernes',r.fini,JSON.stringify(r));await p.close();
 const g=await ouvre();await g.evaluate(()=>lance(null,ORDRE[2]));
 const s=await g.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)},met=(x,y,q)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.mal=h.att=h.tir=h.change=h.inv=0;h.pilon=false;h.d=1;h.vie=3;K.d=K.g=K.s=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}};const st=stalactites;stalactites=[];ennemis=[];
  met(22,15,'neige');av(5);tire();av(50);o.gele=at(23,15)==5&&at(26,15)==5;av(60*10);o.fond=at(23,15)==7;
  met(21,15,'artificier');av(5);h.x=25*T;h.y=14*T;h.sol=false;av(60);o.bain=h.vie==2&&h.x<22*T&&!h.mort;
  met(41,15,'artificier');tire();av(60);o.cascadeResiste=at(44,14)==6;met(41,15,'neige');tire();av(60);o.cascadeGelee=at(44,14)==3&&at(44,5)==3;met(41,15,'artificier');h.fus=3;tire();av(60);o.cascadeCassee=!at(44,14)&&!at(44,5);
  const e=nouvelEnnemi(99,'golem',38*T,[31,43,15]);met(35,15,'neige');ennemis=[e];tire();av(40);o.fige=e.gel>0;const x0=e.x;met(38,12.5,'ninja');h.x=e.x;h.sol=false;av(60);o.marche=h.sol&&h.fige&&h.y<e.y-60&&e.x==x0;met(e.x/T-1.4,15,'ninja');frappe();av(15);o.libere=!ennemis.length;
  const c=nouvelEnnemi(98,'crabe',36.5*T,[31,43,15]);c.t=2;ennemis=[c];met(36,13,'neige');h.sol=false;h.coy=0;h.buf=.13;av(40);o.pilon=!ennemis.length&&h.sol;
  const arret=q=>{met(133,12,q);h.vx=250;av(20);return h.x-133*T};o.glisse=arret('artificier')>arret('neige')+30;
  stalactites=st;met(13.4,15,'ninja');av(140);o.stalactite=h.vie==2;return o});
 dit('règles de la glace',Object.values(s).every(v=>v===true),JSON.stringify(s));
 const vue=async(n,x,y,c,q,fn)=>{await g.evaluate(([x,y,c,q,fn])=>{commence('cavernes');annonceT=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}h.x=x*T;h.y=y*T;h.inv=0;h.vie=3;temps=1;cam.x=h.x+70-VW/2;cam.y=clamp(h.y-VH*.62,-300,H*T-VH);for(const t of c)colore(t[0]*T,t[1]*T,t[2],t[3]||'flocon');if(fn)eval(fn)},[x,y,c,q,fn]);await g.waitForTimeout(n=='vie'?5000:480);if(shots)await g.screenshot({path:shots+'/g_'+n+'.png'})};
 await vue('depart',7,15,[],'neige');await vue('lac',84,12,[[88,10,700]],'neige','h.x=84.5*T;tire()');await vue('cascade',41,15,[[41,12,500]],'neige','ennemis=[]');await vue('fige',55,13,[[56,9,800]],'ninja',"ennemis.forEach(e=>{if(e.x>50*T&&e.x<60*T)fige(e)})");await vue('vie',136,12,[[138,9,1100]],'neige','ennemis.forEach(e=>e.x>146*T||e.x<120*T||libere(e))');await vue('fin',186,12,[[188,9,1100]],'artificier','h.x=188*T');
 await g.waitForTimeout(1500);if(shots)await g.screenshot({path:shots+'/g_fin.png'});
 await g.evaluate(()=>{const c=document.createElement('canvas');c.id='bande';c.width=1090;c.height=210;c.style.cssText='position:fixed;left:0;top:0;z-index:99;background:#096';const x=c.getContext('2d'),A=HEROS.neige.anims;[...A.course,...A.marche].forEach((n,i)=>{x.save();x.translate(60+i*118,180);x.scale(1.4,1.4);dessineHeros(x,HEROS.neige,n);x.restore()});document.body.append(c)});if(shots)await g.locator('#bande').screenshot({path:shots+'/g_bande.png'});await g.close()};
const etincelles=async()=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[0]));
 const s=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)},met=(x,y)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.mal=h.inv=h.mort=h.att=h.tir=0;h.vie=3;h.fus=3};K.d=K.g=0;const tous=ennemis;ennemis=[];
  met(85.5,8);h.sol=false;h.coy=0;K.s=1;h.buf=0;let m=99;for(let i=0;i<70;i++){pas(1/60);m=Math.min(m,h.y/T)}o.ressort=m<3;K.s=0;met(88.5,3);av(20);o.coffre=secretsVus.includes(2)&&score>=5;
  const b=nouvelEnnemi(99,'bombe',80*T,[75,95,10]);ennemis=[b];met(81,10);av(98);o.explose=h.vie==2&&b.absent>0;met(90,10);av(260);o.revient=!(b.absent>0)&&b.y==10*T;met(b.x/T-1.2,10);h.d=1;frappe();av(15);o.bouquet=!ennemis.length&&sauves.includes(99);
  const l=machines.find(m=>m.n=='lampe'&&!m.a);o.eteinte=!!l;colore(l.x,l.y-20,100);av(40);o.allumee=l.a==1;
  for(const k of['flamme','scarabee','fusee','automate','lave']){const e=nouvelEnnemi(98,k,80*T,[75,95,10]);ennemis=[e];met(92,10);av(300);if(!Number.isFinite(e.x+e.y)||e.x<75*T||e.x>96*T)o['bouge '+k]=false;toucheEnnemi(e,3);if(ennemis.some(e=>!e.mort))o['libere '+k]=false}
  return o});dit('règles des Étincelles',Object.values(s).every(v=>v===true),JSON.stringify(s));
 const vue=async(n,x,y,c,q,fn)=>{await p.evaluate(([x,y,c,q,fn])=>{commence('village');annonceT=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}h.x=x*T;h.y=y*T;h.inv=0;h.vie=3;temps=1;cam.x=clamp(h.x+70-VW/2,0,W*T-VW);cam.y=clamp(h.y-VH*.62,-300,H*T-VH);for(const t of c)colore(t[0]*T,t[1]*T,t[2],'gerbe');if(fn)eval(fn)},[x,y,c,q,fn]);await p.waitForTimeout(700);if(shots)await p.screenshot({path:shots+'/e_'+n+'.png'})};
 await vue('depart',6,11,[],'artificier');await vue('milieu',58,11,[[58,8,520]],'artificier');await vue('ressort',84,10,[[86,5,1100]],'ninja');await vue('mobile',120,10,[[122,7,900]],'neige');await vue('lave',144.5,11,[[145,8,1100]],'artificier');await vue('fin',165,10,[[164,7,1100]],'ninja');await p.close()};
const ecrans=async()=>{const p=await ouvre();if(shots)await p.screenshot({path:shots+'/x_titre.png'});dit('menu',await p.isVisible('#menu')&&await p.isHidden('#panneau')&&await p.isHidden('#pause'));
 await p.click('[data-page=carte]');dit('royaumes à débloquer',await p.evaluate(()=>[...document.querySelectorAll('[data-niveau]')].map(b=>b.disabled).join())=='false,true,true,true,true,true,true');await p.click('[data-niveau=village]');await p.click('#intro button');await p.evaluate(()=>quitteEcole());
 dit('départ depuis la carte',await p.evaluate(()=>etat=='jeu'&&N.id=='village1'));await p.waitForTimeout(300);await p.keyboard.press('Escape');const x=await p.evaluate(()=>temps);await p.waitForTimeout(300);if(shots)await p.screenshot({path:shots+'/x_pause.png'});dit('pause',await p.evaluate(x=>etat=='pause'&&temps==x,x));await p.click('[data-page=heros]');await p.click('#retour');await p.click('#suite');dit('reprendre',await p.evaluate(()=>etat=='jeu'));
 // ancienne sauvegarde, sans bourse ni créatures
 await p.evaluate(()=>localStorage.setItem(CLE,'{"v":1,"appris":true,"son":true,"niveaux":{"village":{"fini":true,"meilleur":80,"restauration":88},"confiseries":{"fini":true,"meilleur":70,"restauration":40}}}'));await p.reload();await p.waitForTimeout(500);
 dit('bourse retrouvée',await p.evaluate(()=>sauve.bourse==150&&sauve.creatures.length==9&&ouvert('cavernes')));await p.click('[data-page=heros]');if(shots)await p.screenshot({path:shots+'/x_heros.png'});
 await p.click('[data-achat=coeur]');await p.click('[data-achat=poudre]');dit('achats',await p.evaluate(()=>sauve.bourse==10&&document.querySelector('[data-achat=aimant]').disabled&&JSON.parse(localStorage.getItem(CLE)).ameliorations.length==2));
 await p.click('#retour');await p.click('[data-page=galerie]');await p.waitForTimeout(400);dit('galerie',await p.evaluate(()=>document.querySelectorAll('.oeuvre img').length==2&&[...document.querySelectorAll('.oeuvre img')].every(i=>i.naturalWidth==480)));if(shots)await p.screenshot({path:shots+'/x_galerie.png'});
 await p.evaluate(()=>$('contenu').scrollTop=9999);await p.waitForTimeout(200);if(shots)await p.screenshot({path:shots+'/x_betes.png'});await p.click('#retour');await p.click('[data-page=carte]');if(shots)await p.screenshot({path:shots+'/x_carte.png'});await p.click('[data-niveau=cavernes]');
 const r=await p.evaluate(()=>{const o={vie:h.vie==4&&h.fus==5},av=n=>{for(let i=0;i<n;i++)pas(1/60)};ennemis=[];stalactites=[];sauve.ameliorations.push('aimant','acier','givre');h.x=7*T;const e={n:900,x:h.x+130,y:h.y-40};etinc=[e];av(30);o.aimant=pris.includes(900);h.x=22*T;h.y=15*T;rejoint('neige');prepareRencontre();while(h.qui!='neige'){h.change=0;changeHeros()}tire();av(50);av(700);o.givre=at(23,15)==5;score=30;const b=sauve.bourse;h.x=N.fin*T;h.y=solEn(N.fin)*T;av(2);o.gain=sauve.bourse==b+30&&sauve.niveaux.cavernes1.reste.secrets==4&&sauve.niveaux.cavernes1.reste.pour.join()=='gardien';return o});dit('améliorations',Object.values(r).every(v=>v),JSON.stringify(r));await p.close();
 const {devices}=require('playwright');for(const[n,d]of[['tel',devices['iPhone 13']],['paysage',devices['iPhone 13 landscape']]]){const m=await ouvre(d);await m.evaluate(()=>{sauve.niveaux={village:{fini:true,restauration:88,meilleur:80,reste:{secrets:1,etincelles:6,creatures:2,couleurs:true}}};sauve.bourse=120});await m.evaluate(()=>{sauve.gardien=true;rejoint();sauve.creatures.push('ronce','papillon')});for(const q of['carte','heros','galerie']){await m.evaluate(q=>ouvre(q),q);await m.waitForTimeout(250);dit('largeur '+n+' '+q,await m.evaluate(()=>$('contenu').scrollWidth<=innerWidth));if(shots)await m.screenshot({path:shots+'/x_'+n+'_'+q+'.png'})}await m.close()}};
const foret=async()=>{const p=await ouvre();
 const r=await p.evaluate(()=>{const o={},av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}},prend=q=>{for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}};
  // le chemin
  lance(null,'foret5');K.d=1;const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};
  for(let f=0;f<60*40&&boss.etat=='dort';f++){h.inv=1;const mur=solide(h.x+h.def.l+21,h.y-10);if(h.sol&&(mur||vide(Math.floor((h.x+24)/T)))){K.s=0;appui('s')}else if(!h.sol&&h.vy>90&&h.air&&(mur||vide(Math.floor(h.x/T)))){K.s=0;appui('s')}pas(1/60)}
  o.chemin=boss.etat=='eveil'&&cp==38;K.d=0;
  // un joueur simple contre le boss, avec chaque héros : il approche, frappe et saute les dangers
  o.combats=[];for(const q of['artificier','ninja','neige'])for(let essai=0;essai<4;essai++){sauve.gardien=false;commence('foret5',{id:'foret5',cp:38,score:0,pris:[],sauves:[],qui:q,monde:null});etat='jeu';prend(q);let morts=0,m0=0,t=0,touches=0,v0=h.vie;const actes=new Set;
   for(;t<60*240&&boss.etat!='libere';t++){if(h.mort&&!m0)morts++;m0=h.mort;if(h.vie<v0)touches++;v0=h.vie;actes.add(boss.act);const dx=boss.x-h.x,loin=Math.abs(dx),d=Math.sign(dx);
    const peril=dangers.some(e=>(e.k=='onde'||e.k=='orbe')&&Math.abs(e.x-h.x)<95&&Math.abs(e.y-h.y)<100)||dangers.some(e=>e.k=='cristal'&&Math.abs(e.x-h.x)<60&&e.T-e.t>.3);
    const recule=boss.etat=='combat'&&(boss.act=='griffe'&&loin<240||boss.act=='choc'&&loin<130||boss.act!='etourdi'&&loin<100);
    let v=boss.etat=='dort'?1:recule?-d:loin>120?d:0;if(peril&&dangers.some(e=>e.k=='cristal'))v=v||1;K.d=v>0;K.g=v<0;
    if(peril&&h.sol&&t%7==0){K.s=0;appui('s')}if(!recule&&loin<150&&t%14==0){if(!v)h.d=d;frappe()}else if(loin>150&&t%40==0){tire()}
    pas(1/60);if(!Number.isFinite(boss.x+h.x))throw Error('position')}
   K.d=K.g=0;o.combats.push([q,Math.round(t/60),morts,touches,boss.etat=='libere',actes.size])}
  o.gagne=o.combats.every(c=>c[4]);
  // libération, dialogue, équipe
  o.equipe=EQUIPE.length==4&&JSON.parse(localStorage.getItem(CLE)).gardien;av(240);o.ami=boss.etat=='ami'&&boss.mots==MERCI;h.x=boss.x-150;av(60*17);o.parle=boss.mot==4;
  // pouvoirs du gardien
  ennemis=[];prend('gardien');o.devient=h.qui=='gardien';const met=(x,y)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.tir=h.att=h.mal=0;h.d=1};
  met(14,11);tire();const m=mobiles.find(m=>m.pont);o.pontPlat=!!m&&Math.abs(m.y-11*T)<2;met(62,11);h.tir=0;tire();o.unSeul=mobiles.filter(m=>m.pont).length==1;o.marche=Math.abs(mobiles[0].y-(11*T-74))<2;h.x+=118;h.y=8*T;h.sol=false;av(40);o.porte=!!h.mob;av(400);o.fond=!mobiles.length;
  const chute=pl=>{met(64,3);h.sol=false;h.coy=0;h.air=true;if(pl){K.s=0;appui('s')}let n=0;while(!h.sol&&n++<600)pas(1/60);K.s=0;return n};const a=chute(0),b=chute(1);o.plane=b>a*2;
  // les nouvelles créatures : le champignon propulse, le hérisson se libère
  commence('foret5');etat='jeu';const ch=ennemis.find(e=>e.k=='champignon'),he=ennemis.find(e=>e.k=='herisson');o.betes=!!ch&&!!he&&!!ENNEMIS.herisson&&!!NOMS_CREATURES.champignon;ennemis=[ch];h.x=ch.x;h.y=ch.y-75;h.vy=300;h.sol=false;h.inv=0;for(let i=0;i<20&&h.vy>=0;i++)pas(1/60);o.rebond=h.vy<-800&&sauves.includes(ch.n);ennemis=[he];toucheEnnemi(he,1);o.herisson=sauve.creatures.includes('herisson');av(200);
  // il attend dans la forêt, et accepte de s'entraîner
  prend('ninja');commence('foret5');etat='jeu';o.revient=boss.etat=='ami';met(54,11);h.x=boss.x-60;prend('ninja');h.att=0;frappe();av(12);o.entraine=boss.etat=='eveil';h.x=30*T;h.y=9*T;boss.pv=0;libereBoss();av(240);o.amiEncore=boss.etat=='ami';
  h.x=N.fin*T;h.y=11*T;av(5);o.fini=!!finT&&sauve.niveaux.foret.fini;return o});
 const c=r.combats;delete r.combats;dit('boss',Object.values(r).every(v=>v),JSON.stringify(r)+' combats (héros, secondes, chutes, coups reçus) '+JSON.stringify(c));await p.close();
 if(!shots)return;const {devices}=require('playwright');for(const[n,d]of[['o',null],['t',devices['iPhone 13']]]){const g=await ouvre(d);
  const vue=async(nom,fn,ms=300)=>{await g.evaluate(fn=>{fermePanneau();sauve.gardien=false;commence('foret5');etat='jeu';$('ecran').hidden=true;annonceT=0;ennemis=[];h.x=48*T;h.y=11*T;h.vie=3;h.inv=99;boss.etat='combat';boss.fin=99;boss.x=54*T;boss.act='attente';eval(fn);cam.x=clamp(viseBoss(h.x+70)-VW/2,0,W*T-VW);cam.y=clamp(h.y-VH*.62,-300,H*T-VH)},fn);await g.waitForTimeout(ms);await g.screenshot({path:shots+'/f_'+n+'_'+nom+'.png'})};
  await vue('chemin',"commence('foret5');h.x=11*T;colore(9*T,9*T,300)");await vue('griffe',"h.x=51*T;boss.act='griffe';boss.t=.5;boss.fin=1.15",170);await vue('boule',"boss.pv=20;colore(50*T,8*T,500);acte(boss,'boule')",900);await vue('racines',"boss.pv=10;colore(50*T,8*T,700);h.x=50*T;acte(boss,'racines')",1750);await vue('epines',"boss.pv=10;colore(50*T,8*T,700);acte(boss,'epines')",2000);await vue('choc',"boss.pv=10;acte(boss,'choc')",1100);
  await vue('libere',"h.x=50*T;libereBoss()",2300);await vue('ami',"h.x=51*T;libereBoss();boss.t=3.4;feux=[];score=0",3600);await vue('pont',"rejoint();for(let i=0;i<9&&h.qui!='gardien';i++){h.change=0;changeHeros()}h.x=13.6*T;colore(15*T,9*T,700);tire()",400);await g.close()}};
const etape5=async()=>{const p=await ouvre();
 const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)},prend=q=>{for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}},met=(x,y)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.tir=h.att=h.mal=h.mort=0;h.d=1;h.inv=9};
  // conversations : seulement si tous sont là, une seule fois
  lance(null,'foret1');ennemis=[];annonceT=0;met(5.5,12);av(5);o.pasSansGardien=!parle;met(58.5,12);av(5);o.parle=!!parle&&parle.dit.length==3;av(60*14);o.finParle=!parle;lance(null,'foret1');annonceT=0;met(58.5,12);av(5);o.uneFois=!parle;
  sauve.gardien=true;rejoint();lance(null,'foret1');annonceT=0;met(5.5,12);av(5);o.aQuatre=parle?.dit.length==4;
  // graines : au bon endroit, seulement pour le Gardien, et gardées dans la partie
  o.graines=['village','confiseries','cavernes'].map(id=>{lance(null,id);ennemis=[];stalactites=[];const i=N.secrets.findIndex(s=>s[4]),[a,,,d]=N.secrets[i],sol=d+1;if(solEn(a)!=sol||at(a,d)||at(a,sol)!=1)return'mal posée';
   met(a+.5,sol);av(3);if(secretsVus.includes(i))return'trop facile';prend('ninja');met(a-1.4,sol);tire();av(60);if(secretsVus.includes(i))return'ninja';prend('gardien');met(a-1.4,sol);av(2);h.tir=0;tire();if(!secretsVus.includes(i)||mobiles.some(m=>m.pont))return'pas réveillée';
   const n=score;h.tir=0;tire();if(!mobiles.some(m=>m.pont))return'pont ensuite';const m=plieRestauration();commence(id,{id,cp:N.drapeaux[0],score:0,pris:[],sauves:[],qui:'gardien',monde:m});return secretsVus.includes(i)&&sauve.graines.includes(id)}).join();
  // améliorations du Gardien
  const essai=()=>{lance(null,'foret5');ennemis=[];prend('gardien');met(14,11);tire();const m=mobiles.find(m=>m.pont),w=m.w;let n=0;while(mobiles.includes(m)&&n++<900)av(1);met(64,3);h.sol=false;h.coy=0;h.air=true;K.s=0;appui('s');let c=0;while(!h.sol&&c++<900)pas(1/60);K.s=0;return[w,n,c]};
  const a=essai();sauve.ameliorations.push('racines','feuillage');const b=essai();o.mieux=b.every((v,i)=>v>a[i]*1.25);o.mesures=[a,b].join(' | ');
  // 100 % : fêté une seule fois
  sauve.niveaux={village:{fini:true,restauration:100,meilleur:80,reste:{secrets:0,etincelles:0,creatures:0,couleurs:false}}};sauve.bourse=7;sauve.fetes=[];ouvre('carte');o.fete=sauve.bourse==107&&$('bourse').textContent=='107'&&!!document.querySelector('.fete .etoile');ouvre('carte');o.feteUneFois=sauve.bourse==107&&!document.querySelector('.fete')&&!!document.querySelector('.parfait .etoile');
  o.fiches=Object.keys(ENNEMIS).every(k=>NOMS_CREATURES[k]&&['caractere','habitudes','anecdote'].every(c=>FICHES_CREATURES[k]?.[c]));return o});
 dit('étape 5',r.graines=='true,true,true'&&Object.values(r).every(v=>v),JSON.stringify(r));await p.close();
 const {devices}=require('playwright');for(const[n,d]of[['o',null],['t',devices['iPhone 13']]]){const m=await ouvre(d);
  await m.evaluate(()=>{sauve.gardien=true;rejoint();sauve.creatures=Object.keys(ENNEMIS).slice(0,-1);sauve.niveaux={village:{fini:true,restauration:100,meilleur:80},confiseries:{fini:true,restauration:70,meilleur:60}}});
  await m.click('[data-page=carte]');await m.waitForTimeout(1700);if(shots)await m.screenshot({path:shots+'/5_'+n+'_carte.png'});await m.click('#retour');await m.click('[data-page=galerie]');await m.click('[data-fiche=champignon]');await m.click('#coucou');await m.waitForTimeout(200);if(shots)await m.screenshot({path:shots+'/5_'+n+'_fiche.png'});
  const large=await m.evaluate(()=>$('contenu').scrollWidth<=innerWidth&&$('ptitre').textContent=='Champignon marcheur');await m.click('#retour');const la=await m.evaluate(()=>page=='galerie'&&$('contenu').scrollTop>0);await m.click('#retour');dit('fiche '+n,large&&la&&await m.evaluate(()=>page==null&&etat=='titre'));
  await m.evaluate(()=>{lance(null,'village');annonceT=0;ennemis=[];h.x=85*T;h.y=10*T;cam.x=h.x-VW/2;cam.y=h.y-VH*.62;colore(85*T,8*T,500)});await m.waitForTimeout(900);await m.evaluate(()=>{h.x=79*T;cam.x=h.x-VW/2;parle=null;sauve.dialogues=[]});await m.waitForTimeout(600);if(shots)await m.screenshot({path:shots+'/5_'+n+'_parle.png'});
  await m.evaluate(()=>{parle=null;for(let i=0;i<9&&h.qui!='gardien';i++){h.change=0;changeHeros()}h.x=84.6*T;cam.x=h.x-VW/2;h.d=1;h.tir=0;tire()});await m.waitForTimeout(220);if(shots)await m.screenshot({path:shots+'/5_'+n+'_eveil.png'});await m.close()}};
const rencontres=async()=>{const p=await ouvre({neuf:true});
 const joue=(id,q,depart)=>p.evaluate(([id,q,depart])=>{ // un robot sans pouvoir particulier avance du départ jusqu'à la prison
   lance(depart||null,id);const seul=EQUIPE.join();let morts=0,av=0;for(let f=0;f<60*70&&!(prison.vu&&h.sol&&h.x>limite(h.def.l)-3);f++){if(h.mort&&!av)morts++;av=h.mort;h.inv=1;K.d=1;const mur=[10,60].some(y=>solide(h.x+h.def.l+21,h.y-y)),vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};
     if(h.sol&&(mur||vide(Math.floor((h.x+24)/T)))){K.s=0;appui('s')}else if(!h.sol&&h.vy>90&&h.air&&(h.fus>0||h.qui!='artificier')&&(mur||vide(Math.floor(h.x/T)))){K.s=0;appui('s')}pas(1/60)}
   K.d=0;const o={seul,vu:prison.vu,x:h.x/T,morts};for(let i=0;i<240;i++)pas(1/60);K.d=1;for(let i=0;i<120;i++){if(i%30==0){K.s=0;appui('s')}pas(1/60)}K.d=K.s=0;for(let i=0;i<60;i++)pas(1/60);o.bloque=h.x<prison.x;ennemis=[];h.mort=h.mal=h.vx=h.vy=0;h.vie=3;h.x=limite(h.def.l)-4;h.y=prison.y;h.sol=true;h.d=1;pas(1/60);return o},[id,q,depart]);
 const suite=async(q,n)=>{const a=await p.evaluate(()=>{const o={};for(let k=0;k<2;k++){frappe();for(let i=0;i<30;i++)pas(1/60)}o.deux=prison.coups==2&&!scene;return o});await p.waitForTimeout(250);if(shots)await p.screenshot({path:shots+'/renc_'+n+'1.png'});
  Object.assign(a,await p.evaluate(q=>{if(q=='ninja'){h.fus=3;tire()}else frappe();for(let i=0;i<40&&!scene;i++)pas(1/60);const o={scene:!!scene,garde:JSON.parse(localStorage.getItem(CLE)).heros.includes(q)};changeHeros();o.verrou=h.qui!=q;for(let i=0;i<165&&scene;i++)pas(1/60);return o},q));if(shots)await p.screenshot({path:shots+'/renc_'+n+'2.png'});
  a.ecran=await p.evaluate(()=>{for(let i=0;i<60*30&&!page;i++)pas(1/60);return page=='nouveau'&&etat=='pause'});await p.waitForTimeout(300);if(shots)await p.screenshot({path:shots+'/renc_'+n+'3.png'});await p.click('[data-suite]');a.joue=await p.evaluate(q=>h.qui==q&&etat=='jeu'&&!prison&&!scene&&!!lecon&&!page,q);await p.waitForTimeout(500);if(shots)await p.screenshot({path:shots+'/renc_'+n+'4.png'});return a};
 dit('partie neuve',await p.evaluate(()=>EQUIPE.join()=='artificier'&&document.body.classList.contains('seul'))&&await p.isHidden('#qui'));
 await p.click('[data-page=heros]');dit('silhouettes',await p.evaluate(()=>document.querySelectorAll('.mystere').length==5));await p.waitForTimeout(200);if(shots)await p.screenshot({path:shots+'/renc_menu.png'});await p.click('#retour');
 const c=await joue('confiseries','ninja');dit('jusqu’au ninja',c.seul=='artificier'&&c.vu&&c.bloque&&!c.morts,JSON.stringify(c));const s=await suite('ninja','n');dit('ninja libéré',Object.values(s).every(v=>v),JSON.stringify(s));
 dit('leçons du ninja',await p.evaluate(()=>{const av=n=>{for(let i=0;i<n;i++)pas(1/60)};av(20);appui('s');av(12);K.s=0;appui('s');av(3);K.s=0;const a=lecon.faits.includes(0);av(60);tire();av(3);const b=lecon.faits.includes(1);h.x=52*T;K.d=1;appui('s');av(50);K.s=0;const c=lecon.faits.includes(2);h.y=14*T;h.x=52.2*T;h.vy=0;av(60);K.d=0;const d=lecon.faits.includes(3);av(200);return a&&b&&c&&d&&!lecon}));
 const v=await joue('cavernes','neige');dit('jusqu’au bonhomme de neige',v.seul=='artificier,ninja'&&v.vu&&v.bloque&&!v.morts,JSON.stringify(v));const w=await suite('neige','b');dit('bonhomme de neige libéré',Object.values(w).every(v=>v),JSON.stringify(w));
 dit('leçons du bonhomme de neige',await p.evaluate(()=>{const av=n=>{for(let i=0;i<n;i++)pas(1/60)};h.x=21.5*T;av(20);tire();av(60);const a=lecon.faits.includes(0);frappe();av(3);const b=lecon.faits.includes(1);av(40);appui('s');av(14);K.s=0;appui('s');av(3);K.s=0;const c=lecon.faits.includes(2);av(200);return a&&b&&c&&!lecon}));
 await p.reload();await p.waitForTimeout(300);dit('équipe gardée',await p.evaluate(()=>EQUIPE.join()=='artificier,ninja,neige'&&(commence('confiseries'),!prison)));
 // anciennes sauvegardes : chacun garde les héros des royaumes déjà passés, et la partie en cours n'est jamais perdue
 const f={fini:true,restauration:50},cas=[[{niveaux:{village:f}},'artificier'],[{niveaux:{village:f,confiseries:f}},'artificier,ninja'],[{niveaux:{village:f,confiseries:f,cavernes:f}},'artificier,ninja,neige'],[{gardien:true,niveaux:{}},'artificier,ninja,neige,gardien'],
  [{partie:{id:'village',cp:52,score:1,pris:[],sauves:[],qui:'neige'}},'artificier',52],[{niveaux:{village:f},partie:{id:'confiseries',cp:94,score:1,pris:[],sauves:[],qui:'neige'}},'artificier,ninja',94],[{niveaux:{village:f,confiseries:f},partie:{id:'cavernes',cp:33,score:1,pris:[],sauves:[],qui:'neige'}},'artificier,ninja,neige',33],[{ameliorations:['givre'],niveaux:{village:f}},'artificier,neige']];
 for(const[d,e,cpv]of cas){await p.evaluate(d=>localStorage.setItem(CLE,JSON.stringify({v:1,...d})),d);await p.reload();await p.waitForTimeout(150);const r=await p.evaluate(()=>[EQUIPE.join(),repriseValide(sauve.partie)?(lance(sauve.partie),cp):0]);dit('ancienne sauvegarde → '+e,r[0]==e&&r[1]==(cpv||0),JSON.stringify(r))}
 await p.close();const{devices}=require('playwright'),m=await(await b.newContext(devices['iPhone 13'])).newPage();await m.goto(url);await m.waitForTimeout(400);await m.evaluate(()=>{sauve.heros=['ninja'];rejoint('ninja');lance(null,'cavernes');h.x=17.4*T;cam.x=h.x+70-VW/2;ennemis=[];annonceT=0});await m.waitForTimeout(9000);if(shots)await m.screenshot({path:shots+'/renc_t1.png'});
 for(let i=0;i<3;i++){await m.tap('#ba');await m.waitForTimeout(500)}await m.evaluate(()=>{for(let i=0;i<60*30&&!page;i++)pas(1/60)});await m.waitForTimeout(300);if(shots)await m.screenshot({path:shots+'/renc_t2.png'});await m.tap('[data-suite]');await m.waitForTimeout(500);if(shots)await m.screenshot({path:shots+'/renc_t3.png'});dit('rencontre au doigt',await m.evaluate(()=>h.qui=='neige'&&etat=='jeu'));await m.close()};
const vivant=async()=>{const p=await ouvre();
 const r=await p.evaluate(()=>{const o={},av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}};sauve.gardien=true;rejoint();sauve.dialogues=Object.keys(DIALOGUES);sauve.creatures=Object.keys(ENNEMIS);sauve.refuge=Object.keys(ENNEMIS);
  o.listes=[...JEUX,...VISITES].every(([a,b,j])=>FOYERS[a]&&FOYERS[b]&&['course','rebond','ronde','calin'].includes(j)&&(j!='ronde'||ENNEMIS[a].vol))&&JEUX.every(([a,b])=>Math.max(FOYERS[a].de,FOYERS[b].de)<Math.min(FOYERS[a].a,FOYERS[b].a));
  lance(null,'refuge');o.pasDeFete=fetons<=0;
  // chaque jeu commence, dure, et se termine
  for(const[a,b,j]of[...JEUX,...VISITES]){lance(null,'refuge');duos=[];const A=trouve(a),B=trouve(b);A.fait=B.fait='pause';A.x=B.x+90;h.x=B.x;cam.x=h.x-VW/2;const d=joue(A,B,j,B.x);let vu=false;for(let i=0;i<60*40&&!d.fini;i++){pas(1/60);vu=vu||d.pret;if(!Number.isFinite(A.x+A.y+B.x+B.y)||A.y>11*T+1||B.y>11*T+1)throw Error(a+b+j)}if(!vu||!d.fini)o['jeu_'+a+b]=false}
  lance(null,'refuge');let n=0;av(60*60,()=>{n=Math.max(n,duos.length)});o.jouentSeules=n>0;
  // le banc
  lance(null,'refuge');duos=[];for(const r of residents)if(vole(r))r.x=95*T;h.x=75*T+24;av(1);o.panneauBanc=lieuProche()?.nom=='S’asseoir';ami=trouve('macaron');frappe();o.assis=h.assis==75&&document.body.classList.contains('assis');const y=h.y;av(60*3);o.reste=h.y==y&&h.assis==75;o.visite=duos.some(d=>d.visite);h.change=0;changeHeros();o.changeAssis=h.qui=='ninja'&&h.assis==75;av(60*50);o.toujours=h.assis==75;K.d=1;av(20);K.d=0;o.debout=!h.assis&&h.sol&&h.x>75.6*T&&!document.body.classList.contains('assis');
  h.x=140*T;av(60*40);o.rentrees=residents.every(r=>r.fait=='duo'||r.x>=r.f.de*T-13&&r.x<=r.f.a*T+13);
  // la fête : une seule fois par royaume, et à volonté devant le panneau
  sauve.niveaux={village:{fini:true,restauration:100}};lance(null,'refuge');o.fete=fetons>0&&nouvelles[0].includes('Étincelles');av(60*12);o.reunies=residents.every(r=>r.fait=='fete'&&Math.abs(r.x-82*T)<9.5*T);o.fanions=fanions==1;av(60*14);o.finie=fetons<=0&&residents.every(r=>r.fait!='fete');lance(null,'refuge');o.uneFois=fetons<=0;
  for(const r of residents)r.x=140*T;h.x=64*T+24;av(1);frappe();o.rejouer=fetons>0;av(60*5);o.vie=h.vie==vieMax();lance(null,'village');av(30);o.quitte=!h.assis&&!document.body.classList.contains('assis');
  sauve.niveaux={};sauve.creatures=[];lance(null,'refuge');av(300);o.vide=true;return o});
 dit('refuge vivant',Object.values(r).every(v=>v),JSON.stringify(r));await p.close();
 const{devices}=require('playwright');for(const[n,o]of[['o',null],['t',devices['iPhone 13']]]){const m=await ouvre(o);await m.evaluate(()=>{sauve.gardien=true;rejoint();sauve.dialogues=Object.keys(DIALOGUES);sauve.creatures=Object.keys(ENNEMIS);sauve.refuge=Object.keys(ENNEMIS);sauve.niveaux={village:{fini:true,restauration:100}};lance(null,'refuge');h.x=80*T;cam.x=h.x+70-VW/2});await m.waitForTimeout(6500);if(shots)await m.screenshot({path:shots+'/vivant_'+n+'_fete.png'});
  await m.evaluate(()=>{lance(null,'refuge');annonceT=0;nouvelles=[];h.x=75*T;cam.x=h.x+70-VW/2;for(const r of residents)if(r.k!='herisson'&&r.k!='guimauve')r.fait='salut',r.reste=99,r.x=130*T;for(const k of['herisson','guimauve']){trouve(k).fait='pause';trouve(k).reste=60}});await m.waitForTimeout(400);if(shots)await m.screenshot({path:shots+'/vivant_'+n+'_label.png'});
  if(n=='t')await m.tap('#ba');else await m.keyboard.press('KeyX');await m.waitForTimeout(6500);if(shots)await m.screenshot({path:shots+'/vivant_'+n+'_banc.png'});dit('banc '+n,await m.evaluate(()=>h.assis==75&&duos.length==1));await m.close()}};
const refuge=async()=>{const{devices}=require('playwright');for(const[n,o]of[['o',null],['t',devices['iPhone 13']]]){const p=await ouvre(o);
 await p.click('[data-page=carte]');const ferme=await p.evaluate(()=>!$('ile'));await p.click('#retour');
 const r=await p.evaluate(()=>{const o={},av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}};sauve.gardien=true;rejoint();sauve.dialogues=Object.keys(DIALOGUES);sauve.partie={id:'village',cp:52,score:4,pris:[],sauves:[],qui:'ninja',monde:null};const partie=JSON.stringify(sauve.partie);
  sauve.appris=true;sauve.creatures=['flamme','macaron','herisson'];ouvre('carte');document.querySelector('#ile').click();o.ouvert=N.id=='refuge'&&etat=='jeu'&&residents.length==3;o.arrivee=nouvelles.length==1&&sauve.refuge.length==3;o.lumiere=pourcent()==Math.floor(300/Object.keys(FOYERS).length);
  o.foyers=Object.keys(NOMS_CREATURES).every(k=>FOYERS[k])&&Object.values(FOYERS).every(f=>f.de<f.a&&f.a<W);
  sauve.creatures=Object.keys(ENNEMIS);lance(null,'refuge');o.tous=residents.length==28&&pourcent()==100;av(60*60);o.chezEux=residents.every(r=>r.x>=r.f.de*T-9&&r.x<=r.f.a*T+9&&r.y<=11*T+1);o.vivants=new Set(residents.map(r=>r.fait)).size>1;
  const e=residents.find(r=>r.k=='crabe');h.x=e.x-40;const q=h.qui;frappe();o.salut=!!ami&&h.att==0;av(2);o.bouton=!$('connaitre').hidden;const k=ami.k;$('connaitre').click();o.fiche=page=='fiche'&&bete==k&&etat=='pause';$('retour').click();o.revient=N.id=='refuge'&&etat=='jeu'&&page==null&&$('ecran').hidden;
  h.x=30*T;for(const r of residents)r.x=140*T;tire();frappe();av(30);o.sansDanger=h.vie==vieMax()&&!tirs.length&&h.att==0;
  h.x=4*T;K.g=1;av(60);K.g=0;o.porte=page=='carte'&&etat=='pause';$('retour').click();av(5);o.porteRetour=etat=='titre'&&page==null&&!$('ecran').hidden&&!$('menu').hidden&&$('sortir').hidden;lance(null,'refuge');nouvelles=[];
  h.x=254*T;K.d=1;av(60);K.d=0;o.porte2=page=='carte';$('retour').click();lance(null,'refuge');nouvelles=[];
  ecranPause();o.pause=$('go').hidden;$('suite').click();o.partieGardee=JSON.stringify(sauve.partie)==partie;o.sansScore=!sauve.niveaux.refuge;
  const t=performance.now();for(let i=0;i<200;i++){h.x=(60+i*.2)*T;pas(1/60);rendu()}o.ms=+((performance.now()-t)/200).toFixed(1);o.vite=o.ms<30;
  lance(null,'village');o.quitte=!document.body.classList.contains('paisible')&&!N.paisible;return o});
 if(n=='t'){r.boutons=await p.evaluate(()=>{lance(null,'refuge');return true})&&await p.isHidden('#bf')&&await p.isVisible('#ba .coeur')&&await p.isHidden('#ba .baton');await p.evaluate(()=>{residents[0].x=h.x+30;residents[0].fait='pause';residents[0].reste=9});await p.tap('#ba');r.calin=await p.evaluate(()=>!!ami);
  await p.evaluate(()=>{ecranPause();ouvre('carte',ecranPause)});await p.tap('#zoom');r.carte=await p.evaluate(()=>{const d=document.querySelector('.defile');return d.scrollWidth<=d.clientWidth+1});if(shots)await p.screenshot({path:shots+'/zoom.png'});await p.tap('#zoom');r.carteRetour=await p.evaluate(()=>{const d=document.querySelector('.defile');return d.scrollWidth>d.clientWidth+50});await p.evaluate(()=>lance(null,'village'));r.boutonsVillage=await p.isVisible('#bf')&&await p.isVisible('#ba .baton')}
 // au doigt ou à la souris, sur la créature
 await p.evaluate(()=>{lance(null,'refuge');nouvelles=[];h.x=82*T;cam.x=h.x+70-VW/2;const m=residents.find(r=>r.k=='macaron');m.x=80*T;m.fait='pause';m.reste=9});await p.waitForTimeout(500);
 const c=await p.evaluate(()=>{const m=residents.find(r=>r.k=='macaron');return[(m.x-cam.x)/VW*innerWidth,(m.y-23-cam.y)/VH*innerHeight]});await p.mouse.click(...c);await p.waitForTimeout(350);r.doigt=await p.evaluate(()=>ami?.k=='macaron');if(shots)await p.screenshot({path:shots+'/refuge_'+n+'.png'});await p.click('#connaitre');r.doigtFiche=await p.evaluate(()=>$('ptitre').textContent=='Macaron volant');
 dit('refuge '+n,ferme&&Object.values(r).every(v=>v),JSON.stringify(r));await p.close()}};
const vie=async()=>{const p=await ouvre();await p.evaluate(()=>lance(null,ORDRE[0]));
 const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++){h.inv=1;pas(1/60)}};ennemis=[];av(120);o.grisSansVie=!papillons.length&&!zones.some(z=>z.vie);
  h.x=12*T;colore(12*T,10*T,700);av(400);o.fleurs=zones.filter(z=>z.vie==1&&z.fleur).length>4;o.papillons=papillons.length>0&&papillons.length<=PAPILLONS_MAX;
  const m=plieRestauration();commence('village',{id:'village',cp:52,score:0,pris:[],sauves:[],qui:'ninja',monde:m});o.fleursGardees=zones.filter(z=>z.vie==1&&z.fleur).length>4;
  for(const id of ORDRE.flatMap(niveauxDe)){commence(id);for(const z of zones)colore(z.x,z.y,90);const t=performance.now();for(let i=0;i<300;i++){h.inv=1;pas(1/60);rendu()}o['ms_'+id]=(performance.now()-t)/300}return o});
 dit('vie',r.grisSansVie&&r.fleurs&&r.papillons&&r.fleursGardees&&Object.keys(r).every(k=>!k.startsWith('ms_')||r[k]<16),JSON.stringify(r));
 for(const[id,x]of[['village',30],['confiseries',30]]){await p.evaluate(([id,x])=>{commence(id);annonceT=0;h.x=x*T;h.y=solEn(x)*T;h.inv=0;ennemis=[];cam.x=h.x-VW/2;cam.y=h.y-VH*.62;colore((x+1)*T,h.y-60,750)},[id,x]);await p.waitForTimeout(6500);if(shots)await p.screenshot({path:shots+'/v_'+id+'.png'})}await p.close()};
const ninja=async()=>{const p=await ouvre({viewport:{width:1100,height:640}});await p.evaluate(()=>lance(null,ORDRE[0]));
 const f=async(n,fn)=>{await p.evaluate(fn);await p.waitForTimeout(260);if(shots)await p.screenshot({path:shots+'/n_'+n+'.png',clip:{x:200,y:180,width:560,height:340}})};
 await f('debout',()=>{changeHeros();ennemis=[];h.x=34*T;h.y=11*T});await p.evaluate(()=>{h.x=39.2*T});await f('tunnel',()=>{K.d=1});
 await p.evaluate(()=>{K.d=0;h.x=94*T;h.y=10*T;h.sol=true;h.vy=0});await p.waitForTimeout(900);await f('mur',()=>{K.d=1;h.x=95.6*T;h.y=7.3*T;h.vy=0;h.sol=false});dit('accroché',await p.evaluate(()=>!!h.accroche));
 await f('coup',()=>{K.d=0;h.x=84*T;h.y=10*T;frappe();h.att=.12});await f('ko',()=>{meurt()});
 await p.evaluate(()=>{const c=document.createElement('canvas');c.id='bande';c.width=1000;c.height=170;c.style.cssText='position:fixed;left:0;top:0;z-index:99;background:#096';const g=c.getContext('2d');const A=HEROS.ninja.anims;[...A.course,...A.marche].forEach((n,i)=>{g.save();g.translate(60+i*108,150);g.scale(1.6,1.6);dessineHeros(g,HEROS.ninja,n);g.restore()});document.body.append(c)});if(shots)await p.locator('#bande').screenshot({path:shots+'/n_bande.png'});await p.close()};
const vues=async()=>{const p=await ouvre();if(shots)await p.screenshot({path:shots+'/titre.png'});await p.evaluate(()=>lance(null,ORDRE[0]));await p.keyboard.press('ShiftLeft');dit('touche Maj',await p.evaluate(()=>h.qui=='ninja'));
 dit('sources séparées',await p.evaluate(()=>{Actions.appuie('a','droite');Actions.appuie('b','droite');Actions.relache('a','droite');const x=Actions.tenue('droite');Actions.relache('b','droite');return x&&!Actions.tenue('droite')}));
 await p.evaluate(()=>{h.x=33*T;h.inv=9;h.fus=3;h.d=1;explose(27*T,7*T);tire();setTimeout(()=>{h.x=35*T;frappe();for(const e of [...ennemis])if(e.x<45*T)toucheEnnemi(e,9);ennemis.push({...nouvelEnnemi(90,'automate',30*T,[26,38,11]),t:0},{...nouvelEnnemi(91,'flamme',28*T,[26,38,11]),t:0});libere({...ennemis.at(-2),x:38*T});libere({...ennemis.at(-1),x:40.5*T,y:9*T});libere({...nouvelEnnemi(92,'fusee',37*T,[26,38,11]),y:6*T})},500)});await p.waitForTimeout(1250);if(shots)await p.screenshot({path:shots+'/ninja.png'});await p.close();
 const {devices}=require('playwright');const m=await ouvre(devices['iPhone 13']);await m.tap('[data-page=carte]');await m.tap('[data-niveau=village]');await m.click('#intro button');await m.evaluate(()=>quitteEcole());await m.tap('#bh');await m.waitForTimeout(260);await m.tap('#equipe [data-qui=ninja]');dit('bouton héros',await m.evaluate(()=>h.qui=='ninja'&&etat=='jeu'));await m.waitForTimeout(300);if(shots)await m.screenshot({path:shots+'/mobile.png'});await m.close()};
// PROTOTYPE des Songes : règles, réveil du renard par chaque héros, cauchemar, puis tout le royaume avec de vraies commandes
const songesPret=async o=>{const p=await ouvre(o);await p.evaluate(()=>{['ninja','neige','gardien'].forEach(q=>rejoint(q));sauve.dialogues=Object.keys(DIALOGUES);window.av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}};
  window.met=(x,y,q)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.mal=h.att=h.tir=h.change=h.mort=0;h.pilon=h.plane=false;h.d=1;K.d=K.g=K.s=0;if(q){h.qui=q;h.def=HEROS[q]}}});return p};
const songes=async()=>{const p=await songesPret();
 const r=await p.evaluate(()=>{const o={};etat='jeu';
  for(const q of['artificier','ninja','neige','gardien']){commence('songes5');etat='jeu';ennemis=[];met(16.4,12,q);tire();if(q=='gardien'||q=='neige')frappe();av(90);if(q=='artificier'&&!reves[0].ok){met(16.6,12,q);K.s=1;appui('s');av(12);K.s=0;appui('s');av(20)}o['reve_'+q]=reves[0].ok;met(18.8,11,q);av(20);o['porte_'+q]=h.sol&&Math.abs(h.y-11*T)<2;
   if(q=='ninja'){const m=plieRestauration();commence('songes5',{id:'songes5',cp:27,score:0,pris:[],sauves:[],qui:q,monde:m});av(2);o.reveGarde=reves[0].ok&&map[11][18]==2}}
  commence('songes5');etat='jeu';ennemis=[];met(56,12,'ninja');o.vide=!solide(57*T,12*T+9)&&at(57,12)==0;
  met(53,12);h.x=54*T;K.d=1;av(80);o.brume=h.x<=54.6*T;K.d=0;
  rejoint('renard');commence('songes5');etat='jeu';ennemis=[];met(103.5,12,'ninja');K.d=1;av(60);o.murFerme=h.x<105*T;met(103.5,12,'renard');tire();o.murOuvert=at(105,10)==0;K.d=1;av(80);o.murPasse=h.x>107*T;
  met(105.8,12,'renard');av(60*9);o.murAttend=at(105,10)==0;met(100,12);av(20);o.murReferme=at(105,10)==1;
  met(110,11.9,'neige');h.sol=false;av(60);o.fauxSol=h.y>14*T;met(111,14,'artificier');h.sol=false;h.vy=100;let m=99;av(70,()=>m=Math.min(m,h.y/T));o.ressort=m<11.8;
  met(116,12,'renard');tire();o.chemin=at(119,11)==2;const c=h.qui;av(60*8);o.cheminPart=at(119,11)==0;return o});
 dit('songes : règles',Object.values(r).every(v=>v),JSON.stringify(r));
 const c=await p.evaluate(()=>{const o={};lance(null,'songes5');etat='jeu';ennemis=[];met(156,12,'renard');h.inv=1e9;av(400);o.vu=cauchemar.vu;met(173,12,'renard');K.d=1;av(100);o.barre=h.x<174*T;K.d=0;
  h.inv=0;h.vie=3;met(158,12,'renard');let v=3;for(let i=0;i<900&&v==3;i++){h.mal=0;pas(1/60);v=h.vie}o.goutte=v==2;
  h.inv=1e9;met(149,12,'neige');frappe();h.y=10.5*T;tire();av(40);o.cachee=!veilleuses[0].ok;
  // de vraies commandes : lueur, puis saut et coup de queue
  for(const x of[149.2,166.2]){met(x,12,'renard');av(3);tire();av(30);K.s=1;appui('s');av(12);frappe();av(60);K.s=0;av(30)}o.deux=allumees()==2;
  met(156,12,'renard');tire();av(10);cauchemar.brumes=[];met(157.4,8,'renard');av(5);o.enHaut=h.sol;K.s=1;appui('s');av(8);frappe();av(30);o.trois=allumees()==3;av(60);o.tendre=cauchemar.tendre&&!cauchemar.paix;h.x=cauchemar.x-20;K.s=0;av(20);o.doux=cauchemar.calin>0;h.att=h.mal=0;frappe();av(6);o.brusque=cauchemar.calin==0;av(40);for(let i=0;i<420&&!cauchemar.paix;i++){h.x=cauchemar.x-20;pas(1/60)}av(150);o.paix=cauchemar.paix>1&&!gouttes.length;K.s=0;parle=null;met(173,12,'renard');K.d=1;av(90);o.passe=h.x>175*T;av(400);o.fin=!!finT;K.d=0;o.pasDeSuite=(ecranFin(),suivant!='village');
  o.galerie=!sauve.creatures.some(k=>!NOMS_CREATURES[k]);return o});
 dit('songes : cauchemar',Object.values(c).every(v=>v),JSON.stringify(c));
 const t=await p.evaluate(()=>{lance(null,'songes5');const o={};for(const x of[20,42,75,108,156]){for(const z of zones)if(Math.abs(z.x-x*T)<900)colore(z.x,z.y,90);const d=performance.now();for(let i=0;i<150;i++){h.x=x*T;h.y=11*T;h.vy=0;h.inv=1;parle=null;pas(1/60);rendu()}o['ms_'+x]=+((performance.now()-d)/150).toFixed(1)}return o});
 dit('songes : vitesse',Object.values(t).every(v=>v<16),JSON.stringify(t));await p.close()};
const songesRenard=async()=>{const p=await songesPret();
 const r=await p.evaluate(()=>{const o={},prises={ // d'où chaque héros rallume chaque étoile : [colonne, ligne, saut ?]
   ninja:[[31,12,1],[34.6,10,1],[38,8,1],[49.4,10],[51.4,10,1]],neige:[[31.6,12,1],[34.6,10],[39.2,6],[49,10],[51.2,10,1]],gardien:[[32.7,12,1],[36.3,8],[40.3,6,1],[49.3,10],[52,8]],artificier:[[34,10,2],[37,8,2],[41,6,2],[50.5,10,2],[52.8,8,2]]};
  for(const q in prises){EQUIPE.length=0;['artificier','ninja','neige','gardien'].forEach(k=>EQUIPE.push(k));lance(null,'songes5');etat='jeu';ennemis=[];met(44,12,q);frappe();av(30);const avant=EQUIPE.length;
   prises[q].forEach(([x,y,s],i)=>{met(x,y,q);h.fus=3;h.inv=99;if(s){K.s=0;av(1);K.s=1;appui('s');av(12)}if(s==2){K.s=0;appui('s');av(6)}else if(q=='gardien')frappe();else tire();av(45);K.s=0;met(47,12,q);av(4);if(!etoiles[i]?.ok&&!scene&&prison)o[q+i]=false});
   av(20);o[q]=avant==4&&!!scene||EQUIPE.length==5;if(q=='ninja'){let n=0;while(page!='nouveau'&&n++<1500)pas(1/60);o.annonce=page=='nouveau'&&$('contenu').textContent.includes('Renard des Songes');$('retour').click();o.renard=h.qui=='renard'&&etat=='jeu'&&!!lecon;
     K.d=0;tire();av(3);frappe();av(30);K.s=1;appui('s');av(12);K.s=0;appui('s');av(20);o.lecons=lecon?.faits.length==3;o.sauve=JSON.parse(localStorage.getItem(CLE)).heros.includes('renard');fermePanneau()}
   else{scene=null;etat='jeu'}}
  return o});dit('songes : réveil du renard',Object.values(r).every(v=>v),JSON.stringify(r));
 await p.reload();await p.waitForTimeout(300);dit('renard gardé',await p.evaluate(()=>EQUIPE.includes('renard')&&(commence('songes5'),!prison)));await p.close()};
const ciel=async()=>{const p=await songesPret();dit('on ne grimpe pas hors du monde',await p.evaluate(()=>{sauve.heros=['ninja'];rejoint();let haut=0;for(const id of['cavernes1','songes5'])for(let c=4;c<NIVEAUX[id].l-4;c+=9){lance(null,id);ennemis=[];prison=null;for(let i=0;i<9&&h.qui!='ninja';i++){h.change=0;changeHeros()}h.x=c*T;h.y=-T;h.sol=false;for(let i=0;i<150;i++){h.inv=1;K.d=1;if(i%10==0){K.s=0;appui('s')}pas(1/60);haut=Math.min(haut,h.y)}K.d=0}return haut>=-3*T}));await p.close()};
const songesParcours=async()=>{const p=await songesPret();
 const r=await p.evaluate(()=>{rejoint('renard');lance(null,'songes5');etat='jeu';const morts=[];let avant=0,q=0;const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true},prend=k=>{for(let i=0;i<9&&h.qui!=k;i++){h.change=0;changeHeros()}};
  let f=0;for(;f<60*150&&!finT;f++){h.inv=1;h.vie=3;parle=null;if(h.mort&&!avant)morts.push(+(h.x/T).toFixed(1));avant=h.mort;const x=h.x/T;let D=1;
   const rv=reves.find(r=>!r.ok&&r.a-x>0&&r.a-x<4.5&&Math.abs(r.r*T-h.y)<130),il=illusions.find(i=>i.k!='faux'&&i.t<2.2&&i.a-x>-.5&&i.a-x<3.4&&i.c<13);
   if(rv&&h.sol){prend('ninja');D=0;if(h.tir<=0){h.d=1;tire()}}else if(il&&h.sol&&x<144){prend('renard');D=0;if(h.tir<=0)tire()}
   if(x>144&&!cauchemar.paix){prend('renard');const v=veilleuses.find(v=>!v.ok);if(v){let but=v.x/T-1;if(v.y<7*T&&h.y>8.5*T)but=h.y>11*T?153.4:156.4;D=x<but-.3?1:x>but+.3?-1:0;if(!D){h.d=1;if(h.sol){if(v.vue<3){if(h.tir<=0)tire()}else{K.s=0;appui('s')}}else if(h.vy>-520&&h.att<=0&&h.y<v.y+130)frappe();if(v.y<7*T&&h.y>8.5*T)D=1}}}
   if(x>144&&cauchemar.tendre&&!cauchemar.paix){const e=cauchemar.x-h.x;D=Math.abs(e)>60?Math.sign(e):0}
   if(prison)D=0;K.d=D>0;K.g=D<0;
   const mur=D>0&&[10,40].some(y=>solide(h.x+h.def.l+21,h.y-y));
   if(h.sol&&D>0&&(mur||vide(Math.floor((h.x+26)/T)))){K.s=0;appui('s')}else if(!h.sol&&D>0&&(h.accroche&&h.vy>60||h.vy>120&&h.air&&vide(Math.floor((h.x+10)/T))&&x<144)){K.s=0;appui('s')}
   pas(1/60)}
  return{fini:!!finT,morts,x:+(h.x/T).toFixed(1),y:+(h.y/T).toFixed(1),s:Math.round(f/60),pc:bilan?.total,veil:allumees(),reves:reves.filter(r=>r.ok).length}});
 dit('songes : parcours',r.fini&&r.morts.length<4,JSON.stringify(r));await p.close()};
// une partie d'avant les Songes : la carte s'ouvre, le refuge l'annonce, tout le monde trouve sa place
// même trop long pour l'écran, le menu se lit depuis tout en haut
const melodies=async()=>{const p=await songesPret();
 const r=await p.evaluate(()=>{const o={},M=(x,y,q)=>{met(x,y,q);h.inv=9},R=(n,f)=>av(n,()=>{f?.()}),neuf=(id,q='dj')=>{lance(null,id);etat='jeu';ennemis=[];annonceT=0;parle=null;h.qui=q;h.def=HEROS[q]};rejoint('renard');for(const k in DIALOGUES)sauve.dialogues.includes(k)||sauve.dialogues.push(k);
  // la rencontre : quatre instruments à réveiller, puis elle rejoint l'équipe
  neuf('melodies1','artificier');M(48,12,'artificier');R(5);o.mur=limite(20)<63*T;for(const n of['cloche','harpe','grosTambour']){const i=mel.inst.find(i=>i.n==n);colore(i.x,i.y-56,80)}R(5);o.pasEncore=!scene&&!EQUIPE.includes('dj');parle=null;{const i=mel.inst.find(i=>i.n=='synthe');colore(i.x,i.y-56,80)}R(5);o.rejoint=!!scene&&EQUIPE.includes('dj')&&sauve.heros.includes('dj');for(let i=0;i<1500&&etat=='jeu';i++){if(parle)parle.t=0;pas(1/60)}o.page=etat=='pause'&&/La DJ des Échos/.test($('contenu').textContent)&&/héroïne/.test($('titre-panneau')?.textContent??$('panneau').textContent);document.querySelector('[data-suite]').click();o.joue=h.qui=='dj'&&etat=='jeu'&&!prison;
  o.reveils=['percussions','basse','arpege','melodie'].every(k=>reveilsMelodies().includes(REVEILS[k]));
  // les ailes : deux battements, puis plus rien avant le sol
  neuf('melodies1');M(6,12,'dj');const saute=()=>{K.s=0;appui('s');pas(1/60);K.s=0};saute();R(14);saute();const v1=h.vy;R(14);saute();const v2=h.vy;R(14);saute();o.ailes=v1<-500&&v2<-500&&h.vy>v2;R(120);o.sol=h.sol&&h.ailes==0;
  // tambour, cadences, piano
  neuf('melodies2','ninja');M(9.6,12,'ninja');R(2);h.d=1;frappe();R(20);o.tambour=ressorts[0].ok;M(12,9,'ninja');h.y=9*T;h.vy=50;h.sol=false;let haut=99;R(60,()=>{haut=Math.min(haut,h.y/T)});o.rebond=haut<6;
  let deux=0,un=0,rien=0;for(let i=0;i<60*16;i++){pas(1/60);const a=map[10][23]==2,b=map[9][27]==2;a&&b?deux++:a||b?un++:rien++}o.cadences=un>300&&deux>10&&!rien;
  M(41,11,'dj');h.y=11*T;R(6);o.piano=mel.pianos[0].k>=0;const k=mel.pianos[0].k;h.x+=44;R(3);o.touches=mel.pianos[0].k!=k;
  // l'écho seul traverse
  neuf('melodies3');M(20,12,'dj');h.d=1;R(3);h.x=21*T;o.bloque=solide(22.5*T,11*T);tire();R(50);o.barriere=mel.barr[0].ok&&mel.crist[0].ok&&!solide(22.5*T,11*T);
  neuf('melodies3','ninja');M(21,12,'ninja');h.d=1;tire();R(50);o.shuriken=!mel.barr[0].ok;
  neuf('melodies3');M(36.6,12,'dj');h.x=37*T;h.d=1;tire();R(50);o.pont=mel.ponts[0].ok&&map[12][33]==2;M(43.6,12,'dj');h.d=1;tire();R(70);o.relais=mel.crist[2].ok&&mel.barr[1].ok;
  M(72,12,'dj');const q=mel.phrases[0];for(let i=0;i<600&&q.etat!='ecoute';i++)pas(1/60);o.ecoute=q.etat=='ecoute';const tape=i=>{h.x=q.pts[i].x-20;h.d=1;h.att=0;frappe();R(26)};tape(q.suite[1]);o.faux=q.rate==1&&q.etat=='joue'&&!mel.barr[2].ok;for(let i=0;i<600&&q.etat!='ecoute';i++)pas(1/60);for(const i of q.suite)tape(i);R(60);o.air=mel.barr[2].ok;
  colore(27.5*T,11*T,150);R(3);const m=plieRestauration();commence('melodies3',{id:'melodies3',cp:86,score:0,pris:[],sauves:[],qui:'dj',monde:m});R(3);o.repris=mel.barr[0].ok&&N.id=='melodies3';
  // un royaume en plusieurs niveaux
  sauve.appris=true;sauve.niveaux=Object.fromEntries(ORDRE.slice(0,6).map(k=>[k,{fini:true,restauration:60}]));o.ferme=niveauOuvert('melodies1')&&!niveauOuvert('melodies2')&&entree('melodies')=='melodies1'&&!restaure('melodies');
  lance(null,'melodies');o.premier=N.id=='melodies1';sauve.niveaux.melodies1={fini:true,restauration:80,meilleur:5};majRoyaume('melodies1');o.moyenne=restaure('melodies')==20&&!sauve.niveaux.melodies.fini&&niveauOuvert('melodies2')&&entree('melodies')=='melodies2'&&aFaire()=='melodies';
  ouvre('royaume');o.pageRoyaume=document.querySelectorAll('.royaume li').length==4&&document.querySelectorAll('.royaume li.ferme').length==2&&!!document.querySelector('.royaume [data-niveau=melodies2]');document.querySelector('.royaume [data-niveau=melodies2]').click();o.lance=N.id=='melodies2';
  ouvre('carte');document.querySelector('.lieu[data-niveau=melodies]').click();o.carte=$('panneau').hidden===false&&!!document.querySelector('.royaume');$('retour').click();o.retour=!!document.querySelector('#carte');fermePanneau();
  for(const k of niveauxDe('melodies'))sauve.niveaux[k]={fini:true,restauration:100,meilleur:9,reste:{secrets:0,etincelles:0,creatures:0}};majRoyaume('melodies4');o.entier=sauve.niveaux.melodies.fini&&restaure('melodies')==100&&sauve.niveaux.melodies.meilleur==36;
  const mots=Object.values(DIALOGUES).filter(d=>/^melodies/.test(d.id));o.sols=niveauxDe('melodies').every(id=>{const n=NIVEAUX[id],s=x=>n.sol.some(([a,b])=>x>=a&&x<=b);return[...n.drapeaux,...n.caisses.map(c=>c[0]),...n.ennemis.map(e=>e[1]),...n.ressorts,...n.ressorts.map(x=>x+1),n.fin].every(s)})&&mots.length==6;return o});
 dit('mélodies : règles',Object.values(r).every(v=>v),JSON.stringify(Object.entries(r).filter(e=>!e[1])));
 const g=await p.evaluate(()=>{const o={},R=(n,f)=>av(n,()=>{f?.()});rejoint('dj');const debut=q=>{sauve.golem=false;lance(null,'melodies4');etat='jeu';ennemis=[];annonceT=0;met(75,12,q);h.inv=1e9},att=(f,n=4000)=>{while(n--&&!f()){h.vie=3;if(golem.act=='panne')for(const a of golem.amplis)if(!a.ok){pannes++;h.x=a.x-30;h.y=golem.y;h.d=1;h.att=h.mal=0;frappe();for(let i=0;i<14;i++)pas(1/60)}pas(1/60)}return f()};let pannes=0;
  debut('ninja');R(20);o.eveil=golem.etat=='eveil';o.ferme=limiteGolem(10)<98*T&&departGolem(10)>70*T;att(()=>golem.etat=='combat');h.x=golem.x-70;h.d=1;frappe();R(20);o.invincible=golem.n==0&&golem.etat=='combat';
  h.x=golem.a+60;o.air=att(()=>golem.phrase?.etat=='ecoute');const tape=i=>{h.x=golem.socles[i].x-20;h.d=1;h.att=0;frappe();R(26)};const s=golem.phrase.suite,l=[s.length];tape(s[1]);o.erreur=golem.phrase.rate==1&&h.vie==3&&golem.n==0;
  for(let k=0;k<3;k++){att(()=>golem.phrase?.etat=='ecoute');if(k)l.push(golem.phrase.suite.length);for(const i of[...golem.phrase.suite])tape(i);R(40);if(k==0){o.un=golem.n==1;h.vie=0;meurt?.();R(5);o.garde=golem.n==1;att(()=>!h.mort);met(75,12,'ninja');h.inv=1e9;att(()=>golem.etat=='combat')}}
  o.longueurs=l.join()=='2,3,4';o.libere=golem.etat=='libere'&&sauve.golem;o.pannes=pannes>=4;att(()=>golem.etat=='ami');o.merci=!!parle;parle=null;o.sort=limiteGolem(10)==Infinity;R(300);o.concert=mel.concert>3&&forceMelodies()==100;h.x=golem.x-70;h.d=1;frappe();R(20);o.rejoue=golem.etat=='eveil'&&golem.n==0;
  debut('dj');o.degats=[...'mf'].length==2;h.inv=0;R(200);mel.fausses.push({k:'note',x:h.x+60,y:h.y-34,y0:h.y-34,vx:-200,t:0});h.d=1;h.x=75*T;h.att=0;frappe();R(12);o.renvoi=!mel.fausses.some(q=>q.k=='note'&&Math.abs(q.x-h.x)<50);lance(null,'melodies4');sauve.golem=true;lance(null,'melodies4');o.ami=golem.etat=='ami';return o});
 dit('mélodies : Golem des Résonances',Object.values(g).every(v=>v),JSON.stringify(Object.entries(g).filter(e=>!e[1])));
 const f=await p.evaluate(()=>{const o={},R=n=>av(n);sauve.gardien=true;sauve.golem=true;sauve.heros.push('dj');sauve.creatures=Object.keys(FOYERS);demarre('refuge');etat='jeu';fetons=0;h.qui='ninja';h.def=HEROS.ninja;met(239.6,11,'ninja');R(10);const a=quoiFaire();o.bouton=a?.nom=='Faire danser tout le monde';a.fait();R(900);o.dansent=24<residents.filter(r=>Math.abs(r.x-PLATINES*T)<11*T).length;o.berto=Math.abs(berto.x-(PLATINES+3.1)*T)<60&&berto.fait=='danse';o.maison=feteDJ()&&forceMelodies()==100;fetons=.1;R(30);o.fini=!feteDJ()&&residents.every(r=>r.fait!='fete')&&berto.fait!='danse';
  h.qui='dj';h.def=HEROS.dj;met(239.6,11,'dj');R(5);const b=quoiFaire();o.mixer=b?.nom=='Mixer';b.fait();R(200);o.auxPlatines=h.mixe&&Math.abs(h.x-PLATINES*T)<30&&quoiFaire().nom=='Quitter les platines';quoiFaire().fait();o.quitte=!h.assis&&!h.mixe;fetons=.1;R(20);return o});
 dit('mélodies : fête au refuge',Object.values(f).every(v=>v),JSON.stringify(Object.entries(f).filter(e=>!e[1])));
 const t=await p.evaluate(()=>{const o={};for(const[id,l]of[['melodies1',[20,48,85]],['melodies2',[20,56,98]],['melodies3',[25,60,90]],['melodies4',[16,84]],['refuge',[240]]]){sauve.golem=true;lance(null,id);etat='jeu';if(id=='refuge'){centreFete=PLATINES;fetons=99}for(const x of l){for(const z of zones)if(Math.abs(z.x-x*T)<900)colore(z.x,z.y,90);const d=performance.now();for(let i=0;i<100;i++){h.x=x*T;h.y=solEn(x)*T;h.inv=9;h.mort=0;pas(1/60);rendu()}o[id+x]=+((performance.now()-d)/100).toFixed(1)}}fetons=0;return o});
 dit('mélodies : vitesse',Object.values(t).every(v=>v<16),JSON.stringify(t));await p.close()};
const melodiesParcours=async(ids=['melodies1','melodies2','melodies3','melodies4'])=>{ // les quatre niveaux, avec le héros choisi ; la DJ ne sert que là où il faut un écho
 for(const id of ids)for(const solo of['ninja','artificier','dj']){if(id=='melodies1'&&solo=='dj')continue;const p=await songesPret();const r=await p.evaluate(([id,solo])=>{rejoint('renard');if(id!='melodies1')rejoint('dj');sauve.golem=false;lance(null,id);etat='jeu';const morts=[];let avant=0,bloque=0,mx=0,tour=0;const prend=k=>{for(let i=0;i<9&&h.qui!=k;i++){h.change=0;changeHeros()}};
  const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};prend(solo);
  for(let f=0;f<60*300&&!finT;f++){h.inv=1;if(etat=='pause')document.querySelector('[data-suite]').click();if(parle)parle.t=0;if(solo=='artificier')h.fus=5;if(h.mort&&!avant)morts.push(h.x/T|0);avant=h.mort;let D=1;const x=h.x/T;let vise=null,echo=false;
   const inst=prison?.q=='dj'&&x>35&&mel.inst.find(i=>!i.ok&&prison.r.instruments.includes(i.n)),tam=ressorts.find(r=>!r.ok&&Math.abs(r.x+1-x)<2.6&&Math.abs(r.y*T-h.y)<60),cri=mel.crist.find(c=>!c.ok&&x>c.x/T-(c.x>50*T&&id=='melodies3'?15:8)&&x<c.x/T+2),ph=mel.phrases.find(q=>q.etat=='ecoute')||golem?.phrase?.etat=='ecoute'&&golem.phrase;
   if(inst&&!scene){D=Math.abs(inst.x/T-x)>1?Math.sign(inst.x/T-x):0;if(!D){if(Math.abs(inst.y-h.y)<9)vise=inst.x;else D=1}}
   else if(scene)D=0;
   else if(ph){const c=ph.pts[ph.suite[ph.rang]].x;D=Math.abs(c-h.x)>26?Math.sign(c-h.x):0;if(!D)vise=c}
   else if(golem?.etat=='combat'&&golem.act=='panne'){const a=golem.amplis.find(a=>!a.ok);D=a&&Math.abs(a.x-h.x)>50?Math.sign(a.x-h.x):0;if(a&&!D){h.d=Math.sign(a.x-h.x)||1;if(f%20==0)frappe()}const v=mel.fausses.find(q=>q.k=='vague'&&Math.abs(q.x-h.x)<100);if(v&&h.sol){K.s=0;appui('s')}}
   else if(golem?.etat=='combat')D=golem.phrase?0:Math.abs(h.x-golem.a-80)>30?Math.sign(golem.a+80-h.x):0;
   else if(mel.phrases.some(q=>q.etat=='joue'))D=0;
   else if(cri&&h.sol){echo=true;if(id=='melodies3'&&Math.floor(cri.x/T)==57){D=Math.abs(x-43.6)>.3?Math.sign(43.6-x):0}else if(cri.y<h.y-20)D=1;else D=0;if(id=='melodies3'&&cri.y<h.y-20&&Math.floor(cri.x/T)!=57){D=x>103.2?0:1}}
   else if(cri&&id=='melodies4')D=h.x>53*T?0:1;
   else if(tam){D=Math.abs(tam.x+1-x)>1.4?Math.sign(tam.x+1-x):0;if(!D)vise=(tam.x+1)*T}
   if(vise!=null&&f%25==0){h.d=Math.sign(vise-h.x)||1;frappe()}
   if(echo&&!D&&h.sol){prend('dj');h.d=1;if(f%50==0)tire();if(id=='melodies3'&&x>100&&f%130==60){K.s=0;appui('s')}if(id=='melodies3'&&x>100&&f%130==72)tire()}else if(!echo&&h.qui!=solo&&h.sol)prend(solo);
   // une plateforme qui va s'effacer : on attend la suivante au bord
   const c=Math.floor((h.x+D*26)/T);let saute=h.sol&&D&&vide(c);if(saute){const n=mel.cad.find(q=>q.a>x&&q.a-x<5.5&&q.r*T>h.y-3*T);if(n){const q=((rythme%8)+8)%8,bon=n.g?q>=3.4&&q<6:q>=7.4||q<2;const ici=mel.cad.some(q=>q.a<=x&&q.b+1>=x&&q.r*T==h.y);if(!bon){D=0;saute=false}}}
   K.d=D>0;K.g=D<0;const mur=D&&[8,40,70].some(y=>solide(h.x+D*(h.def.l+20),h.y-y));
   const haut=inst&&!scene&&inst.y<h.y-20&&Math.abs(inst.x/T-x)<4;
   if(h.sol&&(saute||mur&&!(tam||ph)||haut&&Math.abs(inst.x/T-x)<2.5)){K.s=0;appui('s')}
   else if(!h.sol&&h.vy>60&&(h.accroche||h.air&&(mur||vide(Math.floor(x))||haut))){K.s=0;appui('s')}
   pas(1/60);if(h.x>mx+20||golem?.etat=='combat'||golem?.etat=='libere'){mx=Math.max(mx,h.x);bloque=0}else bloque++;if(bloque>60*45)break}
  const o={id,solo,fini:!!finT,x:+(h.x/T).toFixed(1),y:+(h.y/T).toFixed(1),info:[mel.crist.map(r=>+r.ok).join(''),mel.barr.map(b=>+b.ok).join(''),golem?.etat,golem?.n].join(),dj:EQUIPE.includes('dj'),morts,pc:pourcent(),t:Math.round(temps)};K.d=K.g=0;return o},[id,solo]);dit('mélodies : parcours '+id+' '+solo,r.fini&&r.dj&&r.morts.length<5,JSON.stringify(r));await p.close()}};
const menuHaut=async()=>{for(const[w,hh]of[[375,667],[568,320],[1100,640]]){const p=await b.newPage({viewport:{width:w,height:hh}});await p.goto(url);await p.waitForTimeout(300);
 const y=await p.evaluate(()=>{for(let i=0;i<14;i++)$('menu').insertAdjacentHTML('afterend','<p>Essai</p><p>Essai</p><p>Essai</p>');$('ecran').scrollTop=0;return Math.min(...[...$('ecran').children,$('titre')].filter(e=>e.offsetHeight).map(e=>e.getBoundingClientRect().top))});dit('menu lisible '+w,y>=0&&y<60,y);await p.close()}};
const sables=async()=>{const p=await songesPret();
 const r=await p.evaluate(()=>{rejoint('renard');sauve.dino=false;const o={},M=(x,y,q)=>{met(x,y,q);h.inv=9;h.berge=null},neuf=()=>{lance(null,'sables5');etat='jeu';ennemis=[];annonceT=0;parle=null};
  const saute=()=>{K.s=1;appui('s')},R=(n,f)=>av(n,()=>{h.inv=9;f?.()});
  for(const q of['artificier','ninja','neige','gardien','renard']){neuf();M(12.9,12,q);h.d=1;frappe();R(80);o['fleurit_'+q]=ressorts[0].ok; // chacun fait fleurir un cactus, et le cactus propulse
   M(15,9.5,q);h.sol=false;let haut=99;K.s=0;R(70,()=>haut=Math.min(haut,h.y/T));o['propulse_'+q]=haut<6;
   colore(79.5*T,11*T,130);R(3);o['rune_'+q]=map[8][82]==0;M(110,12,q);colore(110.5*T,11*T,130);R(3);o['eau_'+q]=map[12][116]==EAU&&map[12][114]==2;
   M(115,11.5,q);R(30);o['nenuphar_'+q]=h.sol&&Math.abs(h.y-12*T)<2;const v=h.vie;h.inv=0;h.berge=[111*T,12*T];h.x=116.5*T;h.y=13.5*T;h.sol=false;pas(1/60);o['baigne_'+q]=h.vie==v&&h.y<=12*T+1}
  neuf();M(16,12,'ninja');R(20);o.cactusEndormi=!ressorts[0].ok&&at(82,8)==1;
  M(87.5,12,'ninja');R(10);o.uneDalle=portes[1].dalles[0].t>5&&!portes[1].ok;R(620,()=>{h.x=85*T});o.dalleEteinte=portes[1].dalles[0].t==0;
  M(87.5,12,'ninja');R(5);M(94.5,12,'ninja');R(5);o.deuxDalles=portes[1].ok&&at(96,9)==0;
  neuf();M(114,16,'ninja');colore(110.5*T,11*T,130);R(20);o.sorsDuBassin=h.y<=12*T+1&&h.x<113*T; // l'eau monte alors qu'on est au fond
  colore(15*T,11*T,130);R(3);const m=plieRestauration();commence('sables5',{id:'sables5',cp:106,score:0,pris:[],sauves:[],qui:'ninja',monde:m});av(3);o.repris=ressorts[0].ok&&bassins[0].ok&&map[12][116]==EAU;
  o.graine=N.secrets.length==3;const z=zones.filter(z=>!z.ok).length;for(const z of zones)colore(z.x,z.y,90);R(3);o.toutColore=z>50&&zones.every(z=>z.ok);
  return o});dit('sables : règles',Object.values(r).every(v=>v),JSON.stringify(Object.entries(r).filter(e=>!e[1])));
 const c=await p.evaluate(()=>{const o={},R=(n,f)=>av(n,()=>{f?.()});const debut=q=>{sauve.dino=false;lance(null,'sables5');etat='jeu';ennemis=[];met(168,12,q);h.inv=1e9;annonceT=0},attend=(a,n=1500)=>{while(n--&&dino.act!=a)pas(1/60);return dino.act==a};
  for(const q of['artificier','ninja','neige','gardien','renard']){debut(q);R(130);h.x=dino.x-dino.d*60;h.att=0;const n0=dino.n;toucheDino(dino.x,dino.y-60);const epines=dino.n==n0;o['epines_'+q]=epines;parle=null;
   for(let k=1;k<=3;k++){attend('etourdi');parle=null;h.x=dino.x+(dino.d>0?-1:1)*85;h.y=12*T;h.vx=h.vy=0;h.d=Math.sign(dino.x-h.x);h.att=h.mal=h.pose=0;frappe();R(25);o[q+k]=dino.n==k}
   o['libre_'+q]=dino.etat=='libere'&&sauve.dino}
  debut('ninja');R(400);o.ferme=h.x>=dino.a;met(187.5,12,'ninja');K.d=1;R(60);K.d=0;o.barre=h.x<189*T;attend('etourdi');fleurDino();h.inv=0;h.vie=1;blesse(1);R(300);o.gardeFleurs=dino.n==1&&!h.mort;
  debut('ninja');dino.etat='combat';dino.n=2;acteDino('etourdi');fleurDino();R(300);o.parle=parle?.dit==MERCI_DINO;let n=4000;while(parle&&n--)pas(1/60);o.finit=!parle;met(188,12,'ninja');K.d=1;R(90);K.d=0;o.passe=h.x>189*T;
  lance(null,'sables5');o.ami=dino.etat=='ami'&&limiteSables(10)==Infinity;ouvre('bd');o.bd=bdOuvertes().some(([k])=>k=='cactus');fermePanneau();etat='jeu';return o});
 dit('sables : Dino Cactus',Object.values(c).every(v=>v),JSON.stringify(Object.entries(c).filter(e=>!e[1])));
 const g=await p.evaluate(()=>{const o={},R=n=>av(n,()=>{h.x=214*T});const va=()=>{lance(null,'refuge');etat='jeu';parle=null};sauve.doree=0;sauve.dino=false;sauve.creatures=['fennec'];va();R(400);o.rien=!sauve.doree;sauve.dino=true;va();av(300,()=>{h.x=75*T});o.attend=!sauve.doree;R(400);o.uneFleur=sauve.doree==2;
  sauve.creatures=Object.keys(NOMS_CREATURES);va();R(500);o.toutes=sauve.doree==5;va();R(300);o.reste=sauve.doree==5&&JSON.parse(localStorage.getItem(CLE)).doree==5;rendu();return o});dit('plante dorée',Object.values(g).every(v=>v),JSON.stringify(g));
 const t=await p.evaluate(()=>{sauve.dino=false;lance(null,'sables5');const o={};for(const x of[20,60,88,117,136,176]){for(const z of zones)if(Math.abs(z.x-x*T)<900)colore(z.x,z.y,90);const d=performance.now();for(let i=0;i<120;i++){h.x=x*T;h.y=solEn(x)*T;h.vy=0;h.inv=1;parle=null;pas(1/60);rendu()}o['ms_'+x]=+((performance.now()-d)/120).toFixed(1)}return o});
 dit('sables : vitesse',Object.values(t).every(v=>v<16),JSON.stringify(t));await p.close()};
const sablesParcours=async()=>{const p=await songesPret();
 for(const solo of['ninja','artificier']){const r=await p.evaluate(solo=>{rejoint('renard');sauve.dino=false;lance(null,'sables5');etat='jeu';const morts=[];let avant=0,bloque=0,mx=0;const prend=k=>{for(let i=0;i<9&&h.qui!=k;i++){h.change=0;changeHeros()}};
  const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};prend(solo);
  for(let f=0;f<60*300&&!finT;f++){h.inv=1;if(parle)parle.t=0;if(solo=='artificier')h.fus=5;if(h.mort&&!avant)morts.push(h.x/T|0);avant=h.mort;let D=1;const x=h.x/T;
   const but=ressorts.find(r=>!r.ok&&Math.abs(r.x+1-x)<3.2&&Math.abs(r.y*T-h.y)<105),rune=portes[0],b=bassins.find(b=>!b.ok&&Math.abs(b.x-h.x)<(solo=='ninja'?70:150)&&Math.abs(b.y-h.y)<9);
   if((but||!rune.ok&&Math.abs(x-78.3)<1.3||b)&&f%25==0){h.d=1;solo=='ninja'||f%50?frappe():tire()}
   if(b||!rune.ok&&x>78.2&&x<82)D=0;
   const p2=portes[1];if(x>83&&x<96&&!p2.ok)D=p2.dalles[0].t>0||x>89?x>94.8&&!p2.dalles[1].t?-1:1:x>87.8?-1:1;
   const b2=bassins[1];if(!b2.ok&&x>123&&x<131){const r=ressorts[3];D=h.y<8*T?Math.sign(128.4-x)*(Math.abs(128.4-x)>.4):Math.sign(127-x)*(Math.abs(127-x)>.2)} // monter jusqu'à la fontaine
   if(x<78&&x>76&&h.y<4*T)D=-1;if(enCombatDino()){D=dino.act=='etourdi'?Math.sign(dino.x-h.x)*(Math.abs(dino.x-h.x)>70):0;if(D)h.d=D;if(dino.act=='etourdi'){h.d=Math.sign(dino.x-h.x)||1;if(f%20==0)frappe()}}
   K.d=D>0;K.g=D<0;const mur=D&&[8,40,70].some(y=>solide(h.x+D*(h.def.l+20),h.y-y)),c=Math.floor((h.x+D*26)/T),eau=D&&at(c,Math.floor((h.y+6)/T))>=EAU;
   if(h.sol&&(mur||eau||D&&vide(c)||!b2.ok&&x>123&&x<127.6&&h.y>11*T||ressorts.some(r=>r.ok&&Math.abs(h.y-r.y*T)<9&&r.x-x<1.6&&r.x-x>.3&&(r.x==54||r.x==126)))){K.s=0;appui('s')}
   else if(!h.sol&&h.vy>60&&(h.accroche||h.air&&(mur||at(Math.floor(x),Math.floor(h.y/T)+1)>=EAU||vide(Math.floor(x))))){K.s=0;appui('s')}
   pas(1/60);if(h.x>mx+20){mx=h.x;bloque=0}else bloque++;if(bloque>60*60)break}
  const o={fini:!!finT,x:+(h.x/T).toFixed(1),y:+(h.y/T).toFixed(1),info:[ressorts.map(r=>+r.ok).join(''),bassins.map(b=>+b.ok).join('')].join(),morts,pc:pourcent(),t:Math.round(temps)};K.d=K.g=0;return o},solo);dit('sables : parcours '+solo,r.fini&&r.morts.length<4,JSON.stringify(r))}
 await p.close()};
const songesCarte=async()=>{const p=await ouvre();await p.evaluate(()=>localStorage.setItem(CLE,JSON.stringify({v:1,appris:true,gardien:true,heros:['ninja','neige'],bourse:80,creatures:Object.keys(NOMS_CREATURES).slice(0,16),refuge:Object.keys(NOMS_CREATURES).slice(0,16),dialogues:Object.keys(DIALOGUES),niveaux:Object.fromEntries(['village','confiseries','cavernes','foret'].map(id=>[id,{fini:true,meilleur:20,restauration:70}]))})));await p.reload();await p.waitForTimeout(300);
 const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)};const prend=q=>{for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}};o.equipe=EQUIPE.join()=='artificier,ninja,neige,gardien';
  lance(null,'refuge');o.annonce=nouvelles.some(t=>t.includes('Un nouveau royaume'))&&residents.length==16&&!nouvelles.some(t=>t.includes('habitant'));
  ouvre('heros');o.mystere=document.querySelectorAll('.mystere').length==2;ouvre('carte');o.ile=!!document.querySelector('.ile.songes.neuve')&&!document.querySelector('[data-niveau=songes]').disabled;document.querySelector('[data-niveau=songes]').click();o.part=N.id=='songes1'&&etat=='jeu';
  for(const k of niveauxDe('songes')){commence(k);for(const e of[...ennemis])libere(e)}o.rencontrees=sauve.creatures.length==16+4;rejoint('renard');
  lance(null,'songes5');prend('renard');revele(h.x,h.y);const a=dureeLueur();sauve.bourse=60;ouvre('heros');document.querySelector('[data-achat=lueur]').click();o.lueur=dureeLueur()>a&&sauve.bourse==0;fermePanneau();
  for(const[id,t]of[['foret5','Aller au refuge'],['songes5','Niveau suivant'],['sables5','Niveau suivant'],['foret1','Niveau suivant'],['melodies1','Niveau suivant'],['melodies4','Aller au refuge'],['village','Niveau suivant']]){lance(null,id);sauve.niveaux[N.id]??={restauration:50};bilan={total:80,couleurs:1,etincelles:1,creatures:1,secrets:0};sauve.niveaux[id]={fini:true,meilleur:1,restauration:80};majRoyaume(id);ecranFin();o['suite_'+id]=$('suite').textContent==t}
  lance(null,'refuge');o.nouveaux=nouvelles[0]=='4 nouveaux habitants !'&&nouvelles.every(t=>!t.includes('royaume')||ouvert('melodies'));for(const q of['artificier','renard']){prend(q);h.x=170*T;cam.x=h.x-VW/2;av(60);rendu()}o.maison=['mouton','luciole','fantome','ombre'].every(k=>trouve(k).x>158*T);
  ouvre('galerie');o.tableau=!!document.querySelector('img[src*=dessin_renard]');delete sauve.niveaux.songes;ouvre('galerie');o.tableauCache=!document.querySelector('img[src*=dessin_renard]')&&$('contenu').textContent.includes('Termine « Le royaume des Songes »');sauve.niveaux.songes={fini:true,meilleur:1,restauration:80};
  sauve.niveaux.songes.restauration=100;ouvre('carte');o.carte100=+document.querySelector('.ile.songes img:last-child').style.opacity==1&&!document.querySelector('.ile.songes.neuve');
  // la montagne : une couleur par royaume, un souffle qui grandit, et tout s'efface quand rien n'est restauré
  const mont=()=>{ouvre('carte');const b=[...document.querySelectorAll('.montagne b')].map(e=>+e.style.opacity);return[b.length==8&&b.slice(3).filter(v=>v>0).length,+document.querySelector('.montagne div').style.getPropertyValue('--souffle')]},niv=sauve.niveaux;o.montagne=[];
  for(let n=0;n<=5;n++){sauve.niveaux=Object.fromEntries(ORDRE.slice(0,n).map(id=>[id,{fini:true,meilleur:1,restauration:100}]));const[c,s]=mont();o.montagne.push(c===Math.min(n,5)&&Math.abs(s-n/ORDRE.length)<.001)}o.montagne=o.montagne.every(v=>v);sauve.niveaux=niv;return o});
 dit('Songes reliés',Object.values(r).every(v=>v),JSON.stringify(r));await p.close()};
const intro=async()=>{const p=await ouvre();await p.waitForTimeout(300);await p.click('[data-page=carte]');await p.click('[data-niveau=village]');await p.waitForTimeout(700);
 dit('introduction au premier départ',await p.evaluate(()=>!!$('intro')&&etat=='titre'&&$('intro').querySelector('p').textContent.includes('monde plein de lumière')&&SCENES.every(s=>imagesIntro[s.n].naturalWidth==IL)));
 await p.keyboard.press('Escape');await p.waitForTimeout(200);dit('introduction passée',await p.evaluate(()=>!$('intro')&&etat=='jeu'&&N.id=='ecole'&&sauve.intro));
 await p.reload();await p.waitForTimeout(300);await p.click('[data-page=carte]');await p.click('[data-niveau=village]');dit('introduction une seule fois',await p.evaluate(()=>!$('intro')&&etat=='jeu'));
 await p.reload();await p.waitForTimeout(300);await p.click('[data-page=galerie]');await p.click('[data-intro]');await p.waitForTimeout(300);const vue=await p.isVisible('#intro');await p.click('#intro button');dit('introduction revue',vue&&await p.evaluate(()=>!$('intro')&&page=='galerie'));
 await p.evaluate(()=>localStorage.setItem(CLE,'{"v":1,"niveaux":{"village":{"fini":true,"meilleur":9}}}'));await p.reload();await p.waitForTimeout(300);await p.click('[data-page=carte]');await p.click('[data-niveau=village]');await p.click('.royaume .niv button, #contenu [data-niveau]');dit('introduction épargnée aux anciennes parties',await p.evaluate(()=>!$('intro')&&etat=='jeu'));await p.close()};
const ecole=async()=>{const p=await ouvre();await p.waitForTimeout(300);dit('bouton Jouer',await p.textContent('#suite')=='Jouer');await p.click('#suite');await p.click('#intro button');
 const r=await p.evaluate(()=>{const o={debut:N.id=='ecole'&&etat=='jeu'},av=s=>{for(let i=0;i<s*60;i++)pas(1/60)};animeEcole();o.pasDeBouton=$('ecole').querySelector('button').hidden&&document.querySelector('[data-ecole]').hidden;const fait=n=>{av(1.3);return geste==n},touche=a=>{Actions.appuie('robot',a);av(.1);Actions.relache('robot',a)};etat='jeu';
  K.d=1;av(1.5);o.avancer=fait(1);av(1.5);o.attendEtincelle=h.x<12*T;K.d=0;K.g=1;av(1.7);K.g=0;o.ramasser=fait(2);K.d=1;av(1.7);Actions.appuie('robot','sauter');av(.7);Actions.relache('robot','sauter');o.sauter=fait(3);av(2);o.mur=h.x<28*T&&geste==3;touche('sauter');av(.2);touche('sauter');av(1.2);o.deuxFois=fait(4);
  av(6);o.barriere=geste==4&&h.x<48*T;o.sansDanger=h.vie==vieMax();K.d=0;for(let i=0;i<40&&ennemis.length;i++){h.x=ennemis[0].x-60;h.d=1;touche('attaquer');av(.3)}o.frapper=fait(5);
  h.x=46*T;h.d=1;h.fus=0;av(.1);o.fuseesRevenues=h.fus>0;touche('pouvoir');av(1.5);o.fleur=zones.some(z=>z.ok&&Math.floor(z.x/T)==48);o.fusee=fait(6);K.d=1;av(9);K.d=0;av(6);o.fin=etat=='fin'&&$('suite').textContent.includes('aventure')&&!sauve.niveaux.ecole&&!sauve.partie&&!sauve.creatures.length;return o});
 for(const k in r)dit('entraînement '+k,r[k]);await p.click('#suite');dit('puis le premier royaume',await p.evaluate(()=>N.id=='village1'&&etat=='jeu'&&sauve.appris&&$('ecole').hidden||[N.id,etat,$('ecole').hidden].join())===true);
 await p.reload();await p.waitForTimeout(300);await p.click('#suite');dit('entraînement une seule fois',await p.evaluate(()=>N.id=='village1'));
 await p.reload();await p.waitForTimeout(300);await p.click('[data-ecole]');await p.waitForTimeout(200);dit('réapprendre à jouer',await p.isVisible('#ecole'));
 // obligatoire aussi quand une partie existe déjà : on la retrouve juste après
 const seme=async d=>{await p.evaluate(d=>localStorage.setItem(CLE,JSON.stringify({v:1,...d})),d);await p.reload();await p.waitForTimeout(300)},termine=()=>p.evaluate(()=>{geste=GESTES.length-1;ennemis=[];h.x=N.fin*T;h.y=11*T;for(let i=0;i<60*8&&etat!='fin';i++)pas(1/60);return etat=='fin'}),ici=()=>p.evaluate(()=>[N.id,etat].join());
 const f={fini:true,meilleur:9,restauration:50},partie={id:'village',cp:52,score:4,pris:[1],sauves:[0],qui:'artificier',monde:null};
 await seme({ecole:true,partie});await p.click('#suite');dit('imposé : partie en cours',await ici()=='ecole,jeu');await termine();await p.click('#suite');dit('puis la partie reprend',await p.evaluate(()=>N.id=='village1'&&cp==52&&score==4&&etat=='jeu'));
 await seme({ecole:true,niveaux:{village:f}});await p.click('#suite');dit('imposé : royaume déjà fini',await ici()=='ecole,jeu');await termine();dit('résultats gardés',await p.evaluate(()=>sauve.niveaux.village.meilleur==9));await p.click('#suite');dit('puis le bon royaume',await ici()=='confiseries1,jeu');
 await seme({niveaux:{village:f}});await p.click('[data-page=carte]');await p.click('[data-niveau=village]');await p.click('#contenu [data-niveau]');dit('imposé : par la carte',await ici()=='ecole,jeu');await p.keyboard.press('Escape');await p.click('[data-page=carte]');await p.click('[data-niveau=confiseries]');dit('imposé : en passant par la pause',await ici()=='ecole,jeu');
 await p.evaluate(()=>{for(let i=0;i<60*61;i++)pas(1/60)});await p.waitForTimeout(100);await p.click('#ecole button');dit('jamais coincé',await ici()=='confiseries1,jeu');
 await seme({gardien:true,niveaux:Object.fromEntries(await p.evaluate(()=>[...ORDRE,...ORDRE.flatMap(niveauxDe)]).then(l=>l.map(k=>[k,f])))});await p.click('#suite');dit('imposé : tout est fini',await ici()=='ecole,jeu');await termine();await p.click('#suite');dit('puis la carte',await p.evaluate(()=>page=='carte'));
 await p.evaluate(()=>localStorage.setItem(CLE,'{"v":1,"appris":true,"niveaux":{"village":{"fini":true,"meilleur":9,"restauration":50}}}'));await p.reload();await p.waitForTimeout(300);await p.click('[data-page=carte]');dit('carte : chemin et petites invitations',await p.evaluate(()=>{const w=()=>parseFloat(getComputedStyle(document.querySelector('.lieu.ici'),'::before').width)||0,a=w(),n=document.querySelectorAll('#chemin path:not(.bord)').length,s=document.querySelectorAll('#chemin .suite').length,v=sauve.niveaux;sauve.niveaux={};ouvre('carte');const b=w();sauve.niveaux=v;ouvre('carte');return a==0&&b>150&&n==6&&s==1&&CHEMINS.every((c,i)=>c.startsWith('M'+LIEUX[ORDRE[i]].point.join(' '))&&c.endsWith(LIEUX[ORDRE[i+1]].point.join(' ')))}));dit('royaume conseillé',await p.evaluate(()=>document.querySelectorAll('.ici').length==1&&document.querySelector('.ici').dataset.niveau=='confiseries'));await p.click('#retour');await p.click('#suite');dit('Jouer reprend au bon royaume',await p.evaluate(()=>N.id=='confiseries1'));await p.close()};
const bertoT=async()=>{const{devices}=require('playwright');for(const[n,o]of[['o',null],['t',devices['iPhone 13']]]){const p=await ouvre(o);await p.evaluate(()=>{sauve.appris=sauve.gardien=true;rejoint();sauve.dialogues=Object.keys(DIALOGUES).filter(k=>k!='refuge-berto');sauve.creatures=Object.keys(ENNEMIS);sauve.refuge=Object.keys(ENNEMIS);sauve.niveaux={village:{fini:true,restauration:70}};lance(null,'refuge')});
 const r=await p.evaluate(()=>{const o={},av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}},bouton=()=>{animeBerto();return $('agir').hidden?'':$('agir').textContent.replace(/ X$/,'')},loin=()=>{for(const r of residents)r.x=140*T};
  nouvelles=[];av(180);o.accueil=parle?.dit[0][0]=='berto'&&sauve.dialogues.includes('refuge-berto');av(60*20);o.accueilFini=!parle;loin();
  h.x=75*T+24;o.asseoir=bouton()=='S’asseoir';$('agir').click();o.assis=h.assis==75;o.lever=bouton()=='Se lever';av(30);$('agir').click();o.debout=!h.assis&&h.sol;
  loin();h.x=95*T;o.rien=bouton()=='';residents[0].x=h.x+20;residents[0].fait='pause';o.calin=bouton()=='Faire un câlin';
  $('sortir').click();o.sortir=page=='carte'&&etat=='pause';$('retour').click();o.revenu=etat=='titre'&&!$('ecran').hidden;lance(null,'refuge');nouvelles=[];
  h.x=berto.x-30;o.parler=bouton()=='Parler à Berto';frappe();o.page=page=='berto'&&etat=='pause';
  document.querySelector('[data-carnet]').click();o.carnet=document.querySelectorAll('.carnet canvas').length==2&&document.querySelectorAll('.carnet .vide').length==6;animePanneau();document.querySelector('button[data-berto]').click();
  document.querySelector('[data-bd]').click();o.bd=document.querySelectorAll('.bd img').length==3;document.querySelector('button[data-berto]').click();
  document.querySelector('[data-manche=cache]').click();o.cache=manche?.caches.length==3&&etat=='jeu'&&!page;const b=sauve.bourse;av(60*9);rendu();o.restentCaches=manche.caches.every(r=>r.fait=='cache');
  o.accessibles=CACHETTES.every(([n,x])=>N.decor.some(d=>d[0]==n&&d[1]==x)&&OBJETS[n]);while(manche&&manche.caches.length){h.x=manche.caches[0].x-50;const n=manche.caches.length;if(bouton()!='Trouvé !'){o.trouve=false;break}frappe();if(manche&&manche.caches.length>=n){o.trouve=false;break}}
  o.gagne=!manche&&sauve.bourse==b+5&&sauve.jeux.cache>0&&!!parle;o.nouvelleBD=bdOuvertes().length==4&&bdOuvertes().some(b=>b[0]=='loupe')&&parle.dit.length==3;const bd=sauve.jeux.bd;sauve.jeux.bd=99;o.toutesBD=bdOuvertes().length==BD.length;PAGES.bd.html();sauve.jeux.bd=bd;av(60*60);o.rentrees=residents.every(r=>r.fait!='cache'&&r.x>=r.f.de*T-9&&r.x<=r.f.a*T+9);
  parle=null;annonceT=0;h.x=82*T;commenceManche('pluie');av(60*29,()=>{const e=manche?.chute[0];if(e)h.x+=Math.max(-5,Math.min(5,e.x-h.x))});o.attrape=manche?.n>8;const n=manche.n;rendu();av(240);o.pluieFinie=!manche&&sauve.jeux.pluie>=n;
  parle=null;const nb=bdOuvertes().length;commenceManche('crepe');av(150);o.crepeAttend=manche.crepe.etat=='poele'&&bouton()=='Hop !'&&h.sol;frappe();const joueCrepe=()=>{const c=manche.crepe;if(c.etat=='poele'||c.etat=='vol'&&c.t>c.duree-c.marge*.5)frappe()};av(60*20,joueCrepe);o.crepeSaute=manche.n>10&&manche.reste==3;rendu();
  while(manche.crepe.etat!='vol'||manche.crepe.t>.2){joueCrepe();pas(1/60)}const n0=manche.n;while(manche.crepe.t<manche.crepe.duree*.5)pas(1/60);frappe();o.tropTot=manche.crepe.trop&&manche.n==n0;av(110);o.surLaTete=manche.reste==2&&manche.crepe.etat=='tete';rendu();while(manche.crepe.etat!='poele')pas(1/60);for(let i=0;i<2;i++){frappe();while(manche&&manche.crepe.etat!='poele')pas(1/60)}o.crepeFinie=!manche&&sauve.jeux.crepe==n0&&bdOuvertes().length>nb&&!!parle;parle=null;
  commenceManche('cache');animeBerto();$('sortir').click();o.arreter=!manche&&etat=='jeu'&&residents.every(r=>r.fait!='cache');commenceManche('pluie');lance(null,'refuge');o.recommence=!manche;
  lanceFete();o.feteBD=bdOuvertes().some(b=>b[0]=='fete');av(60);commenceManche('cache');o.pasDeFete=fetons<=0&&residents.every(r=>r.fait!='fete');lance(null,'village');animeBerto();o.quitte=$('sortir').hidden&&$('agir').hidden;
  sauve.creatures=[];lance(null,'refuge');av(60);suspend('berto');o.sansCreature=document.querySelector('[data-manche=cache]').disabled;$('retour').click();return o});
 dit('Berto '+n,Object.values(r).every(v=>v),JSON.stringify(r));await p.close()}};
// SEUL=foret,ecrans node outils/robot.js : seulement certains tests
// les mécanismes communs, les secrets à revenir chercher et les anciennes sauvegardes
// les trois grands face-à-face, joués par un joueur simple qui se trompe parfois : il voit venir, s'écarte, saute, puis va vers ce qui brille
const JOUEUR=`window.joueGrand=(id,x,q,max=240)=>{sauve.grands={};commence(id,{id,cp:x,score:0,pris:[],sauves:[],qui:q,monde:null});etat='jeu';rejoint(q);h.qui=q;h.def=HEROS[q];ennemis=[];annonceT=0;let morts=0,vers=0,m0=0,coups=0,v0=h.vie,t=0,coeursVus=0;const actes=new Set;
 for(;t<60*max&&!['libere','ami'].includes(grand.etat);t++){const g=grand;if(h.mort&&!m0)morts++;m0=h.mort;if(h.vie<v0)coups++;v0=h.vie;actes.add(g.act);coeursVus=Math.max(coeursVus,coeursArene);let v=0;if(h.vy>-60&&!(grand.k=="gateau"&&grand.act=="bougies"&&!h.sol))K.s=0;
  if(g.etat=='dort')v=1;else if(g.etat=='combat'){const sol=chutes.find(c=>['vague','rouage'].includes(c.k)&&Math.abs(c.x-h.x)<105&&Math.sign(c.vx)==Math.sign(h.x-c.x)&&Math.abs(c.y-h.y)<70),haut=chutes.find(c=>c.plante==null&&!['vague','rouage'].includes(c.k)&&Math.abs(c.x-h.x)<62);
   const c=g.cibles.filter(c=>!c.ok).sort((a,b)=>Math.abs(a.x-h.x)-Math.abs(b.x-h.x))[0];
   if(haut)v=h.x<g.a+90?1:h.x>g.b-90?-1:Math.sign(h.x-haut.x)||1;
   else if(c){let bx=c.x;const bas=h.y-c.y;if(g.k=='gateau'){const gel=g.x<c.x||h.x<g.x?135*T:146*T;if(bas>130&&!h.mob){bx=Math.abs(h.x-135*T)<Math.abs(h.x-146*T)?135*T:146*T;if(Math.abs(h.x-bx)<85&&h.sol){K.s=0;appui('s')}if(!h.sol&&h.y<g.sol-52&&h.vy<-500&&rebond.t>0)vers=1;if(h.sol)vers=0;if(vers)bx=g.x}}
     else if(bas>150){const pl=N.plat.find(([a,b,r])=>a*T-T<c.x&&b*T+2*T>c.x&&r*T<h.y);if(pl&&h.sol&&t%3==0&&Math.abs(c.x-h.x)<60){K.s=0;appui('s')}}
     const d=bx-h.x;v=Math.abs(d)>(g.k=='gateau'&&bx!=c.x?10:60)?Math.sign(d):0;if(Math.abs(c.x-h.x)<95&&Math.abs(bas-40)<110){h.d=Math.sign(c.x-h.x)||h.d;if(t%22==0)frappe()}}
   else if(g.k!='coeurCristal'&&Math.abs(h.x-g.x)<190)v=h.x<g.x?-1:1;
   if(sol&&h.sol&&t%4==0){K.s=0;appui('s')}}
  K.d=v>0;K.g=v<0;pas(1/60);if(!Number.isFinite(h.x+grand.x))throw Error('position')}
 K.d=K.g=K.s=0;return[q,Math.round(t/60),morts,coups,grand.n==3,coeursVus,[...actes].length]}`;
const GRANDS_LIEUX={horloge:['village3',161],gateau:['confiseries4',126],coeurCristal:['cavernes4',162]};
const grands=async(ks=Object.keys(GRANDS_LIEUX))=>{for(const k of ks){const[id,cp0]=GRANDS_LIEUX[k];const p=await songesPret();await p.evaluate(JOUEUR);
 const c=await p.evaluate(([id,cp0])=>['artificier','ninja','neige'].flatMap(q=>[1,2].map(()=>joueGrand(id,cp0,q))),[id,cp0]);dit('face-à-face '+k,c.every(x=>x[4]&&x[5]<=2),'(héros, secondes, chutes, coups, gagné, cœurs, actes) '+JSON.stringify(c));
 const r=await p.evaluate(([k,id,cp0])=>{const o={};const debut=()=>{commence(id,{id,cp:cp0,score:0,pris:[],sauves:[],qui:'artificier',monde:null});etat='jeu';ennemis=[];annonceT=0;h.inv=1e9;grand.etat='combat';acteGrand('attente');h.x=grand.a+200;h.y=grand.sol};
  sauve.grands={};debut();o.ferme=limiteGrands(10)<N.fin*T&&departGrands(10)>0;etapeGrand();o.coeur=coeursArene==1&&coeurs.some(c=>c.n==-1);h.inv=0;h.vie=0;meurt();for(let i=0;i<200&&h.mort;i++)pas(1/60);o.garde=grand.n==1&&!h.mort&&h.x<grand.a+80;etapeGrand();etapeGrand();o.coeurs=coeursArene==2;o.libre=sauve.grands[k]&&JSON.parse(localStorage.getItem(CLE)).grands[k];
  let vuDit=0;for(let i=0;i<700;i++){pas(1/60);if(parle)vuDit=1}o.merci=!!vuDit&&grand.etat=='ami';parle=null;o.ouvert=limiteGrands(10)==Infinity;commence(id);o.revient=grand.etat=='ami'&&grand.n==3;h.x=N.fin*T;h.y=solEn(N.fin)*T;etat='jeu';for(let i=0;i<8;i++)pas(1/60);o.fini=!!finT;
  delete sauve.grands;const vieux=JSON.parse(localStorage.getItem(CLE));delete vieux.grands;localStorage.setItem(CLE,JSON.stringify(vieux));return o},[k,id,cp0]);await p.reload();await p.waitForTimeout(250);r.vieille=await p.evaluate(id=>{lance(null,id);pas(1/60);return !!grand&&grand.etat=='dort'},id);
 dit('face-à-face '+k+' : règles',Object.values(r).every(v=>v),JSON.stringify(r));await p.close()}};
// ce que les quatre anciens face-à-face ont de nouveau
const bossNouveau=async()=>{const p=await songesPret();const r=await p.evaluate(()=>{const o={},va=(id,q,x)=>{rejoint(q);lance(null,id);etat='jeu';ennemis=[];parle=null;annonceT=0;rejoint(q);h.qui=q;h.def=HEROS[q];h.x=x*T;h.y=solEn(x)*T;h.sol=true;h.vx=h.vy=0;h.att=h.tir=h.mal=0},tape=(x,y)=>{h.x=x-40;h.y=y;h.d=1;h.att=h.mal=h.pose=0;frappe();av(16)},cd=()=>coeurs.filter(c=>c.n==-1).length;
  // le Gardien : à genoux, on ne le frappe plus, on fait fleurir ses bourgeons
  for(const q of['artificier','ninja','neige']){sauve.gardien=false;va('foret5',q,50);boss.etat='combat';h.inv=1e9;for(let k=1;k<3;k++){boss.inv=0;boss.act='attente';boss.pv=PV_BOSS/3*(3-k)+.5;boss.t=0;toucheBoss(boss.x,boss.y-60,1);o[q+'genou'+k]=boss.act=='repos'&&boss.bourgeons.length==2+k;const pv=boss.pv;toucheBoss(boss.x,boss.y-60,3);o[q+'epargne'+k]=boss.pv==pv;for(const f of[...boss.bourgeons])tape(f.x,boss.y);o[q+'fleurs'+k]=boss.act!='repos'&&coeursArene==k}
   boss.inv=0;boss.act='attente';boss.pv=.5;toucheBoss(boss.x,boss.y-60,1);o[q+'libre']=boss.etat=='libere'&&coeursArene==2}
  sauve.heros.push('renard');
  // le Cauchemar : reflets et brume
  va('songes5','renard',158);h.inv=1e9;av(300);parle=null;veilleuses[0].ok=true;cauchemar.faux=[-1,1].map(s=>({s,x:cauchemar.x+s*200,y:cauchemar.y,parti:0,prochaine:2}));const f0=cauchemar.faux[0];h.x=f0.x;h.y=12*T;h.tir=0;tire();av(30);o.reflet=f0.parti>0;
  cauchemar.brumes=[{x:cauchemar.a+200,d:1,partie:0}];av(80);const b=cauchemar.brumes[0];h.inv=0;h.vie=3;h.x=b.x;h.y=12*T;h.vy=0;av(3);o.brumePique=h.vie==2;h.inv=0;av(60);tape(b.x,12*T);o.brumePart=b.partie>0;
  // le Dino : boules qui roulent, rochers, freinage
  sauve.dino=false;va('sables5','ninja',168);h.inv=1e9;dino.etat='combat';dino.n=2;acteDino('tempete');const x0=h.x;let boules=0;for(let i=0;i<200;i++){pas(1/60);boules=Math.max(boules,piquants.filter(q=>q.k=='boule').length)}o.vent=Math.abs(h.x-x0)>60;o.boules=boules>0;piquants=[];acteDino('feinte');const dx=dino.x;av(59);o.freine=Math.abs(dino.x-dx)>60&&dino.act=='feinte';
  acteDino('charge');let roches=0;for(let i=0;i<400&&!roches;i++){pas(1/60);roches=piquants.filter(q=>q.k=='roche').length}o.roches=roches==4;av(200);o.rochesFinies=!piquants.some(q=>q.k=='roche');
  dino.n=0;coeursArene=0;for(let k=0;k<3;k++){dino.act='etourdi';fleurDino()}o.coeursDino=coeursArene==2;return o});
 dit('anciens face-à-face : nouveautés',Object.values(r).every(v=>v),JSON.stringify(Object.entries(r).filter(e=>!e[1])));await p.close()};
const royaumes=async()=>{const p=await ouvre();const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)},prend=q=>{rejoint(q);h.qui=q;h.def=HEROS[q]},met=(x,y,q='artificier')=>{K.d=K.g=K.s=0;prend(q);h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.mal=h.att=h.tir=h.mort=h.change=0;h.mortier=null;h.vole=false;h.bloc=0;h.d=1;h.inv=9};
  sauve.dialogues=Object.keys(DIALOGUES);const va=id=>{lance(null,id);annonceT=0;ennemis=[];stalactites=[]};
  va('village2');met(16.2,13);K.d=1;av(40);o.grilleFermee=h.x<17*T;met(12.4,13);frappe();av(20);o.torche=meca.torches[0].ok&&meca.grilles[0].ok;met(16.2,13);K.d=1;av(40);o.grilleOuverte=h.x>18*T;
  met(93.4,13);h.fus=3;tire();av(30);o.torcheFusee=meca.torches[3].ok;o.chrono=meca.minutes.c>10;av(60*14);o.torcheEteinte=!meca.torches[3].ok&&!('c'in meca.minutes);
  met(26.5,13);av(60);o.vapeur=h.y<8*T;met(62.5,13);h.d=1;frappe();av(20);o.dansLeMortier=!!h.mortier;let haut=0;for(let i=0;i<200;i++){pas(1/60);haut=Math.max(haut,13*T-h.y)}o.vol=haut>5*T&&h.x>72*T&&!h.mortier&&!h.vole;
  va('village3');met(7.6,16);const l=map[16][23],t=map[14][11];frappe();av(20);o.levier=l==0&&map[16][23]==2&&t==2&&map[14][11]==0;const a=mobiles.find(m=>m.v),y0=a.y;av(150);o.ascenseur=Math.abs(a.y-y0)>T;met(a.x/T+1,a.y/T);h.y=a.y;h.mob=a;av(90);o.porte=Math.abs(h.y-a.y)<3;
  va('village3');met(86,16);av(5);cp=109;const m={id:'village3',cp:109,score:0,pris:[],sauves:[],qui:'artificier',monde:plieRestauration()};commence('village3',m);o.reprise=meca.grilles[0].ok&&meca.grilles[1].ok&&!meca.grilles[2].ok;
  // au refuge : le gramophone est tout près de l'arrivée, annoncé une fois, et chaque disque joue
  sauve.disques=ORDRE.slice(0,6);sauve.disquesVus=0;lance(null,'refuge');o.disqueAnnonce=nouvelles.some(t=>t.includes('disque'));lance(null,'refuge');o.disqueUneFois=!nouvelles.some(t=>t.includes('disque'));o.gramoPres=Math.abs(GRAMO-N.depart)<3;residents=[];h.x=GRAMO*T;h.y=11*T;h.sol=true;o.disqueBouton=quoiFaire().nom=='Écouter un disque';o.disquesTous=ORDRE.slice(0,6).every(k=>{quoiFaire().fait();return disqueRefuge==k&&!!MORCEAUX[k]});quoiFaire().fait();o.disqueRetour=!disqueRefuge;sauve.disques=[];va('village3');
  // l'horloge : les quatre torches
  for(const t of meca.torches)if(t.g=='c')allumeTorche(t);av(30);o.horloge=meca.grilles.at(-1).ok&&N.grand[0]=='horloge';
  // devant une grille fermée, les torches hors de l'écran sont annoncées, et seulement elles
  {const vus=[],b=X.fillText;const dit=()=>{vus.length=0;X.fillText=m=>vus.push(m);mecasConsigne();X.fillText=b;return vus.join()};va('sables2');parle=null;met(129,solEn(129));o.torchesDiscret=!dit();ennemis=[];av(60*9);h.x=129*T;o.torchesLoin=dit().includes('en arrière');meca.torches.forEach(t=>t.ok=true);o.torchesRien=!dit();va('sables4');parle=null;o.tempete=meca.torches.every(t=>t.x>70*T&&t.x<89*T)}
  // le disque perdu : la DJ seulement
  const q=NIVEAUX.village2.secrets.findIndex(s=>s[4]=='echo');for(const x of['artificier','ninja','neige','gardien','renard']){va('village2');met(124.6,13,x);h.fus=3;frappe();av(30);tire();av(60);if(secretsVus.includes(q))o['disque_'+x]=false}va('village2');met(124,13,'dj');tire();av(60);o.disque=secretsVus.includes(q)&&sauve.disques.join()=='village';
  // la fausse paroi en chocolat : le Renard seulement
  va('confiseries2');met(91.6,14,'ninja');h.d=-1;K.g=1;av(60);o.chocolatFerme=h.x>90.5*T;met(91.6,14,'renard');tire();av(5);K.g=1;av(150);o.chocolatOuvert=secretsVus.includes(1);
  // les fusées reviennent d'elles-mêmes, tout doucement
  met(40,10);h.fus=0;caisses=[];av(60*7);o.fuseeSecours=h.fus==1;
  // ce qui attend un futur héros est dit autrement
  EQUIPE.length=1;va('village2');h.x=N.fin*T;h.y=solEn(N.fin)*T;secretsVus=[0,1];av(3);const d=sauve.niveaux.village2.reste;o.attend=d.pour.join()=='ninja,dj'&&/2 secrets attendent un futur héros/.test(manque('village2'))&&!/secret,|secrets,/.test(manque('village2').split('.')[0]);
  return o});for(const k in r)dit('royaumes : '+k,r[k]);
 const mots=async(o,n)=>{const q=await ouvre(o);const m=await q.evaluate(()=>{const mal=[];for(const id of ORDRE.flatMap(niveauxDe)){commence(id);prison=null;annonceT=0;for(const[x,y,t]of N.mots)if(motVisible(t))for(const d of[-VW/2+80,0,VW/2-80]){cam.x=clamp(x*T-VW/2-d,0,W*T-VW);cam.y=y*T-VH*.4;const v=[],f=X.fillText;X.fillText=(m,a)=>{const l=X.measureText(m).width/2;v.push(a-l>=cam.x-1&&a+l<=cam.x+VW+4)};dessineMots();X.fillText=f;if(!v.length||v.some(b=>!b))mal.push(id+' '+t.slice(0,20))}}return[...new Set(mal)].join()});dit('indications entières '+n,!m,m);
  const h1=await q.evaluate(()=>hautUtile()*innerHeight/VH);dit('dialogue sous la barre '+n,h1>=await q.evaluate(()=>$('jauge').getBoundingClientRect().bottom),''+h1);await q.close()};
 const{devices}=require('playwright');await mots(null,'ordinateur');await mots(devices['iPhone 13'],'téléphone');await mots(devices['iPhone 13 landscape'],'téléphone couché');
 // anciennes sauvegardes : rien ne se perd
 const f={fini:true,meilleur:30,restauration:80};await p.evaluate(f=>localStorage.setItem(CLE,JSON.stringify({v:1,appris:true,gardien:true,heros:['ninja','neige'],niveaux:{village:f,confiseries:f,cavernes:f,foret:f,songes:f},partie:{id:'songes',cp:62,score:3,pris:[],sauves:[],qui:'gardien'}})),f);await p.reload();await p.waitForTimeout(300);
 const s=await p.evaluate(()=>({niveaux:['village1','confiseries1','cavernes1','foret5','songes5'].every(k=>sauve.niveaux[k]?.restauration==80),finis:ORDRE.slice(0,5).every(k=>sauve.niveaux[k].fini),sables:ouvert('sables'),part:Math.round(sauve.niveaux.village.restauration)==26,partie:sauve.partie.id=='songes5'&&repriseValide(sauve.partie),premier:niveauOuvert('foret1')&&niveauOuvert('foret5')&&!niveauOuvert('foret3')&&entree('foret')=='foret1'}));for(const k in s)dit('ancienne partie : '+k,s[k]);
 await p.click('#suite');dit('ancienne partie : reprise',await p.evaluate(()=>N.id=='songes5'&&cp==62&&etat=='jeu'));await p.close()};
/* BLOOM : la grille des héros, les cœurs, les pièces cachées, les indications */
const bloom=async()=>{const p=await songesPret();dit('bloom : titre',await p.title()=='BLOOM : Le lutin artificier'&&await p.evaluate(()=>{ecranTitre();return HEROS.artificier.nom=='Bloom'&&/lutin artificier/.test($('titre').textContent)&&[...$('titre').querySelectorAll('.logo img')].every(i=>i.naturalWidth==1000)&&TITRES.paysage.im.naturalWidth==1672&&TITRES.portrait.im.naturalWidth==1024&&/couleurs au monde/.test($('txt').textContent)}));
 const r=await p.evaluate(()=>{const o={},va=id=>{lance(null,id);etat='jeu';annonceT=0;ennemis=[]};sauve.passages={};
  // cachés, puis découverts, puis retenus ; toutes les pièces du jeu ont un moyen d'être vues
  o.toutCache=true;o.toutTrouve=true;o.manques='';o.coeurs=true;o.sansVide=true;
  for(const id of ORDRE.flatMap(niveauxDe)){va(id);if(coeurs.length<1||coeurs.length>2)o.coeurs=false;for(const c of coeurs)if(at(Math.floor(c.x/T),Math.floor(c.y/T)))o.sansVide=false;
   for(const[n,c]of caseCachee)if(!estCache(c.x*T+24,c.y*T+24))o.toutCache=false;
   for(const q of passages){const c=[...caseCachee.values()].find(c=>c.p==q);h.x=c.x*T+24;h.y=(c.y+1)*T;h.mort=0;pasPassages(1/60);for(let i=0;i<200;i++)pasPassages(1/60);if([...caseCachee.values()].some(c=>c.p==q&&estCache(c.x*T+24,c.y*T+24))){o.toutTrouve=false;o.manques+=id+' '}}
   const n=passages.length;chargeNiveau(id);preparePassages();if(passages.some(q=>q.t<0))o.manques+='oubli '+id;if(caseCachee.size&&[...caseCachee.values()].some(c=>map[c.y][c.x]))o.manques+=' roche '+id}
  o.retenus=!o.manques;delete o.manques;
  // la carte n'est jamais modifiée par le dessin
  sauve.passages={};va('village2');cam.x=140*T;const m0=map.map(l=>l.join('')).join();rendu();o.carteIntacte=map.map(l=>l.join('')).join()==m0;
  // un mur que l'on casse dévoile ce qu'il cachait
  va('village1');met(94,10,'artificier');o.coffreCache=estCache(99*T,9.5*T);map[9][96]=map[8][96]=0;pasPassages(1/60);av(60);o.murCasse=!estCache(99*T,9.5*T);
  // anciennes parties : un secret déjà trouvé laisse sa pièce ouverte
  sauve.passages={};secretsVus=[1];preparePassages();o.dejaTrouve=!estCache(99*T,9.5*T);
  // les cœurs
  va('village1');const c=coeurs[0],nc=coeurs.length;h.x=c.x;h.y=c.y+20;h.vie=vieMax();pasCoeurs(1/60);o.coeurAttend=coeurs.length==nc;h.vie=1;pasCoeurs(1/60);o.coeurPris=coeurs.length==nc-1&&h.vie==2;sauvePartie();commence('village1',sauve.partie);o.coeurRetenu=coeurs.length==nc-1;const v={...sauve.partie};delete v.coeurs;commence('village1',v);o.anciennePartie=coeurs.length==nc;
  let dons=0;const alea0=Math.random;Math.random=()=>0;h.vie=1;const n0=coeurs.length;for(let i=0;i<5;i++)mercis({x:h.x+300,y:h.y,sol:h.y});dons=coeurs.length-n0;h.vie=vieMax();mercis({x:h.x,y:h.y,sol:h.y});Math.random=alea0;o.cadeaux=dons==2&&coeurs.length==n0+2;
  // les indications
  const lu=id=>{va(id);const l=[],f=X.fillText;X.fillText=m=>l.push(m);for(const m of N.mots){cam.x=m[0]*T-VW/2;dessineMots()}X.fillText=f;return l.filter(m=>m!='Zzz...').length};o.motsEtincelles=lu('village1')>1;o.motsRares=lu('cavernes1')>0&&['cavernes3','foret2','songes4','sables3','melodies3'].every(id=>!lu(id));
  va('sables3');met(82,solEn(82));o.indice=/dalles/.test(indice());ecranPause();o.boutonIndice=!$('aide').hidden;$('aide').click();o.indiceDit=/Indice : /.test($('txt').textContent)&&$('aide').hidden;$('suite').click();o.reprend=etat=='jeu';return o});for(const k in r)dit('bloom : '+k,r[k]);
 await p.evaluate(()=>{lance(null,'village1');etat='jeu';ennemis=[];met(20,11,'artificier');h.vie=2});await p.waitForTimeout(100);
 await p.keyboard.press('KeyE');const a=await p.evaluate(()=>({t:temps,x:h.x,n:$('equipe').children.length,e:etat,actif:$('equipe').querySelector('.actif').dataset.qui}));await p.waitForTimeout(300);dit('grille : ouverte, le jeu attend',a.n==4&&a.e=='choix'&&a.actif=='artificier'&&await p.evaluate(t=>temps==t,a.t),JSON.stringify(a));
 await p.keyboard.press('Escape');dit('grille : Échap annule',await p.evaluate(()=>etat=='jeu'&&h.qui=='artificier'&&$('choix').hidden&&$('ecran').hidden));
 await p.keyboard.press('KeyE');await p.waitForTimeout(80);await p.keyboard.press('ArrowRight');await p.keyboard.press('ArrowRight');await p.keyboard.press('Enter');await p.waitForTimeout(60);dit('grille : choisir au clavier',await p.evaluate(x=>h.qui=='neige'&&etat=='jeu'&&h.vie==2&&Math.abs(h.x-x)<30,a.x),await p.evaluate(()=>h.qui+etat));
 await p.waitForTimeout(400);await p.keyboard.press('KeyE');await p.waitForTimeout(80);await p.keyboard.press('Digit4');dit('grille : par numéro',await p.evaluate(()=>h.qui=='gardien'));
 await p.evaluate(()=>{ennemis=[];met(42,11,'ninja')});await p.keyboard.press('KeyE');dit('grille : trop grand dans un tunnel',await p.evaluate(()=>[...$('equipe').children].filter(b=>b.disabled).length==3));await p.close();
 const{devices}=require('playwright');for(const[o,n]of[[devices['iPhone 13'],'téléphone'],[devices['iPhone 13 landscape'],'téléphone couché'],[devices['iPhone SE'],'petit téléphone']]){const m=await songesPret(o);await m.evaluate(()=>{EQUIPE.splice(0,9,...TOUS);lance(null,'village1');etat='jeu';ennemis=[];$('ecran').hidden=true;document.body.classList.remove('seul')});await m.waitForTimeout(150);await m.tap('#bh');await m.waitForTimeout(260);
  dit('grille : tout tient, '+n,await m.evaluate(()=>[...$('equipe').children,$('annule')].every(b=>{const q=b.getBoundingClientRect();return q.top>=0&&q.left>=0&&q.bottom<=innerHeight&&q.right<=innerWidth&&q.height>=36})));if(shots)await m.screenshot({path:shots+'/grille '+n+'.png'});
  await m.tap('#annule');dit('grille : annuler, '+n,await m.evaluate(()=>etat=='jeu'&&h.qui=='artificier'));await m.tap('#bh');await m.waitForTimeout(260);await m.tap('[data-qui=dj]');dit('grille : toucher, '+n,await m.evaluate(()=>etat=='jeu'&&h.qui=='dj'));await m.close()}};
const pieges_=async()=>{const p=await ouvre(); // les pièges : bien posés, annoncés, franchissables sans une égratignure par le héros le plus lent
 const r=await p.evaluate(()=>{const o={};for(const q of TOUS)if(!EQUIPE.includes(q))rejoint(q);for(const k in DIALOGUES)sauve.dialogues.includes(k)||sauve.dialogues.push(k);
  const prend=q=>{h.qui=q;h.def=HEROS[q]},av=(n,f)=>{for(let i=0;i<n;i++){f?.(i);pas(1/60)}},va=(id,x,q)=>{lance(null,id);etat='jeu';parle=prison=scene=null;ennemis=[];stalactites=[];prend(q);h.x=x*T;h.y=solEn(Math.floor(x))*T;K.d=K.g=K.s=0};
  o.connus=Object.keys(PIEGES).every(id=>NIVEAUX[id]&&PIEGES[id].every(([k])=>CONSEILS[k]||k=='colle'));
  // jamais de piège là où l'on se tient pour libérer un héros
  {const pres=[];const eq=[...EQUIPE];EQUIPE.length=0;EQUIPE.push('artificier');for(const id in PIEGES){lance(null,id);if(prison)for(const q of pieges){const a=q.a??q.x-24,b=q.b??q.x+24,m=prison.r.mur?prison.r.mur*T:prison.x;if(b>m-5*T&&a<Math.max(m,prison.x)+3*T)pres.push(id+' '+q.k)}}EQUIPE.length=0;EQUIPE.push(...eq);prison=scene=null;o.rencontresLibres=!pres.length||pres.join()}
  // au sol : pour chacun, on essaie de partir à différents moments, avec ou sans saut
  const durs=[];let n=0;for(const id in PIEGES)PIEGES[id].forEach((l,i)=>{const[k,a,b]=l;if(!['jet','roue','cristal','plante','nuage','onde','colle'].includes(k))return;n++;const large=['roue','nuage','colle'].includes(k),fin=k=='onde'?a+(b>0?l[3]:0):large?b+1:a+1,deb=k=='onde'?a-(b<0?l[3]:0):a,s=N&&NIVEAUX[id].sol.find(s=>a>=s[0]&&a<=s[1]),x0=Math.max(s[0]+.6,deb-3.2),x1=Math.min(s[1]+.3,fin+.7,NIVEAUX[id].fin-.7);let ok=0,essais=0;
    for(const saut of[null,.6,1.2,1.8,2.4,3])for(let d=0;d<7;d+=.45){essais++;va(id,x0,'neige');const seul=pieges[i];pieges=[seul];temps=100;golem=null;for(let y=s[2]-7;y<s[2];y++)for(let x=Math.floor(x0)-1;x<=Math.ceil(x1)+1;x++)if(y>=0&&x>=s[0]&&x<=s[1])map[y][x]=0;av(Math.round(d*60));if(h.vie<3)continue;const dep=h.x;for(let f=0;f<60*7&&h.x<x1*T&&h.vie==3&&!h.mort;f++){const avant=(k=='roue'?seul.rx:k=='nuage'?seul.nx:k=='onde'?seul.ox==null?1e9:seul.x+seul.sens*(30+seul.ox):(a+.5)*T)-h.x;K.d=1;if(saut&&h.sol&&avant>0&&avant<saut*T){K.s=0;appui('s')}pas(1/60)}K.d=K.s=0;if(h.vie==3&&h.x>=x1*T)ok++;if(ok>5)break}
    if(ok<6)durs.push([id,...l,ok+'/'+essais].join(' '))});o.franchissables=!durs.length;o.durs=durs.join(' ; ');o.nombre=n;
  // chacun fait bien ce qu'il annonce
  va('village1',60.5,'artificier');h.inv=0;av(260);o.jetBlesse=h.vie<3;
  va('village1',114.5,'artificier');h.y=5*T;let bas=0;av(300,()=>{if(h.y>7*T)bas=1});o.rangeEtRevient=bas==1&&(av(280),true)&&[...Array(300)].some(()=>{pas(1/60);return map[5][114]==2});
  va('confiseries1',160,'neige');h.y=8*T;av(20);const tient=h.sol&&h.y==8*T;av(50);o.biscuitCede=tient&&h.y>8*T+10;av(220);o.biscuitRevient=map[8][160]==2;
  va('confiseries1',70,'artificier');K.d=1;av(18);const v=h.vx;h.x=74*T;av(20);o.caramel=h.vx<v*.7;K.d=0;
  va('cavernes1',70,'neige');av(20);o.cristalPrevient=h.vie==3&&pieges.find(p=>p.k=='cristal').etat=='tremble';av(60);o.cristalEclate=h.vie==2;
  va('foret1',62.5,'neige');av(20);const sauf=h.vie==3;av(40);o.plante=sauf&&h.vie==2;
  va('foret1',50,'gardien');const l=pieges.filter(p=>p.k=='liane')[1];h.y-=60;h.sol=false;[h.x,h.y]=boutLiane(l);h.y+=h.def.h*.75;pas(1/60);o.liane=h.liane==l;K.d=1;for(let i=0;i<400&&!(l.ang>.3&&Math.cos(l.t*1.75)>.3);i++)pas(1/60);K.s=0;appui('s');av(60);K.d=0;o.lianeLache=!h.liane&&h.x>53.5*T&&!h.mort;
  va('sables1',126.5,'artificier');av(60);o.enlise=h.enlise>.3&&h.vie==3;av(60);o.recrache=h.vie==2&&h.x<126*T;
  va('sables4',50,'artificier');const x=h.x;av(300);o.vent=h.x<x-60&&h.x>43*T-20;
  va('songes1',81.5,'renard');av(420);o.nuage=h.vie<3;va('melodies1',55,'dj');av(420);o.onde=h.vie<3;
  va('sables1',134,'neige');av(420);o.rocher=h.vie<3;va('village3',80,'neige');av(300);o.engrenage=h.vie<3;
  va('foret1',10,'neige');o.conseil=/jaillir/.test(indice());lance(null,'refuge');o.refugeTranquille=!pieges.length;return o});
 for(const k in r)if(k!='durs'&&k!='nombre')dit('pièges : '+k,r[k],k=='franchissables'?r.nombre+' pièges '+r.durs:'');await p.close()};
const epreuves=async()=>{const{resout,solo}=require('./robot_epreuves.js'),p=await ouvre();
 const r=await p.evaluate(([a,b])=>{window.requestAnimationFrame=()=>0;const resout=eval('('+a+')'),solo=eval('('+b+')'),o={fermees:ORDRE.every(r=>!epreuvePrete(r)&&NIVEAUX[r].epreuve)};EQUIPE.splice(0,9,...TOUS);o.pretes=0;
  const avant=JSON.stringify(sauve.niveaux);o.res=ORDRE.map(r=>[r,resout(NIVEAUX[r].epreuve)]);for(let i=0;i<400;i++)pas(1/60);o.gagnees=sauve.epreuves.length==7&&JSON.stringify(sauve.niveaux)==avant&&sauve.bourse>=7*PRIX_EPREUVE;
  o.seul=ORDRE.flatMap(r=>TOUS.map(q=>[r,q,solo(NIVEAUX[r].epreuve,q)])).filter(x=>x[2].fini);
  // le creux devant chaque fente : l'équipe en ressort toujours
  o.creux=ORDRE.every(r=>{const id=NIVEAUX[r].epreuve;return NIVEAUX[id].salles.filter(s=>s.k=='fente').every(s=>NIVEAUX[id].equipe.some(q=>{lance(null,id);h.change=0;prendHeros(q);h.x=(s.x+2.5)*T;h.y=13.9*T;K.g=1;for(let i=0;i<300&&!(h.sol&&h.y<=SOL_E*T+1);i++){if(h.sol||h.vy>-40&&h.air){K.s=0;appui('s')}pas(1/60)}K.g=0;K.s=0;return h.y<=SOL_E*T+1}))});
  // une partie reprise au dernier drapeau
  o.reprise=ORDRE.every(r=>{const id=NIVEAUX[r].epreuve,d=NIVEAUX[id].drapeaux.at(-1);lance(null,id);cp=d;sauvePartie();if(!repriseValide(sauve.partie))return false;commence(id,sauve.partie);return epr.herses.every(q=>q.x>cp||q.fixe&&!map[q.a][q.x])});
  sauve.partie={...sauve.partie,qui:TOUS.find(q=>!NIVEAUX[sauve.partie.id].equipe.includes(q))||'x'};o.intrus=!repriseValide(sauve.partie);
  commence('village');return o},[resout.toString(),solo.toString()]);
 dit('épreuves : fermées au début',r.fermees);for(const[k,v]of r.res)dit('épreuve '+k,v.fini,JSON.stringify(v));dit('épreuves : récompense, sans toucher au royaume',r.gagnees);dit('épreuves : jamais seul',!r.seul.length,JSON.stringify(r.seul));dit('épreuves : on ressort du creux',r.creux);dit('épreuves : partie reprise',r.reprise&&r.intrus);
 await p.close();const q=await ouvre();await q.evaluate(()=>{localStorage.setItem(CLE,JSON.stringify({v:1,appris:true,heros:['ninja','neige'],niveaux:{village:{fini:true,meilleur:5,restauration:80}}}))});await q.reload();await q.waitForTimeout(400);
 dit('épreuves : ancienne sauvegarde',await q.evaluate(()=>sauve.epreuves.length==0&&EQUIPE.length>=3&&epreuvePrete('village')&&!epreuvePrete('songes')));
 await q.evaluate(()=>{royaumeVu='village';ouvre('royaume',ecranTitre)});await q.click('.epreuve button');dit('épreuves : bouton de la page du royaume',await q.evaluate(()=>N.epreuve=='village'&&etat=='jeu'&&h.qui=='artificier'));
 await q.evaluate(()=>{h.x=(N.fin-1)*T;K.d=1});await q.waitForTimeout(6500);dit('épreuves : écran de fin',await q.isVisible('#suite')&&/lampion/.test(await q.textContent('#txt')));await q.click('#suite');dit('épreuves : retour au royaume',await q.isVisible('.epreuve.faite'));await q.close()};
const equilibre=async()=>{const p=await ouvre();const r=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)};EQUIPE.splice(0,9,...TOUS);sauve.dialogues=Object.keys(DIALOGUES);
  // dangers pour cent cases, selon la vitesse du royaume : la pente monte, avec des paliers
  const danger=id=>{commence(id);return(ennemis.length+pieges.length)/N.fin*100*tempoIci()},moy=l=>l.reduce((a,b)=>a+b,0)/l.length,C=ORDRE.map(r=>moy(niveauxDe(r).filter(k=>!/5$/.test(k)).map(danger)));o.courbe=C.map(x=>+x.toFixed(1));o.monte=C[0]==Math.min(...C)&&(C[0]+C[1])/2<(C[4]+C[5]+C[6])/3-1;
  o.drapeaux=Object.keys(EQUILIBRE).flatMap(id=>(EQUILIBRE[id].drapeaux||[]).filter(f=>{commence(id);cp=f;placeHeros(EQUIPE[0]);const y=h.y;av(2);return Math.abs(h.y-y)>3||pieges.some(q=>Math.abs((q.x??q.a)/T-f)<3)||(N.grilles||[]).some(g=>g[0]>f&&(N.torches||[]).some(t=>t[2]==g[3]&&t[0]<f))}).map(f=>id+f));
  o.creatures=ORDRE.flatMap(niveauxDe).every(id=>{commence(id);return ennemis.every(e=>Number.isFinite(e.x)&&(!solide(e.x,e.sol-20)||at(Math.floor(e.x/T),e.sol/T-1)==4)&&solide(e.x,e.sol+6))});
  commence('village2');etat='jeu';const tombe=()=>{h.inv=0;meurt();av(120)};tombe();tombe();o.pasTropTot=h.vie==vieMax();tombe();o.unCoeur=h.vie==vieMax()+1&&/encourage/.test(annonceTxt);compteurs();o.affiche=document.querySelectorAll('#vie svg').length==vieMax()+1;tombe();tombe();tombe();o.deuxCoeurs=h.vie==vieMax()+2;cp=N.drapeaux[1];tombe();o.repart=h.vie==vieMax();
  sauve.partie={id:'village1',cp:52,score:3,pris:[1],sauves:[0,3,17,17,16],qui:'artificier',monde:null};o.reprise=repriseValide(sauve.partie);commence('village1',sauve.partie);o.anciennes=sauves.length<=N.ennemis.length&&sauves.every(n=>n<N.ennemis.length)&&detail().creatures<=1;return o});
 for(const k of['monte','creatures','pasTropTot','unCoeur','affiche','deuxCoeurs','repart','reprise','anciennes'])dit('équilibre : '+k,r[k],k=='monte'?JSON.stringify(r.courbe):'');dit('équilibre : drapeaux sûrs',!r.drapeaux.length,r.drapeaux.join());await p.close()};
const partie=async()=>{const p=await ouvre();const r=await p.evaluate(async()=>{const o={},vide=()=>{sauve={...sauve,partie:null}};sauve.appris=sauve.intro=true;sauve.dialogues=Object.keys(DIALOGUES);
  // on quitte en route : enregistré, sans toucher à une autre partie ni aux fins de niveau
  vide();lance(null,'village1');gardePartie();o.rienAuDebut=!sauve.partie;pris=[0,1];score=2;gardePartie();o.enRoute=sauve.partie?.cp==N.depart&&repriseValide(sauve.partie);commence('village1',sauve.partie);o.reprend=score==2&&etinc.every(e=>e.n>1);
  sauve.partie={...sauve.partie,id:'foret2',cp:NIVEAUX.foret2.drapeaux[1]};lance(null,'village1');pris=[0];gardePartie();o.autreGardee=sauve.partie.id=='foret2';cp=N.drapeaux[0];gardePartie();o.apresDrapeau=sauve.partie.id=='village1';const ici=localStorage.getItem(CLE);localStorage.setItem(CLE,ici.replace('{','{"x":1,'));score=55;gardePartie();o.autreOnglet=JSON.parse(localStorage.getItem(CLE)).x==1&&sauve.partie.score!=55;localStorage.setItem(CLE,ici);
  vide();finT=1;gardePartie();o.pasALaFin=!sauve.partie;finT=0;lance(null,'ecole');pris=[0];gardePartie();lance(null,'refuge');pris=[0];gardePartie();o.niEcoleNiRefuge=!sauve.partie;
  // le code : aller-retour, vieux navigateurs, codes abîmés ou piégés
  lance(null,'village1');cp=N.drapeaux[1];sauve.bourse=321;sauve.niveaux.village={fini:true,meilleur:9,restauration:88};sauvePartie();const c=await codePartie(),m=JSON.stringify(sauve);o.court=c.length<2500;o.allerRetour=JSON.stringify(await litCode('Mon code : '+c.replace(/(.{40})/g,'$1\n')))==m;
  const CS=window.CompressionStream;window.CompressionStream=undefined;const v=await codePartie();window.CompressionStream=CS;o.vieux=v.startsWith('BLOOM0.')&&JSON.stringify(await litCode(v))==m;
  const code=d=>'BLOOM0.'+enTexte(new TextEncoder().encode(JSON.stringify(d)));o.abimes=(await Promise.all(['','bonjour',c.slice(0,60),'BLOOM1.AAAA',code({v:2,niveaux:{}}),code({v:1,niveaux:[]}),code({...sauve,creatures:['<img src=x>']}),code({...sauve,niveaux:{'\"><b>':{}}})].map(litCode))).every(x=>x===null);window.codeTest=c;return o});
 // comme un joueur : on repart de zéro, on colle le code, on confirme
 const c=await p.evaluate(()=>{const c=codeTest;etat='titre';localStorage.clear();return c});await p.reload();await p.waitForTimeout(300);r.efface=await p.evaluate(()=>jamaisJoue());await p.click('[data-page=partie]');await p.fill('#soncode','n’importe quoi');await p.click('#reprend');await p.waitForTimeout(100);r.refuse=/pas complet/.test(await p.textContent('#reprenddit'));
 await p.fill('#soncode',c);await p.click('#reprend');await p.waitForTimeout(150);r.annonce=/1 royaume terminé sur 7, 321/.test(await p.textContent('#reprenddit'));await p.click('#reprend');await p.waitForTimeout(700);r.retrouvee=await p.evaluate(()=>sauve.bourse==321&&repriseValide(sauve.partie)&&sauve.partie.id=='village1'&&$('suite').textContent=='Continuer l’aventure');
 await p.click('#suite');await p.waitForTimeout(200);await p.evaluate(()=>{pris.push(5);score=77});await p.reload();await p.waitForTimeout(300);r.enQuittant=await p.evaluate(()=>sauve.partie?.score==77);
 for(const k in r)dit('partie : '+k,r[k]);await p.close()};
// l'application : la copie hors ligne contient tous les fichiers du jeu, et rien ne vient d'un autre site
const installer=async()=>{const fs=require('fs'),R=__dirname+'/../';let ok=true;try{require('child_process').execFileSync(process.execPath,[__dirname+'/liste_hors_ligne.js','verifie'])}catch{ok=false}dit('hors ligne : liste à jour (sinon : node outils/liste_hors_ligne.js)',ok);const m=JSON.parse(fs.readFileSync(R+'manifest.webmanifest','utf8'));dit('icônes présentes',m.icons.every(i=>fs.existsSync(R+i.src)));dit('aucun fichier extérieur',!/(src|href)="https?:/.test(fs.readFileSync(R+'index.html','utf8')));
 const p=await ouvre();dit('installation cachée hors de son adresse',await p.evaluate(()=>{ouvre('partie',ecranTitre);return $('installe').hidden&&!chezLui}));await p.close()};
const tous={bloom,equilibre,partie,installer,epreuves,pieges:pieges_,bossNouveau,grandHorloge:()=>grands(['horloge']),grandGateau:()=>grands(['gateau']),grandCristal:()=>grands(['coeurCristal']),royaumes,parcours1:()=>parcours('artificier'),parcours2:()=>parcours('ninja'),regles,fin,vues,musique,signatures,ninja,confiseries,cavernes,etincelles,ecrans,foret,etape5,refuge,vivant,rencontres,songes,songesRenard,songesParcours,sables,sablesParcours,melodies,melodiesParcours12:()=>melodiesParcours(['melodies1','melodies2']),melodiesParcours3:()=>melodiesParcours(['melodies3']),melodiesParcours4:()=>melodiesParcours(['melodies4']),menuHaut,ciel,songesCarte,intro,ecole,berto:bertoT},seul=process.env.SEUL?.split(',');
await Promise.all(Object.keys(tous).filter(k=>!seul||seul.includes(k)).map(k=>tous[k]()));if(!seul||seul.includes('vie'))await vie();// seul, pour mesurer la vitesse correctement
await b.close();console.log(rate?rate+' problème(s)':'Tout est bon');process.exit(rate?1:0)})()
