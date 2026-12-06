/* depth scroll prototype: hero stays pinned while the work flies past toward the viewer */
(function(){
  const tr=document.querySelector('.depth-track'),hero=document.getElementById('top');if(!tr||!hero)return;
  const big=hero.querySelector('.h-big'),meta=hero.querySelector('.hx-meta'),edge=document.getElementById('edge');
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,on=()=>innerWidth>860&&!RM;
  let cur=0;
  function tick(){
    const h=tr.offsetHeight-innerHeight,tp=on()&&h>0?Math.min(1,Math.max(0,(scrollY-tr.offsetTop)/h)):0;
    cur+=(tp-cur)*.12;if(Math.abs(tp-cur)<.0005)cur=tp;
    if(window.__dp!==cur){window.__dp=cur;window.__dpc=true;}
    const t=Math.min(1,cur*1.6);
    if(big){big.style.transform=`translateZ(0) scale(${1+t*.35})`;big.style.opacity=String(1-t);}
    if(meta)meta.style.opacity=String(1-Math.min(1,cur*3));
    if(edge)edge.style.opacity=String(1-Math.min(1,cur*3));
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
