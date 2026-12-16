const d=document,h=d.querySelector('header'),b=d.querySelector('.menu'),n=d.querySelector('nav');
b.onclick=()=>b.setAttribute('aria-expanded',n.classList.toggle('open'));
n.querySelectorAll('a').forEach(a=>a.onclick=()=>{n.classList.remove('open');b.setAttribute('aria-expanded',false)});
const sc=()=>h.classList.toggle('s',scrollY>40);addEventListener('scroll',sc,{passive:true});sc();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
d.querySelectorAll('.rv').forEach(e=>io.observe(e));
const L=[...n.querySelectorAll('a')],so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)L.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
d.querySelectorAll('main section[id]').forEach(s=>so.observe(s));
const F=d.querySelectorAll('.faq details');F.forEach(x=>x.ontoggle=()=>{if(x.open)F.forEach(y=>{if(y!==x)y.open=false})});
