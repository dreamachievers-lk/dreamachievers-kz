/* Dream Achievers: меню, языки, анимация. Общий файл для всех страниц */
{
const root=document.documentElement,$$=(s,e=document)=>[...e.querySelectorAll(s)];

/* язык: русский текст лежит в самой странице, казахский и английский в window.TR */
const TR=window.TR||{};
const nodes=$$('[data-i]').map(e=>[e,e.dataset.i,e.innerHTML]),ruTitle=document.title;
const setLang=l=>{
  root.lang=l;
  nodes.forEach(([e,k,ru])=>{e.innerHTML=l==='ru'?ru:(TR[l]&&TR[l][k])||ru;});
  document.title=l==='ru'?ruTitle:(TR[l]&&TR[l].title)||ruTitle;
  $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===l));
};
let lang='ru';
try{const q=new URLSearchParams(location.search).get('lang'),s=localStorage.getItem('da-lang');lang=['ru','kk','en'].includes(q)?q:['kk','en'].includes(s)?s:'ru';if(q===lang)localStorage.setItem('da-lang',lang);}catch(e){}
setLang(lang);root.classList.remove('lz');
$$('.lang button').forEach(b=>b.addEventListener('click',()=>{setLang(b.dataset.l);try{localStorage.setItem('da-lang',b.dataset.l)}catch(e){}}));

/* то, что привязано к дате, само прячется или появляется */
const now=new Date();
$$('[data-until]').forEach(e=>{if(now>=new Date(e.dataset.until))e.remove();});
$$('[data-from]').forEach(e=>{if(now>=new Date(e.dataset.from))e.hidden=false;});

/* меню на телефоне */
const bar=document.querySelector('.bar'),bg=document.querySelector('.burger');
const menu=o=>{bar.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);if(o)root.style.setProperty('--bh',bar.getBoundingClientRect().bottom+'px');document.body.style.overflow=o?'hidden':'';};
bg.addEventListener('click',()=>menu(!bar.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);});
$$('.nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
matchMedia('(min-width:1201px)').addEventListener('change',()=>menu(false));

/* маршрут: линия и самолётик идут вместе с прокруткой */
const rt=document.getElementById('route');
if(rt){const d=rt.querySelector('.rh .d'),pl=rt.querySelector('.pl'),sv=rt.querySelector('.rh'),len=d.getTotalLength();
  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;let q=0;
  const go=()=>{q=0;const r=rt.getBoundingClientRect(),h=innerHeight;
    let p=still?1:Math.max(0,Math.min(1,(h*.82-r.top)/(r.height*.55+h*.25)));
    rt.style.setProperty('--p',p);
    const l=len*(.1+.88*p),a=d.getPointAtLength(l),b=d.getPointAtLength(Math.max(0,l-6)),k=sv.getBoundingClientRect().width/1200;
    d.style.strokeDasharray=l+' '+len;
    if(k){pl.style.left=a.x*k+'px';pl.style.top=a.y*k+'px';pl.style.transform='rotate('+(Math.atan2(a.y-b.y,a.x-b.x)*57.3+24)+'deg)';}};
  const ask=()=>{if(!q)q=requestAnimationFrame(go)};
  addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask);go();}

/* выбор программы IELTS: подсветить нужный билет */
$$('[data-pick]').forEach(b=>b.addEventListener('click',()=>{const c=document.getElementById(b.dataset.pick);c.classList.remove('hit');void c.offsetWidth;c.classList.add('hit','in');}));

/* задача SAT */
const qz=document.getElementById('quiz');
if(qz){const ok=qz.querySelector('.ok'),no=qz.querySelector('.no');
  $$('button',qz).forEach(b=>b.addEventListener('click',()=>{const y=b.dataset.a==='31';b.classList.add(y?'y':'x');ok.hidden=!y;no.hidden=y;}));}

/* письмо или скриншот целиком */
const lb=document.getElementById('lb');
if(lb){const im=lb.querySelector('img');
  document.addEventListener('click',e=>{const b=e.target.closest('[data-img]');if(!b)return;im.src=b.dataset.img;im.alt=b.getAttribute('aria-label')||'';lb.showModal();});
  lb.addEventListener('click',e=>{if(e.target!==im)lb.close();});}

/* появление при прокрутке */
const els=$$('.rv');
if('IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});
  els.forEach(e=>{const i=[...e.parentElement.children].filter(c=>c.classList.contains('rv')).indexOf(e);if(i>0)e.style.setProperty('--d',Math.min(i,5)*.08+'s');io.observe(e);});
}else els.forEach(e=>e.classList.add('in'));
}
