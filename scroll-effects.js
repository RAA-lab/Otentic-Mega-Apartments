/* Premium motion, scroll progress and accessible reveal effects. */
document.addEventListener('DOMContentLoaded',()=>{
  const progress=document.getElementById('scrollProgress');
  let ticking=false;
  const updateProgress=()=>{
    const scrollable=document.documentElement.scrollHeight-window.innerHeight;
    if(progress)progress.style.transform=`scaleX(${scrollable>0?window.scrollY/scrollable:0})`;
    ticking=false;
  };
  window.addEventListener('scroll',()=>{if(!ticking){window.requestAnimationFrame(updateProgress);ticking=true}},{passive:true});
  updateProgress();
  const targets=document.querySelectorAll('main section,.room-card,.faq-list details');
  if(!('IntersectionObserver'in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches){targets.forEach(element=>element.classList.add('is-visible'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}
  }),{threshold:.12,rootMargin:'0px 0px -48px 0px'});
  targets.forEach((element,index)=>{element.classList.add('reveal-on-scroll');if(element.classList.contains('room-card'))element.style.setProperty('--reveal-delay',`${(index%3)*90}ms`);observer.observe(element)});
});