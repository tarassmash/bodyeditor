(()=>{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const g=document.createElement('div');g.className='ny-garland';g.setAttribute('aria-hidden','true');
const C=['#f5cf7a','#ff4f6d','#6fd3ff','#8dffa8'];
for(let i=0,n=innerWidth<640?12:26;i<n;i++){const b=document.createElement('i');b.style.setProperty('--c',C[i%4]);b.style.animationDelay=-(i%5)*.4+'s';g.appendChild(b)}
document.body.appendChild(g);
if(still)return;
if('IntersectionObserver'in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;io.unobserve(t);t.classList.add('ny-show');t.classList.remove('ny-hide');setTimeout(()=>t.classList.remove('ny-show'),600)}}));
 document.querySelectorAll('.card,#screens a').forEach(el=>{if(el.getBoundingClientRect().top>innerHeight){el.classList.add('ny-hide');io.observe(el)}});
}
const c=document.createElement('canvas');c.id='ny-snow';c.setAttribute('aria-hidden','true');document.body.appendChild(c);
const x=c.getContext('2d');let w,h,f;
const size=()=>{w=c.width=innerWidth;h=c.height=innerHeight;f=Array.from({length:Math.min(60,w/24|0)},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.6,v:Math.random()*.6+.3}))};
let last=0;
const tick=t=>{requestAnimationFrame(tick);if(t-last<32)return;last=t;x.clearRect(0,0,w,h);x.fillStyle='rgba(235,244,255,.55)';x.beginPath();
 for(const p of f){p.y+=p.v*2;p.x+=Math.sin(p.y/60)*.5;if(p.y>h){p.y=-4;p.x=Math.random()*w}x.moveTo(p.x+p.r,p.y);x.arc(p.x,p.y,p.r,0,7)}x.fill()};
size();addEventListener('resize',size,{passive:true});requestAnimationFrame(tick);
})();
