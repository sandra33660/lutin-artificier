// Vérifie que le niveau reste faisable et que les règles marchent. Usage : node outils/robot.js [dossier de captures]
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch(),shots=process.argv[2];const url='file://'+path.join(__dirname,'..','index.html');let rate=0;
const ouvre=async o=>{const c=await b.newContext(o||{viewport:{width:1100,height:640}}),p=await c.newPage();await p.addInitScript(()=>{addEventListener('DOMContentLoaded',()=>{const t=(a,v)=>v?Actions.appuie('robot',a):Actions.relache('robot',a);window.K={set d(v){t('droite',v)},set g(v){t('gauche',v)},set s(v){t('sauter',v)}};window.appui=()=>t('sauter',1)})});p.on('pageerror',e=>{rate++;console.log('ERREUR',e.message)});await p.goto(url);await p.waitForTimeout(400);return p};
const dit=(n,ok,x='')=>{if(!ok)rate++;console.log(ok?'ok  ':'RATE',n,x)};
const parcours=async qui=>{const p=await ouvre();await p.click('#go');
 const r=await p.evaluate(qui=>{if(h.qui!=qui)changeHeros();h.change=0;const morts=[];let avant=0;
  const vide=x=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};
  for(let f=0;f<60*120&&!finT;f++){h.inv=1;let D=1;if(h.mort&&!avant)morts.push(h.x/T|0);avant=h.mort;const m=mobiles[0],zone=h.x>116*T&&h.x<129*T;
   if(zone&&h.sol&&!h.mob&&h.x>120*T&&m.x>123*T)D=0;if(zone&&h.mob&&m.x<124.6*T)D=0;if(zone&&!h.sol&&h.x>m.x+90&&h.x<m.x+m.w&&h.vy>0)D=0;
   K.d=D;const mur=[10,60].some(y=>solide(h.x+h.def.l+21,h.y-y))||h.x>36.5*T&&h.x<39*T&&h.y>9*T;
   if(h.sol&&(mur||vide(Math.floor((h.x+24)/T))&&D&&!(h.mob&&h.x<m.x+m.w-20))){K.s=0;appui('s')}
   else if(!h.sol&&h.vy>90&&(h.accroche||h.air&&(h.fus>0||h.qui!='artificier')&&(mur||vide(Math.floor(h.x/T))&&h.y>8*T&&!zone))){K.s=0;appui('s')}
   pas(1/60)}
  return{fini:!!finT,morts,x:+(h.x/T).toFixed(1),s:+temps.toFixed(0),score}},qui);
 dit('parcours '+qui,r.fini,JSON.stringify(r));await p.close()};
const regles=async()=>{const p=await ouvre();await p.click('#go');
 const r=await p.evaluate(()=>{const o={},av=n=>{for(let i=0;i<n;i++)pas(1/60)},met=(x,y,q)=>{h.x=x*T;h.y=y*T;h.vx=h.vy=0;h.sol=true;h.mal=h.att=h.tir=h.change=0;h.d=1;K.d=K.g=K.s=0;for(let i=0;i<9&&h.qui!=q;i++){h.change=0;changeHeros()}if(h.qui!=q)throw Error('changement bloqué en '+x)};
  ennemis=[];met(93,10,'ninja');tire();av(40);o.murIntact=map[9][96]==3;met(93,10,'artificier');tire();av(60);o.murCasse=map[9][96]==0;
  met(37,11,'artificier');K.d=1;av(60);o.tropGrand=h.x<39*T;met(37,11,'ninja');K.d=1;av(60);K.d=0;o.tunnel=h.x>40*T;const q=h.qui;h.x=42*T;h.change=0;changeHeros();o.pasDePlace=h.qui==q;
  met(95,10,'ninja');K.d=1;for(let i=0;i<150&&h.y>6*T+1;i++){if(h.sol||h.accroche&&h.vy>0){K.s=0;appui('s')}pas(1/60)}av(40);o.grimpe=h.y<=6*T+1&&h.x>96*T;
  const cible=()=>nouvelEnnemi(99,'goutte',h.x+60,[0,170,h.y/T]);met(80,10,'ninja');ennemis=[cible()];frappe();av(15);o.coup=!ennemis.length;ennemis=[cible()];ennemis[0].x+=130;h.att=0;tire();av(30);o.shuriken=!ennemis.length;
  met(80,10,'artificier');h.inv=0;h.vie=3;ennemis=[cible()];ennemis[0].x=h.x+5;av(1);o.degats=h.vie==2;
  ennemis=[];met(104.5,10,'ninja');K.d=1;av(40);K.d=0;o.sauve=sauve.partie?.cp==105&&sauve.partie.qui=='ninja';return o});
 for(const k in r)dit(k,r[k]);
 await p.reload();await p.waitForTimeout(400);if(shots)await p.screenshot({path:shots+'/reprise.png'});await p.click('#suite');dit('continuer',await p.evaluate(()=>cp==105&&h.qui=='ninja'&&etat=='jeu'));
 await p.evaluate(()=>{localStorage.setItem(CLE,'{"v":1,"partie":{"id":"rien"}}')});await p.reload();await p.waitForTimeout(300);dit('sauvegarde abîmée',await p.isHidden('#suite'));await p.close()};
const fin=async()=>{const p=await ouvre();await p.click('#go');await p.evaluate(()=>{ennemis=[];h.x=164*T;h.y=10*T;score=12;K.d=1});await p.waitForTimeout(6500);if(shots)await p.screenshot({path:shots+'/fin.png'});dit('écran de fin',await p.isVisible('#ecran')&&await p.evaluate(()=>sauve.niveaux.village.meilleur>=12));await p.click('#go');dit('rejouer',await p.evaluate(()=>etat=='jeu'&&!finT));await p.close()};
const vues=async()=>{const p=await ouvre();if(shots)await p.screenshot({path:shots+'/titre.png'});await p.click('#go');await p.keyboard.press('KeyE');dit('touche E',await p.evaluate(()=>h.qui=='ninja'));
 dit('sources séparées',await p.evaluate(()=>{Actions.appuie('a','droite');Actions.appuie('b','droite');Actions.relache('a','droite');const x=Actions.tenue('droite');Actions.relache('b','droite');return x&&!Actions.tenue('droite')}));
 await p.evaluate(()=>{h.x=36*T;h.inv=9;explose(38*T,8*T)});await p.waitForTimeout(900);if(shots)await p.screenshot({path:shots+'/ninja.png'});await p.close();
 const {devices}=require('playwright');const m=await ouvre(devices['iPhone 13']);await m.tap('#go');await m.tap('#bh');dit('bouton héros',await m.evaluate(()=>h.qui=='ninja'));await m.waitForTimeout(300);if(shots)await m.screenshot({path:shots+'/mobile.png'});await m.close()};
await Promise.all([parcours('artificier'),parcours('ninja'),regles(),fin(),vues()]);await b.close();console.log(rate?rate+' problème(s)':'Tout est bon');process.exit(rate?1:0)})()
