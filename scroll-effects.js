/* Scroll progress, staggered entrance and restrained 3D house-tour parallax. */
document.addEventListener('DOMContentLoaded',()=>{
  const progress=document.getElementById('scrollProgress');
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let framePending=false;
  const updateScrollEffects=()=>{
    const maxScroll=document.documentElement.scrollHeight-window.innerHeight;
    if(progress)progress.style.transform=`scaleX(${maxScroll>0?window.scrollY/maxScroll:0})`;
    if(!reduceMotion){
      document.querySelectorAll('.split-image,.gallery-item').forEach(element=>{
        const rect=element.getBoundingClientRect();
        if(rect.bottom<0||rect.top>window.innerHeight) return;
        const center=(rect.top+rect.height/2-window.innerHeight/2)/window.innerHeight;
        const depth=Math.max(-12,Math.min(12,-center*18));
        element.style.setProperty('--tour-y',`${depth}px`);
        if(element.classList.contains('split-image'))element.style.setProperty('--tour-rotate',`${Math.max(-1.5,Math.min(1.5,center*2.5))}deg`);
        if(element.classList.contains('gallery-item'))element.style.setProperty('--tour-tilt',`${Math.max(-1.2,Math.min(1.2,-center*2))}deg`);
      });
    }
    framePending=false;
  };
  const onScroll=()=>{if(!framePending){requestAnimationFrame(updateScrollEffects);framePending=true}};
  window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',onScroll,{passive:true});updateScrollEffects();
  const targets=document.querySelectorAll('main section,.room-card,.faq-list details');
  if(!('IntersectionObserver'in window)||reduceMotion){targets.forEach(element=>element.classList.add('is-visible'));return}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -48px 0px'});
  targets.forEach((element,index)=>{element.classList.add('reveal-on-scroll');if(element.classList.contains('room-card'))element.style.setProperty('--reveal-delay',`${(index%3)*90}ms`);observer.observe(element)});
});