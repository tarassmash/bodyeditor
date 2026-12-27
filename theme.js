(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const g=document.createElement('div');g.className='ny-garland';g.setAttribute('aria-hidden','true');
const C=['#f5cf7a','#ff4f6d','#6fd3ff','#8dffa8'];
for(let i=0,n=innerWidth<640?12:26;i<n;i++){const b=document.createElement('i');b.style.setProperty('--c',C[i%4]);b.style.animationDelay=-(i%5)*.4+'s';g.appendChild(b)}
document.body.appendChild(g);
if(still)return;
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;io.unobserve(t);t.classList.add('ny-show');t.classList.remove('ny-hide');setTimeout(()=>t.classList.remove('ny-show'),600)}}));
 document.querySelectorAll('.card,#screens .shot').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('ny-hide');io.observe(el)}});
}
})();
