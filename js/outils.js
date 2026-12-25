/* Petites fonctions partagées. T = taille d'une case du niveau, en pixels. */
const T=48;
const $=i=>document.getElementById(i);
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
