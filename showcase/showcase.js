'use strict';

const controls = document.querySelector('.controls');
const categories = [...controls.querySelectorAll('[data-type]')];
const language = controls.querySelector('select');
const projects = [...document.querySelectorAll('article')];
const empty = document.querySelector('.empty');
const announcement = document.querySelector('[role=status]');
const en = document.documentElement.lang === 'en';

function renderSelection() {
  const params = new URLSearchParams(location.search);
  const type = categories.find(b => b.dataset.type === params.get('type'))?.dataset.type || 'all';
  const lang = ['it','en'].includes(params.get('lang')) ? params.get('lang') : 'all';
  language.value = lang;
  for (const button of categories) {
    button.setAttribute('aria-pressed', button.dataset.type === type);
  }
  let visible = 0;
  for (const p of projects) {
    p.hidden = (type !== 'all' && type !== p.dataset.category) || (lang !== 'all' && !p.dataset.language.split('-').includes(lang));
    if (!p.hidden) visible++;
  }
  empty.hidden = visible > 0;
  announcement.textContent = visible+' '+(en ? 'projects' : 'progetti');
  const query = new URLSearchParams();
  if (type !== 'all') query.set('type', type);
  if (lang !== 'all') query.set('lang', lang);
  document.querySelectorAll('.locales a').forEach(link => link.search = query.toString());
}

function filter(type, lang) {
  const page = new URL(location.pathname, location.origin);
  if (type !== 'all') page.searchParams.set('type', type);
  if (lang !== 'all') page.searchParams.set('lang', lang);
  if (page.href !== location.href) history.pushState(null, '', page);
  renderSelection();
}
categories.forEach(b => b.addEventListener('click', () => filter(b.dataset.type, language.value)));
language.addEventListener('change', () => filter(controls.querySelector('[aria-pressed=true]').dataset.type, language.value));
empty.querySelector('button').addEventListener('click', () => {
  filter('all', 'all');
  categories[0].focus();
});
addEventListener('popstate', renderSelection);
addEventListener('pageshow', renderSelection);
renderSelection();
controls.hidden = false;

// A single fixed-resolution drawing. No animation loop, third-party script or tracking.
function draw(canvas) {
  const ctx=canvas.getContext('2d');
  if (!ctx) return;
  const {sin,cos,PI}=Math;
  const W=850,H=340;
  ctx.scale(2,2);
  let seed=5;
  function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
  function glow(x,y,r,color) {
    const grad=ctx.createRadialGradient(x,y,0,x,y,r);
    grad.addColorStop(0,color);grad.addColorStop(1,'transparent');
    ctx.fillStyle=grad;ctx.fillRect(x-r,y-r,2*r,2*r);
  }
  glow(280,124,170,'#00557238');glow(565,200,215,'#4228994f');glow(700,107,117,'#7d15bd33');
  const spectrum=ctx.createLinearGradient(36,0,830,0);
  ['#00a4c6','#00ffdc','#15dbff','#4287ff','#6351ff','#ad62ff','#e491ff','#7731ec'].forEach((c,i)=>spectrum.addColorStop(i/7,c));
  ctx.globalCompositeOperation='lighter';
  ctx.fillStyle=spectrum;
  for(let n=0;n<1600;n++){
    const x=noise()*W, y=18+noise()*302;
    ctx.globalAlpha=noise()*.45*sin(PI*y/H);
    const r=noise()**4*1.35+.3;
    ctx.fillRect(x,y,r,r);
  }
  // Sweep individual fibres between four curved guides, using depth to change brightness.
  const path=(t,u)=>{
    const x=t*W, a=t*PI*3.35-1.6;
    const spin=a*.86+u*3.8;
    const y=170-60*sin(a-.12+u*1.25) + (33+23*sin(a*.74))*cos(spin-.2) + 27*sin(u*PI*2+a*.84+.7);
    return [x+22*sin(u*4+a*1.4),y];
  };
  ctx.strokeStyle=spectrum;
  for(let n=0;n<106;n++){
    const u=n/105;
    ctx.globalAlpha=(.28+.28*(.5+.5*cos(u*PI*4.5)))*(n%6===1?1.18:.82);
    ctx.lineWidth=n%4===0 ? 1.18 : .82;
    ctx.beginPath();
    for(let i=0;i<320;i++)ctx.lineTo(...path(i/319,u));
    ctx.stroke();
  }
  for(let i=0;i<12000;i++){
    const t=noise(),u=noise();
    const [x,y]=path(t,u);
    const s=.45+1.25*noise()**2;
    ctx.globalAlpha=.12+.59*noise();
    ctx.fillRect(x,y+(noise()-.5)*122*noise()**4,s,s);
  }
  ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
}
draw(document.querySelector('canvas'));
