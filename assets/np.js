(function(){
const $=id=>document.getElementById(id),root=document.documentElement;
const clients=[["burger-king","Burger King"],["qatar-foundation","Qatar Foundation"],["qatar-museums","Qatar Museums"],["doha-bank","Doha Bank"],["alrajhi-group","Al Rajhi Group"],["mobily","Mobily"],["talaat-moustafa-group","Talaat Moustafa Group"],["cinnabon","Cinnabon"],["dar-alseha-hospital","Dar Alseha Hospital"],["kimmco-isover","Kimmco Isover"],["almadinah-chamber","Almadinah Almunawarah Chamber"],["hrsd","Ministry of Human Resources"]];
const work=[["qinwan","p033_0","Qinwan"],["rajhia-dates","p027_0","Rajhia Dates"],["troya","p013_0","Troya"],["rajh-endowment","p037_0","Rajh Endowment"]];
if($("grid"))$("grid").innerHTML=work.map(([s,t,n],i)=>`<a class="np-card" href="/work/${s}" data-r style="--i:${i%2}"><div class="img"><img src="/assets/thumb/${t}.webp" alt="${n} — brand identity by Sherif Eid" loading="lazy"></div><div class="cap"><span>${n}</span><span data-en="Branding" data-ar="هوية بصرية">Branding</span></div></a>`).join("");
if($("logos"))$("logos").innerHTML=clients.map(([f,n],i)=>`<li data-r style="--i:${i%6}"><img src="/assets/clients/${f}.webp" alt="${n}" loading="lazy"></li>`).join("");
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
function setLang(l){root.lang=l;root.dir=l==="ar"?"rtl":"ltr";
  document.querySelectorAll(".np [data-en]").forEach(el=>{el.innerHTML=el.dataset[l]});
  const b=$("lang");if(b){b.textContent=l==="ar"?"English":"عربي";b.setAttribute("aria-label",l==="ar"?"Switch to English":"التبديل إلى العربية");}
  store.set("lang",l);}
const q=new URLSearchParams(location.search).get("lang");
if((q||store.get("lang"))==="ar")setLang("ar");
if($("lang"))$("lang").addEventListener("click",()=>setLang(root.lang==="ar"?"en":"ar"));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
document.querySelectorAll(".np [data-r]").forEach(el=>io.observe(el));
// home intro: same logo morph as before (sprite 8 cols, 53 frames, 684x178)
const ov=$("npIntro");if(!ov)return;
const done=()=>{ov.classList.add("out");root.classList.remove("hx-intro");setTimeout(()=>ov.remove(),700);};
if(matchMedia("(prefers-reduced-motion: reduce)").matches){done();return;}
ov.addEventListener("click",done);
const cv=ov.querySelector("canvas"),ctx=cv.getContext("2d"),D=Math.min(devicePixelRatio||1,2);
const mob=innerWidth<760;let W,H;const size=()=>{W=cv.width=Math.round(innerWidth*D);H=cv.height=Math.round(innerHeight*D);};size();addEventListener("resize",size);
const im=new Image();im.onload=()=>{
  const ink=()=>root.getAttribute("data-theme")==="dark"?"#f7f7f6":"#0e0e0e";
  const tint=c=>{const k=document.createElement("canvas");k.width=im.width;k.height=im.height;const g=k.getContext("2d");g.drawImage(im,0,0);g.globalCompositeOperation="source-in";g.fillStyle=c;g.fillRect(0,0,k.width,k.height);return k;};
  let col=ink(),L=tint(col);const t0=performance.now();
  (function fr(now){if(!ov.isConnected)return;const e=now-t0;if(ink()!==col){col=ink();L=tint(col);}
    ctx.clearRect(0,0,W,H);
    const a=Math.min(1,e/300)*(1-Math.max(0,Math.min(1,(e-3600)/300)));
    const f=Math.max(0,Math.min(52,Math.round((e-500)/40))),fw=684,fh=178,sx=(f%8)*fw,sy=Math.floor(f/8)*fh;
    const w=Math.min(W*(mob?.5:.22),fw*.62*D),h=w*fh/fw;ctx.globalAlpha=a;ctx.drawImage(L,sx+2,sy+1,fw-4,fh-2,(W-w)/2+w*.095*f/52,(H-h)/2-h*.06,w,h);ctx.globalAlpha=1;
    if(e>3700){done();return;}requestAnimationFrame(fr);})(t0);
};im.onerror=done;im.src="/assets/brand/morph.webp?v=1";
setTimeout(()=>{if(ov.isConnected)done()},6000);
})();
