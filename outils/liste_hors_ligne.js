// Met à jour, dans sw.js, la liste des fichiers gardés pour jouer sans Internet. À relancer dès qu'on ajoute un fichier au jeu.
const fs=require('fs'),R=__dirname+'/../',l=['./','manifest.webmanifest',...['css','js','images','polices'].flatMap(d=>fs.readdirSync(R+d).filter(f=>/\.(css|js|png|jpg|webp|woff2)$/.test(f)).sort().map(f=>d+'/'+f))];
const s=fs.readFileSync(R+'sw.js','utf8'),n=s.replace(/const FICHIERS=.*;/,'const FICHIERS='+JSON.stringify(l)+';');
if(process.argv[2]=='verifie')process.exit(s==n?0:1);fs.writeFileSync(R+'sw.js',n);console.log(l.length+' fichiers');
