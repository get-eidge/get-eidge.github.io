(function(){
const $=id=>document.getElementById(id),root=document.documentElement;
const clients=[["burger-king","Burger King",64],["qatar-foundation","Qatar Foundation",53.2],["qatar-museums","Qatar Museums",54.4],["doha-bank","Doha Bank",31.6],["alrajhi-group","Al Rajhi Group",50.9],["mobily","Mobily",64],["talaat-moustafa-group","Talaat Moustafa Group",64],["cinnabon","Cinnabon",35.9],["dar-alseha-hospital","Dar Alseha Hospital",62.8],["kimmco-isover","Kimmco Isover",21.1],["almadinah-chamber","Almadinah Almunawarah Chamber",39.4],["hrsd","Ministry of Human Resources",34.5]];
const work=[["qinwan","p033_0","Qinwan"],["rajhia-dates","p027_0","Rajhia Dates"],["troya","p013_0","Troya"],["rajh-endowment","p037_0","Rajh Endowment"]];
if($("grid"))$("grid").innerHTML=work.map(([s,t,n],i)=>`<a class="np-card" href="/work/${s}" data-r style="--i:${i%2}"><div class="img"><img src="/assets/thumb/${t}.webp" alt="${n} — brand identity by Sherif Eid" loading="lazy"></div><div class="cap"><span>${n}</span><span>Branding</span></div></a>`).join("");
if($("logos"))$("logos").innerHTML=clients.map(([f,n,h],i)=>`<li data-r style="--i:${i%4}"><img src="/assets/clients/${f}.webp" alt="${n}" loading="lazy" style="height:${h}%"></li>`).join("");
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
try{localStorage.removeItem("lang")}catch(e){}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".np [data-r]").forEach(el=>io.observe(el));
// home intro: same logo morph as before (sprite 8 cols, 53 frames, 684x178)
const ov=$("npIntro");if(!ov)return;
root.classList.add("np-fly");
const done=()=>{root.classList.remove("np-fly");ov.classList.add("out");root.classList.remove("hx-intro");setTimeout(()=>ov.remove(),700);};
if(matchMedia("(prefers-reduced-motion: reduce)").matches){done();return;}
ov.addEventListener("click",done);
const cv=ov.querySelector("canvas"),ctx=cv.getContext("2d"),D=Math.min(devicePixelRatio||1,2);
const mob=innerWidth<760;let W,H;const size=()=>{W=cv.width=Math.round(innerWidth*D);H=cv.height=Math.round(innerHeight*D);};size();addEventListener("resize",size);
const paper=getComputedStyle(ov).backgroundColor;ov.style.background="transparent";
const im=new Image();im.onload=()=>{
  const ink=()=>root.getAttribute("data-theme")==="dark"?"#f7f7f6":"#0e0e0e";
  const tint=c=>{const k=document.createElement("canvas");k.width=im.width;k.height=im.height;const g=k.getContext("2d");g.drawImage(im,0,0);g.globalCompositeOperation="source-in";g.fillStyle=c;g.fillRect(0,0,k.width,k.height);return k;};
  // glyph box of the last frame inside its 684x178 cell, and of eidge.png (421x164) in the header
  const fw=684,fh=178,GX=46,GY=10,GW=390,SW=fw-4,SH=fh-2;
  const io3=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
  const FS=200,FD=18,HOLD=180,FLY=750,T1=FS+52*FD+HOLD,T2=T1+FLY;
  let col=ink(),L=tint(col),G0=null,G1=null;const t0=performance.now();
  (function fr(now){if(!ov.isConnected)return;const e=now-t0;if(ink()!==col){col=ink();L=tint(col);}
    ctx.clearRect(0,0,W,H);
    const p=e<T1?0:Math.min(1,(e-T1)/FLY),q=io3(p);
    ctx.globalAlpha=1-Math.min(1,p*1.6);ctx.fillStyle=paper;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
    const f=Math.max(0,Math.min(52,Math.round((e-FS)/FD))),sx=(f%8)*fw,sy=Math.floor(f/8)*fh;
    let w=Math.min(W*(mob?.5:.22),fw*.62*D),h=w*SH/SW,x=(W-w)/2+w*.095*f/52,y=(H-h)/2-h*.06;
    if(p>0){
      if(!G0){const s=w/SW;G0={x:x+(GX-2)*s,y:y+(GY-1)*s,w:GW*s};
        ov.classList.add("flying");const lg=[...document.querySelectorAll(".nav .logo>*")].find(n=>n.getBoundingClientRect().width>0),r=lg&&lg.getBoundingClientRect();
        G1=!(r&&r.width)?{x:G0.x,y:G0.y,w:G0.w}:lg.tagName==="IMG"?{x:(r.left+r.width/421)*D,y:r.top*D,w:r.width*400/421*D}:{x:(r.left+r.width*GX/fw)*D,y:(r.top+r.height*GY/fh)*D,w:r.width*GW/fw*D};}
      const gx=G0.x+(G1.x-G0.x)*q,gy=G0.y+(G1.y-G0.y)*q,gw=G0.w+(G1.w-G0.w)*q,s=gw/GW;
      w=SW*s;h=SH*s;x=gx-(GX-2)*s;y=gy-(GY-1)*s;}
    ctx.globalAlpha=Math.min(1,e/FS);ctx.drawImage(L,sx+2,sy+1,SW,SH,x,y,w,h);ctx.globalAlpha=1;
    if(e>=T2){root.classList.remove("np-fly");ov.remove();done();return;}requestAnimationFrame(fr);})(t0);
};im.onerror=done;im.src="/assets/brand/morph.webp?v=2";
setTimeout(()=>{if(ov.isConnected)done()},6000);
})();
// home hero: split titles + looping project reveal (corner clip from bottom-left, slow zoom)
(function(){
const hh=document.querySelector('.np .hh');if(!hh)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
hh.querySelectorAll('[data-split]').forEach(t=>{let k=0;const words=t.textContent.trim().split(/\s+/);
  t.innerHTML=words.map(w=>'<span class="w">'+[...w].map(ch=>'<span class="m"><span class="l" style="--k:'+(k++)+'">'+ch+'</span></span>').join('')+'</span>').join(' ');});
// fit: one line on desktop, the long bottom title spans ~94% of the width; both share its size
const tt=[...hh.querySelectorAll('.hh-t')],bot=hh.querySelector('.hh-t.is-bot');
const fit=()=>{tt.forEach(t=>t.style.fontSize='100px');const w=bot.scrollWidth,W=hh.querySelector('.hh-in').clientWidth*.94;const fs=Math.max(40,Math.min(100*W/w,innerHeight*.15,W*.075));tt.forEach(t=>t.style.fontSize=fs+'px');};
fit();addEventListener('resize',fit);if(document.fonts)document.fonts.ready.then(fit);
const media=document.getElementById('hhMedia'),figs=[...media.querySelectorAll('.hh-fig')],base=figs[0].querySelector('img'),rest=figs.slice(1),N=rest.length;
const setC=(f,c)=>f.style.setProperty('--c',c),setS=(im,s)=>im.style.setProperty('--s',s);
const p2=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2, p1io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2, p1o=t=>1-(1-t)*(1-t);
const cl=(x)=>Math.max(0,Math.min(1,x));
const name=i=>{const f=i<0?figs[0]:rest[i];media.href=f.dataset.href;media.setAttribute('aria-label',f.dataset.name);};
if(reduce){hh.classList.add('go','done');rest.forEach(f=>setC(f,0));setS(base,1);return;}
rest.forEach(f=>{setC(f,0);setS(f.querySelector('img'),1.1)});setS(base,1.1);
const STG=.2,DUR=.8,HOLD=3,LOAD=DUR+STG*(N-1),LOOP=(N-1)*HOLD+HOLD+DUR;
let t0=null,vis=true,raf=0,last=-2;
new IntersectionObserver(e=>{vis=e[0].isIntersecting;},{threshold:0}).observe(hh);
function frame(now){raf=requestAnimationFrame(frame);if(!vis)return;const t=(now-t0)/1000;
  if(t<LOAD){setS(base,1.1-.1*p1o(cl(t/LOAD)));rest.forEach((f,i)=>{const s=i*STG;setC(f,p2(cl((t-s)/DUR)));setS(f.querySelector('img'),1.1-.1*p1o(cl((t-s)/(DUR+STG*(N-1-i)))));});return;}
  const u=(t-LOAD)%LOOP,half=(HOLD+DUR)/2,ph=(u%(2*half))/half;setS(base,1+.1*p1io(ph<=1?ph:2-ph));
  let top=-1;rest.forEach((f,i)=>{const s=i*HOLD;const c=p2(cl((u-s)/DUR));setC(f,c);setS(f.querySelector('img'),u<s?1.1:1.1-.1*p1io(cl((u-s)/(HOLD+DUR))));if(c>.5)top=i;});
  if(top!==last){last=top;name(top);}}
const start=()=>{if(t0!==null)return;hh.classList.add('go');setTimeout(()=>hh.classList.add('done'),2200);t0=performance.now()+200;raf=requestAnimationFrame(frame);};
// wait for the logo intro to finish
const H=document.documentElement;if(!document.getElementById('npIntro'))start();else{const mo=new MutationObserver(()=>{if(!document.getElementById('npIntro')||document.getElementById('npIntro').classList.contains('out')||document.getElementById('npIntro').classList.contains('flying')){mo.disconnect();start();}});mo.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});setTimeout(start,7000);}
})();

// intro paragraph: same space above (from "Graphic Designer") as below (to the Spotlight title)
(function(){const sv=document.querySelector('.np #services'),p=sv&&sv.querySelector('.intro-p'),h=document.querySelector('.np .hh-t.is-bot'),hh=document.querySelector('.np .hh'),s=document.querySelector('.np .spot-h');if(!p||!h||!hh||!s)return;
  const ty=e=>{const t=getComputedStyle(e).transform;return t&&t!=='none'?new DOMMatrix(t).m42:0},R=e=>{const r=e.getBoundingClientRect(),d=ty(e);return {top:r.top-d,bottom:r.bottom-d}};
  const fit=()=>{sv.style.setProperty('padding-top','0px','important');sv.style.marginTop='0px';const G=R(s).top-R(p).bottom,cur=R(p).top-R(h).bottom;sv.style.marginTop=(G-cur)+'px';};
  fit();addEventListener('resize',fit);addEventListener('load',fit);if(document.fonts)document.fonts.ready.then(fit);setTimeout(fit,400);})();
