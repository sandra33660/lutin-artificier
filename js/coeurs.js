/* Les cœurs à ramasser : un point de vie chacun. Si l'équipe est en pleine forme, le cœur reste là pour plus tard.
   Un par niveau, deux dans les plus longs ou les plus difficiles, toujours sur une plateforme. N.coeurs=[[colonne, ligne]] pour les placer à la main.
   De temps en temps, une créature libérée en offre un quand on en a besoin (deux par niveau au plus). */
let coeurs=[],coeursPris=[],offerts=0;
const COEUR_PIXELS=['.111.111.','122212221','123222221','122222221','122222221','.1222221.','..12221..','...121...','....1....'],DESSIN_COEUR=(()=>{const c=document.createElement('canvas');c.width=c.height=9;const g=c.getContext('2d');COEUR_PIXELS.forEach((l,y)=>[...l].forEach((p,x)=>{if(p=='.')return;g.fillStyle={1:'#2b101c',2:y>4?'#c22f3a':'#ec4e3e',3:'#fff4dc'}[p];g.fillRect(x,y,1,1)}));return c})();
const UN_SEUL=['village2','confiseries1','confiseries2','cavernes1','foret1','songes1','songes2','melodies2','sables1','melodies1','foret5'];
const COEUR_SECRET=['village3','confiseries4','cavernes4','foret3','songes5','sables3','melodies3']; // là, le second se cache dans une pièce secrète
function lieuxCoeurs(){if(N.paisible||N.ecole)return[];if(N.coeurs)return N.coeurs;
  const occupe=(x,y)=>[...(N.torches||[]),...(N.leviers||[])].some(([a,b])=>Math.abs(a-x)<1.6&&Math.abs(b-y)<3)||N.secrets.some(([a,b,c,d])=>x>=a-1&&x<=b+1&&y>=c-1&&y<=d+2)||N.caisses.some(([a,b])=>Math.abs(a-x)<1.5&&Math.abs(b-y)<3)||(N.trappes||[]).some(([a,b])=>x>=a&&x<=b),
   l=[...N.plat.map(([a,b,r])=>[(a+b)/2,r]),...N.sol.map(([a,b,r])=>[Math.floor((a+b)/2),r])].map(([x,r],i)=>[x,r-2,i<N.plat.length]).filter(([x,y])=>!(areneDe()&&x>areneDe()[0]-1&&x<areneDe()[1]+2)&&x>12&&x<N.fin-6&&y>0&&!at(Math.floor(x),y)&&!at(Math.floor(x),y+1)&&!caseCachee.has(Math.floor(x)+W*y)&&!occupe(x,y+2)),o=[];
  for(const q of UN_SEUL.includes(N.id)?[.55]:[.38,.76]){const x=q*N.fin,c=l.filter(c=>!o.some(k=>Math.abs(k[0]-c[0])<20)).sort((a,b)=>Math.abs(a[0]-x)+(a[2]?0:25)-Math.abs(b[0]-x)-(b[2]?0:25))[0];if(c)o.push([c[0],c[1]])}
  if(COEUR_SECRET.includes(N.id)){let m=null,md=-1;for(const c of caseCachee.values()){if(!at(c.x,c.y+1)||caseCachee.has(c.x+W*(c.y+1)))continue;const s=N.secrets.find(([a,b,e,f])=>c.y>=e-1&&c.y<=f+1&&c.x>=a-14&&c.x<=b+14);if(!s||s[5])continue;const d=Math.abs(c.x-(s[0]+s[1])/2);if(d>md&&d<9){md=d;m=[c.x,c.y]}}if(m)o[1]=m}return o}
function prepareCoeurs(dejaPris=[]){offerts=0;coeursPris=Array.isArray(dejaPris)?dejaPris.filter(Number.isInteger):[];coeurs=lieuxCoeurs().map(([x,y],n)=>({n,x:x*T+24,y:y*T+24,t:n})).filter(c=>!coeursPris.includes(c.n))}
const poseCoeur=(x,y,sol)=>coeurs.push({n:-1,x,y,vy:-330,sol,t:0}); // un cadeau, qui saute puis attend au sol
function pasCoeurs(dt){for(const c of coeurs){c.t+=dt;if(c.sol!=null){c.vy+=900*dt;c.y=Math.min(c.sol-30,c.y+c.vy*dt)}}
  if(h.mort||finT)return;coeurs=coeurs.filter(c=>{if(Math.abs(c.x-h.x)>h.def.l+24||c.y<h.y-h.def.h-22||c.y>h.y+14||c.t<.3&&c.sol!=null)return true;if(h.vie>=vieMax())return true;
    h.vie++;if(c.n>=0)coeursPris.push(c.n);bip(523,784,.2,'triangle',.1);bip(784,1175,.25,'triangle',.08,.12);for(let i=0;i<12;i++)parts.push({x:c.x,y:c.y,vx:rnd(-120,120),vy:rnd(-190,-20),t:.6,T:.6,c:i%2?'#ff8a9a':'#fff4dc',s:6,g:240,f:1});return false})}
function mercis(e){if(offerts<2&&h.vie<vieMax()&&Math.random()<(h.vie==1?.45:.15)){offerts++;poseCoeur(e.x,(e.vol?e.sol:e.y)-40,e.sol)}}
function dessineCoeurs(){for(const c of coeurs){if(!aLEcran(c.x,60)||estCache(c.x,c.y))continue;const plein=h.vie>=vieMax(),y=c.y+(calme?0:Math.sin(c.t*2.6)*4),k=4*(calme||plein?1:1+Math.max(0,Math.sin(c.t*5))*.09);X.globalAlpha=plein?.6:1;X.drawImage(DESSIN_COEUR,Math.round(c.x-4.5*k),Math.round(y-4.5*k),9*k,9*k);X.globalAlpha=1}}
