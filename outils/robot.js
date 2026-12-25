// Vérifie que le niveau reste faisable et que les règles marchent. Usage : node outils/robot.js [dossier de captures]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(),shots=process.argv[2];const url='file://'+path.join(__dirname,'..','index.html');let rate=0;
const ouvre=async o=>{const c=await b.newContext(o||{viewport:{width:1100,height:640}}),p=await c.newPage();await p.addInitScript(()=>{addEventListener('DOMContentLoaded',()=>{const t=(a,v)=>v?Actions.appuie('robot',a):Actions.relache('robot',a);window.K={set d(v){t('droite',v)},set g(v){t('gauche',v)},set s(v){t('sauter',v)}};window.appui=()=>t('sauter',1)})});p.on('pageerror',e=>{rate++;console.log('ERREUR',e.message)});await p.goto(url);await p.waitForTimeout(400);return p};
const dit=(n,ok,x='')=>{if(!ok)rate++;console.log(ok?'ok  ':'RATE',n,x)};
const parcours=async qui=>{const p=await ouvre();await p.click('#niveaux button');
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
const regles=async()=>{const p=await ouvre();await p.click('#niveaux button');
 const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)},met=(x,y,q)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.mal=h.att=h.tir=h.change=0;h.d=1;K.d=K.g=K.s=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}if(h.qui!=q)throw Error('changement bloqué en '+x)};
  ennemis=[];met(93,10,'ninja');tire();av(40);o.murIntact=map[9][96]==3;met(93,10,'artificier');tire();av(60);o.murCasse=map[9][96]==0;
  met(37,11,'artificier');K.d=1;av(60);o.tropGrand=h.x<39*T;met(37,11,'ninja');K.d=1;av(60);K.d=0;o.tunnel=h.x>40*T;o.secret=secretsVus.length==1;const q=h.qui;h.x=42*T;h.change=0;changeHeros();o.pasDePlace=h.qui==q;
  met(95,10,'ninja');K.d=1;for(let i=0;i<150&&h.y>6*T+1;i++){if(h.sol||h.accroche&&h.vy>0){K.s=0;appui('s')}pas(1/60)}av(40);o.grimpe=h.y<=6*T+1&&h.x>96*T;
  const cible=()=>nouvelEnnemi(99,'goutte',h.x+60,[0,170,h.y/T]);met(80,10,'ninja');ennemis=[cible()];frappe();av(15);o.coup=!ennemis.length&&libres.length>0;ennemis=[cible()];ennemis[0].x+=130;h.att=0;tire();av(30);o.shuriken=!ennemis.length;
  met(80,10,'artificier');h.inv=0;h.vie=3;ennemis=[cible()];ennemis[0].x=h.x+5;av(1);o.degats=h.vie==2;
  ennemis=[];met(104.5,10,'ninja');K.d=1;av(40);K.d=0;o.sauve=sauve.partie?.cp==105&&sauve.partie.qui=='ninja';return o});
 for(const k in r)dit(k,r[k]);
 await p.reload();await p.waitForTimeout(400);if(shots)await p.screenshot({path:shots+'/reprise.png'});await p.click('#suite');dit('continuer',await p.evaluate(()=>cp==105&&h.qui=='ninja'&&etat=='jeu'));dit('couleurs gardées',await p.evaluate(()=>taches.length>3&&secretsVus.length==1&&pourcent()>5));
 await p.evaluate(()=>{localStorage.setItem(CLE,'{"v":1,"partie":{"id":"rien"}}')});await p.reload();await p.waitForTimeout(300);dit('sauvegarde abîmée',await p.isHidden('#suite'));
 await p.evaluate(()=>localStorage.setItem(CLE,'{"v":1,"partie":{"id":"village","cp":52,"score":4,"pris":[1],"tues":[0],"qui":"ninja"},"niveaux":{"village":{"fini":true,"meilleur":9}}}'));await p.reload();await p.waitForTimeout(300);await p.click('#suite');dit('ancienne sauvegarde',await p.evaluate(()=>cp==52&&sauves[0]===0));
 dit('100 % possible',await p.evaluate(()=>ORDRE.every(id=>{commence(id);for(const z of zones)colore(z.x,z.y,90);etinc.forEach(e=>pris.push(e.n));[...ennemis].forEach(libere);const a=pourcent();N.secrets.forEach(([a,b,c,d])=>chercheSecrets({x:(a+1)*T,y:(d+1)*T}));return a==85&&pourcent()==100})));await p.close()};
const fin=async()=>{const p=await ouvre();await p.click('#niveaux button');await p.evaluate(()=>{ennemis=[];h.x=164*T;h.y=10*T;score=12;K.d=1});await p.waitForTimeout(6500);if(shots)await p.screenshot({path:shots+'/fin.png'});dit('écran de fin',await p.isVisible('#ecran')&&await p.isVisible('#suite')&&await p.evaluate(()=>sauve.niveaux.village.meilleur>=12&&bilan.total<100));await p.click('#go');dit('rejouer',await p.evaluate(()=>etat=='jeu'&&!finT));await p.close()};
const musique=async()=>{const p=await ouvre();
 const r=await p.evaluate(async()=>{const o=[];for(const nom in MORCEAUX)for(const pc of[0,20,100]){const c=new OfflineAudioContext(1,44100*18,44100),g=c.createGain();g.gain.value=.6;g.connect(c.destination);const m=MORCEAUX[nom];for(let n=0;n<64;n++)Musique.croche(c,g,m,n,n*30/m.tempo,pc);const d=(await c.startRendering()).getChannelData(0);let max=0,s=0;for(const v of d){max=Math.max(max,Math.abs(v));s+=v*v}o.push([pc,+max.toFixed(2),+Math.sqrt(s/d.length).toFixed(3)])}
  return{o,mesures:Object.values(MORCEAUX).every(m=>m.accords.length==m.melodie.length&&m.melodie.every(l=>l.length==8))}});
 dit('musique sans saturation',r.mesures&&r.o.every(x=>x[1]<.9&&x[2]>.01),JSON.stringify(r.o));
 await p.click('#niveaux button');await p.waitForTimeout(900);dit('musique lancée',await p.evaluate(()=>Musique.pas>1));await p.click('#zik');const a=await p.evaluate(()=>Musique.pas);await p.waitForTimeout(500);dit('musique coupée',await p.evaluate(a=>Musique.pas<=a+1&&son&&sauve.musique===false,a));await p.close()};
const signatures=async()=>{const p=await ouvre();await p.click('#niveaux button');await p.evaluate(()=>{ennemis=[];cam.x=75*T;h.x=80*T;h.y=10*T;colore(79*T,7*T,230,'gerbe');changeHeros();h.x=84*T;h.change=0;tire();setTimeout(()=>{h.x=90*T;frappe()},650)});await p.waitForTimeout(900);if(shots)await p.screenshot({path:shots+'/signatures.png'});await p.close()};
const confiseries=async()=>{const p=await ouvre();await p.click('#niveaux button:nth-child(2)');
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
 const g=await ouvre();await g.click('#niveaux button:nth-child(2)');
 const s=await g.evaluate(()=>{const o={},av=(n,f)=>{for(let i=0;i<n;i++){f?.();pas(1/60)}},prend=q=>{for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}};ennemis=[];
  for(const q of EQUIPE){prend(q);for(const tenu of[0,1]){h.x=21.9*T;h.y=15*T;h.vx=0;h.vy=100;h.sol=false;K.s=tenu;h.buf=0;let m=99;av(70,()=>m=Math.min(m,h.y/T));o['gelée '+q+(tenu?' tenu':'')]=16-m}}
  K.s=0;prend('artificier');h.x=51.8*T;h.y=14*T;h.vy=0;h.sol=true;K.d=1;av(60);o.lutinBloque=h.x<53*T;K.d=0;
  for(const k of['bonbon','macaron','guimauve']){const e=nouvelEnnemi(99,k,h.x-80,[40,52,14]);ennemis=[e];toucheEnnemi(e,2);if(!libres.some(l=>l.k==k))o.rate=k}return o});
 dit('gelée et créatures',s['gelée artificier tenu']>6&&s['gelée artificier']>4&&s.lutinBloque&&!s.rate,JSON.stringify(s));
 const vue=async(n,x,y,c,q)=>{await g.evaluate(([x,y,c,q])=>{commence('confiseries');annonceT=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}h.x=x*T;h.y=y*T;h.inv=30;temps=1;cam.x=h.x+70-VW/2;cam.y=clamp(h.y-VH*.62,-300,H*T-VH);if(c)for(const t of c)colore(t[0]*T,t[1]*T,t[2],t[3]||'rond');if(c?.length>1){const e=ennemis.filter(e=>Math.abs(e.x-h.x)<500);e.slice(0,2).forEach(libere)}},[x,y,c,q]);await g.waitForTimeout(700);if(shots)await g.screenshot({path:shots+'/c_'+n+'.png'})};
 await vue('depart',12,17,null,'ninja');await vue('couleurs',46,14,[[46,8,1400],[46,12,1400]],'ninja');await vue('fissure',80,14,[[80,10,500,'gerbe']],'artificier');await vue('gelees',108,12,[[110,10,900],[116,12,600]],'ninja');await vue('haut',142,2,[[142,2,700],[146,4,700]],'ninja');await vue('descente',156,6,[[156,8,900],[160,8,600]],'artificier');
 await g.close();const {devices}=require('playwright');const m=await ouvre(devices['iPhone 13']);dit('titre visible sur téléphone',await m.evaluate(()=>{const e=$('ecran'),b=document.querySelector('#niveaux button:last-child').getBoundingClientRect();return b.bottom<=innerHeight&&b.right<=innerWidth}));if(shots)await m.screenshot({path:shots+'/m_titre.png'});await m.tap('#niveaux button:nth-child(2)');await m.evaluate(()=>{colore(6*T,12*T,900);ennemis[0].x=9*T});await m.waitForTimeout(4000);if(shots)await m.screenshot({path:shots+'/m_jeu.png'});await m.close()};
const vie=async()=>{const p=await ouvre();await p.click('#niveaux button');
 const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++){h.inv=1;pas(1/60)}};ennemis=[];av(120);o.grisSansVie=!papillons.length&&!zones.some(z=>z.vie);
  h.x=12*T;colore(12*T,10*T,700);av(400);o.fleurs=zones.filter(z=>z.vie==1&&z.fleur).length>4;o.papillons=papillons.length>0&&papillons.length<=PAPILLONS_MAX;
  const m=plieRestauration();commence('village',{id:'village',cp:52,score:0,pris:[],sauves:[],qui:'ninja',monde:m});o.fleursGardees=zones.filter(z=>z.vie==1&&z.fleur).length>4;
  for(const id of ORDRE){commence(id);for(const z of zones)colore(z.x,z.y,90);const t=performance.now();for(let i=0;i<300;i++){h.inv=1;pas(1/60);rendu()}o['ms_'+id]=(performance.now()-t)/300}return o});
 dit('vie',r.grisSansVie&&r.fleurs&&r.papillons&&r.fleursGardees&&r.ms_village<16&&r.ms_confiseries<16,JSON.stringify(r));
 for(const[id,x]of[['village',30],['confiseries',30]]){await p.evaluate(([id,x])=>{commence(id);annonceT=0;h.x=x*T;h.y=solEn(x)*T;h.inv=0;ennemis=[];cam.x=h.x-VW/2;cam.y=h.y-VH*.62;colore((x+1)*T,h.y-60,750)},[id,x]);await p.waitForTimeout(6500);if(shots)await p.screenshot({path:shots+'/v_'+id+'.png'})}await p.close()};
const ninja=async()=>{const p=await ouvre({viewport:{width:1100,height:640}});await p.click('#niveaux button');
 const f=async(n,fn)=>{await p.evaluate(fn);await p.waitForTimeout(260);if(shots)await p.screenshot({path:shots+'/n_'+n+'.png',clip:{x:200,y:180,width:560,height:340}})};
 await f('debout',()=>{changeHeros();ennemis=[];h.x=34*T;h.y=11*T});await p.evaluate(()=>{h.x=39.2*T});await f('tunnel',()=>{K.d=1});
 await p.evaluate(()=>{K.d=0;h.x=94*T;h.y=10*T;h.sol=true;h.vy=0});await p.waitForTimeout(900);await f('mur',()=>{K.d=1;h.x=95.6*T;h.y=7.3*T;h.vy=0;h.sol=false});dit('accroché',await p.evaluate(()=>!!h.accroche));
 await f('coup',()=>{K.d=0;h.x=84*T;h.y=10*T;frappe();h.att=.12});await f('ko',()=>{meurt()});
 await p.evaluate(()=>{const c=document.createElement('canvas');c.id='bande';c.width=1000;c.height=170;c.style.cssText='position:fixed;left:0;top:0;z-index:99;background:#096';const g=c.getContext('2d');const A=HEROS.ninja.anims;[...A.course,...A.marche].forEach((n,i)=>{g.save();g.translate(60+i*108,150);g.scale(1.6,1.6);dessineHeros(g,HEROS.ninja,n);g.restore()});document.body.append(c)});if(shots)await p.locator('#bande').screenshot({path:shots+'/n_bande.png'});await p.close()};
const vues=async()=>{const p=await ouvre();if(shots)await p.screenshot({path:shots+'/titre.png'});await p.click('#niveaux button');await p.keyboard.press('KeyE');dit('touche E',await p.evaluate(()=>h.qui=='ninja'));
 dit('sources séparées',await p.evaluate(()=>{Actions.appuie('a','droite');Actions.appuie('b','droite');Actions.relache('a','droite');const x=Actions.tenue('droite');Actions.relache('b','droite');return x&&!Actions.tenue('droite')}));
 await p.evaluate(()=>{h.x=33*T;h.inv=9;h.fus=3;h.d=1;explose(27*T,7*T);tire();setTimeout(()=>{h.x=35*T;frappe();for(const e of [...ennemis])if(e.x<45*T)toucheEnnemi(e,9);ennemis.push({...nouvelEnnemi(90,'eteignoir',30*T,[26,38,11]),t:0},{...nouvelEnnemi(91,'goutte',28*T,[26,38,11]),t:0});libere({...ennemis.at(-2),x:38*T});libere({...ennemis.at(-1),x:40.5*T,y:9*T});libere({...nouvelEnnemi(92,'cloche',37*T,[26,38,11]),y:6*T})},500)});await p.waitForTimeout(1250);if(shots)await p.screenshot({path:shots+'/ninja.png'});await p.close();
 const {devices}=require('playwright');const m=await ouvre(devices['iPhone 13']);await m.tap('#niveaux button');await m.tap('#bh');dit('bouton héros',await m.evaluate(()=>h.qui=='ninja'));await m.waitForTimeout(300);if(shots)await m.screenshot({path:shots+'/mobile.png'});await m.close()};
await Promise.all([parcours('artificier'),parcours('ninja'),regles(),fin(),vues(),musique(),signatures(),ninja(),confiseries(),vie()]);await b.close();console.log(rate?rate+' problème(s)':'Tout est bon');process.exit(rate?1:0)})()
