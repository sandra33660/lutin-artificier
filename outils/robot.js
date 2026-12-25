const {chromium,devices}=require('playwright');(async()=>{const b=await chromium.launch();const D=require('path').join(__dirname,'..');
const p=await b.newPage({viewport:{width:1100,height:640}});p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>m.type()=='error'&&console.log('C',m.text()));
await p.goto('file://'+D+'/index.html');await p.waitForTimeout(700);
await p.click('#go');
// robot : joue avec les vraies touches (aide : invincible aux ennemis pour tester le parcours seul)
const r=await p.evaluate(()=>{const log=[];let dead=0,last=0;for(let f=0;f<60*150&&etat=='jeu'&&!finT;f++){
 h.inv=1;K.d=1;K.g=0;const tx=Math.floor((h.x+60)/T),ty=Math.floor((h.y-4)/T);const vide=(x)=>{for(let y=Math.floor(h.y/T);y<H;y++)if(at(x,y))return false;return true};
 if(h.mort&&!last){dead++;log.push('mort '+(h.x/T|0))}last=h.mort;
 const mob=h.x>116*T&&h.x<129*T;if(mob&&h.sol&&!h.mob&&h.x>120*T&&!(mobile.x<123*T))K.d=0;
 if(mob&&h.mob&&mobile.x<124.6*T)K.d=0;
 const mur=solide(h.x+40,h.y-10);
 if(h.sol&&(mur||(vide(Math.floor((h.x+24)/T))&&K.d&&!(h.mob&&h.x<mobile.x+mobile.w-20)))){K.s=0;appui('s')}
 else if(!h.sol&&h.vy>120&&!h.boost&&h.fus>0&&(mur||(vide(Math.floor(h.x/T))&&h.y>8*T&&!mob))){K.s=0;appui('s')}
 pas(1/60)}
 return{log,dead,x:h.x/T,finT,t:temps,score}});console.log(JSON.stringify(r));
await b.close()})()
