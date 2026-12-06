/* depth scroll prototype: scrolling flies through each "Sometimes" scene in turn */
(function(){
  const tr=document.querySelector('.depth-track'),hero=document.getElementById('top');if(!tr||!hero)return;
  const big=hero.querySelector('.h-big'),meta=hero.querySelector('.hx-meta'),edge=document.getElementById('edge');
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,on=()=>innerWidth>860&&!RM;
  const N=()=>window.__nScenes||10;
  function fit(){tr.style.height=on()?(N()*80+100)+'vh':'';}
  fit();addEventListener('resize',fit);
  let cur=.35,shown=0;
  function tick(){
    if(!on()){window.__dmode=0;if(window.__dp){window.__dp=0;window.__dpc=true;}requestAnimationFrame(tick);return;}
    window.__dmode=1;
    const h=tr.offsetHeight-innerHeight,pr=h>0?Math.min(1,Math.max(0,(scrollY-tr.offsetTop)/h)):0;
    const tp=.35+pr*(N()-.35);
    cur+=(tp-cur)*.12;if(Math.abs(tp-cur)<.0005)cur=tp;
    const idx=Math.min(N()-1,Math.floor(cur)),u=Math.min(1,cur-idx);
    if(idx!==shown&&window.__scene){shown=idx;window.__scene(idx);}
    if(window.__dp!==u){window.__dp=Math.max(.0001,u);window.__dpc=true;}
    const endF=idx===N()-1?Math.max(0,(u-.6)/.4):0;
    if(big){big.style.opacity=String(1-endF);big.style.transform=`scale(${1+endF*.3})`;}
    const early=Math.min(1,Math.max(0,(cur-.35)*4));
    if(meta)meta.style.opacity=String(1-early);
    if(edge)edge.style.opacity=String(1-early);
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
