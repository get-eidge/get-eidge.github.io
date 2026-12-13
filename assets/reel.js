/* Logo reel — each mark builds itself with a motion that says something about it */
(function(){
  const host=document.querySelector('.page-logos .marks-h');if(!host||!Element.prototype.animate)return;
  const box=document.createElement('div');box.className='lgr';box.setAttribute('aria-hidden','true');host.appendChild(box);
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS='http://www.w3.org/2000/svg';
  const EO='cubic-bezier(.16,1,.3,1)',EB='cubic-bezier(.34,1.56,.64,1)',EIO='cubic-bezier(.65,0,.35,1)',EI='cubic-bezier(.55,0,1,.45)';
  let D=null,anims=[],H=1,W=1,P=[],Q=[],svg=null,timer=0,idx=0,running=false,visible=true;
  const R=(a,b)=>{const r=[];for(let i=a;i<=b;i++)r.push(i);return r};
  const S=l=>(Array.isArray(l)?l:[l]).map(i=>i).filter(i=>P[i]);
  const run=(el,kf,o)=>{const a=el.animate(kf,Object.assign({fill:'both',easing:EO},o));anims.push(a);return a};
  const org=(el,o)=>{el.style.transformOrigin=o||'50% 50%'};
  // ---------- intro primitives (on outer g) ----------
  const hide=(l)=>S(l).forEach(i=>run(P[i],[{opacity:0},{opacity:0}],{duration:1}));
  const pop=(l,d=0,st=45,dur=520)=>S(l).forEach((i,k)=>{org(P[i]);run(P[i],[{transform:'scale(0)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.6},{transform:'scale(1)',opacity:1}],{duration:dur,delay:d+k*st})});
  const rise=(l,d=0,st=35,dur=620,f=.22)=>S(l).forEach((i,k)=>run(P[i],[{transform:`translateY(${H*f}px)`,opacity:0},{transform:'translateY(0)',opacity:1}],{duration:dur,delay:d+k*st}));
  const fade=(l,d=0,st=20,dur=500)=>S(l).forEach((i,k)=>run(P[i],[{opacity:0},{opacity:1}],{duration:dur,delay:d+k*st,easing:'linear'}));
  const grow=(l,d=0,ax='y',o='50% 100%',dur=650,st=60)=>S(l).forEach((i,k)=>{org(P[i],o);run(P[i],[{transform:`scale${ax.toUpperCase()}(0)`},{transform:`scale${ax.toUpperCase()}(1)`}],{duration:dur,delay:d+k*st,easing:EO})});
  const wipe=(l,d=0,dir='l',dur=700,st=60)=>{const m={l:'inset(0 100% 0 0)',r:'inset(0 0 0 100%)',b:'inset(100% 0 0 0)',t:'inset(0 0 100% 0)'}[dir];
    S(l).forEach((i,k)=>run(P[i],[{clipPath:m},{clipPath:'inset(0 0 0 0)'}],{duration:dur,delay:d+k*st,easing:EIO}))};
  const slide=(l,d=0,dx=0,dy=0,dur=700,st=60,e=EB)=>S(l).forEach((i,k)=>run(P[i],[{transform:`translate(${dx*W}px,${dy*H}px)`,opacity:0},{opacity:1,offset:.25},{transform:'translate(0,0)',opacity:1}],{duration:dur,delay:d+k*st,easing:e}));
  const drop=(l,d=0,st=70,dur=760,h=.7)=>S(l).forEach((i,k)=>run(P[i],[
      {transform:`translateY(${-H*h}px)`,opacity:0,easing:EI},{transform:'translateY(0)',opacity:1,offset:.5,easing:EO},
      {transform:`translateY(${-H*.07}px)`,offset:.7,easing:EI},{transform:'translateY(0)',offset:.85,easing:EO},
      {transform:`translateY(${-H*.015}px)`,offset:.93,easing:EI},{transform:'translateY(0)',opacity:1}],{duration:dur,delay:d+k*st}));
  const spinIn=(l,d=0,deg=-180,dur=800)=>S(l).forEach(i=>{org(P[i]);run(P[i],[{transform:`rotate(${deg}deg) scale(.2)`,opacity:0},{transform:'rotate(0) scale(1)',opacity:1}],{duration:dur,delay:d,easing:EO})});
  const fly=(l,d=0,dx=-.6,dy=.6,rot=-25,dur=900)=>S(l).forEach(i=>{org(P[i]);run(P[i],[{transform:`translate(${dx*W}px,${dy*H}px) rotate(${rot}deg) scale(.6)`,opacity:0},{opacity:1,offset:.2},{transform:'translate(0,0) rotate(0) scale(1)',opacity:1}],{duration:dur,delay:d,easing:EO})});
  const roll=(l,d=0,st=70,dur=800)=>S(l).forEach((i,k)=>{org(P[i]);run(P[i],[{transform:`translateX(${-W*.25}px) rotate(-360deg)`,opacity:0},{opacity:1,offset:.3},{transform:'translateX(0) rotate(0)',opacity:1}],{duration:dur,delay:d+k*st,easing:EO})});
  const draw=(l,d=0,dur=1000,st=80,sw=.006)=>S(l).forEach((i,k)=>{const g=Q[i],p=g.querySelector('path');const s=p.cloneNode();
      s.setAttribute('fill','none');s.setAttribute('stroke','currentColor');s.setAttribute('stroke-width',Math.max(W,H)*sw);g.appendChild(s);const L=Math.ceil(s.getTotalLength()+1);s.style.strokeDasharray=L+' '+L;
      run(s,[{strokeDashoffset:L,opacity:1},{strokeDashoffset:0,opacity:1,offset:.8},{strokeDashoffset:0,opacity:0}],{duration:dur,delay:d+k*st,easing:EIO});
      run(p,[{opacity:0},{opacity:0,offset:.6},{opacity:1}],{duration:dur,delay:d+k*st,easing:'linear'});});
  // ---------- idle loops (on inner g, so they stack on top of the intro) ----------
  const loop=(l,kf,dur,d=0,o,alt=true,st=0)=>S(l).forEach((i,k)=>{org(Q[i],o);run(Q[i],kf,{duration:dur,delay:d+k*st,iterations:Infinity,direction:alt?'alternate':'normal',easing:'ease-in-out',fill:'none'})});
  const sway=(l,d,deg=6,o='50% 100%',dur=900,st=120)=>loop(l,[{transform:`rotate(${-deg}deg)`},{transform:`rotate(${deg}deg)`}],dur,d,o,true,st);
  const spin=(l,d,dur=4000,o='50% 50%',dir=1)=>S(l).forEach(i=>{org(Q[i],o);run(Q[i],[{transform:'rotate(0)'},{transform:`rotate(${360*dir}deg)`}],{duration:dur,delay:d,iterations:Infinity,easing:'linear',fill:'none'})});
  const bob=(l,d,dy=.04,dur=700,st=110)=>loop(l,[{transform:'translateY(0)'},{transform:`translateY(${-H*dy}px)`}],dur,d,'50% 50%',true,st);
  const drift=(l,d,dx=.03,dur=900,st=150)=>loop(l,[{transform:`translateX(${-W*dx}px)`},{transform:`translateX(${W*dx}px)`}],dur,d,'50% 50%',true,st);
  const pulse=(l,d,s=1.15,dur=500,st=0)=>loop(l,[{transform:'scale(1)'},{transform:`scale(${s})`}],dur,d,'50% 50%',true,st);
  const twinkle=(l,d)=>S(l).forEach(i=>{org(Q[i]);run(Q[i],[{transform:'rotate(0) scale(1)'},{transform:'rotate(45deg) scale(1.25)',offset:.15},{transform:'rotate(90deg) scale(1)',offset:.3},{transform:'rotate(90deg) scale(1)'}],{duration:1500,delay:d,iterations:Infinity,easing:'ease-in-out',fill:'none'})});
  const blink=(l,d)=>S(l).forEach(i=>{org(Q[i]);run(Q[i],[{transform:'scaleY(1)'},{transform:'scaleY(.1)',offset:.06},{transform:'scaleY(1)',offset:.12},{transform:'scaleY(1)'}],{duration:1500,delay:d,iterations:Infinity,fill:'none'})});
  const flick=(l,d,st=90)=>S(l).forEach((i,k)=>run(Q[i],[{opacity:1},{opacity:.15,offset:.05},{opacity:1,offset:.1},{opacity:.3,offset:.13},{opacity:1,offset:.17},{opacity:1}],{duration:1700+k*130,delay:d+k*st,iterations:Infinity,easing:'steps(1,end)',fill:'none'}));
  const flickIn=(l,d=0,st=110)=>S(l).forEach((i,k)=>run(P[i],[{opacity:0},{opacity:1,offset:.1},{opacity:0,offset:.2},{opacity:1,offset:.35},{opacity:.2,offset:.45},{opacity:1}],{duration:600,delay:d+k*st,easing:'steps(1,end)'}));
  const wobble=(l,d,deg=7,o='50% 100%')=>S(l).forEach(i=>{org(Q[i],o);run(Q[i],[{transform:'rotate(0)'},{transform:`rotate(${-deg}deg)`,offset:.1},{transform:`rotate(${deg}deg)`,offset:.2},{transform:`rotate(${-deg*.6}deg)`,offset:.3},{transform:`rotate(${deg*.4}deg)`,offset:.4},{transform:'rotate(0)',offset:.5},{transform:'rotate(0)'}],{duration:1600,delay:d,iterations:Infinity,fill:'none'})});
  const tip=(l,d,deg=-14,o='0% 100%')=>S(l).forEach(i=>{org(Q[i],o);run(Q[i],[{transform:'translateY(0) rotate(0)'},{transform:`translateY(${-H*.05}px) rotate(${deg}deg)`,offset:.25},{transform:`translateY(${-H*.05}px) rotate(${deg}deg)`,offset:.5},{transform:'translateY(0) rotate(0)',offset:.75},{transform:'translateY(0) rotate(0)'}],{duration:1500,delay:d,iterations:Infinity,easing:'ease-in-out',fill:'none'})});
  const jump=(l,d,st=80)=>S(l).forEach((i,k)=>run(Q[i],[{transform:'translateY(0)'},{transform:`translateY(${-H*.08}px)`,offset:.15,easing:'ease-in'},{transform:'translateY(0)',offset:.3},{transform:'translateY(0)'}],{duration:1400,delay:d+k*st,iterations:Infinity,easing:'ease-out',fill:'none'}));
  // steam wisps rising from a point (fractions of the logo box)
  const steam=(fx,fy,d=600,n=3,sp=.05)=>{for(let k=0;k<n;k++){const p=document.createElementNS(NS,'path'),x=fx*W+(k-(n-1)/2)*sp*W,y=fy*H,h=H*.16;
      p.setAttribute('d',`M${x} ${y} c ${-h*.18} ${-h*.25} ${h*.18} ${-h*.5} 0 ${-h*.75} s ${-h*.18} ${-h*.5} 0 ${-h*.75}`);p.setAttribute('fill','none');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width',Math.max(W,H)*.009);p.setAttribute('stroke-linecap','round');svg.appendChild(p);
      run(p,[{transform:'translateY(0)',opacity:0},{opacity:.9,offset:.3},{transform:`translateY(${-H*.12}px)`,opacity:0}],{duration:1400,delay:d+k*330,iterations:Infinity,easing:'ease-out'});}};
  // ---------- per-logo recipes ----------
  const T={
    '01':()=>{grow(1,0,'y','50% 100%',600);grow(0,180,'x','0% 50%',600);slide(3,320,.15,.2,650);spinIn(2,560,-200,800);twinkle(2,1450)},
    '02':()=>{drop(0,0,0,800,.9);rise([1,4,2,5,6,3],420,45);bob(0,1300,.04,600)},
    '03':()=>{slide([0,1,2],0,-.35,0,700,110,EO);drift([0,1,2],900,.012,500,120)},
    '04':()=>{grow([10,0,9],0,'y','50% 100%',600,50);grow([1,2,11,3,12],120,'y','50% 100%',600,60);rise([4,5,6,7,8],380,50);fade(R(13,21),700,20);sway([0,1,9,10],1000,7,'50% 100%',900,90);sway([2,3,11,12],1000,-7,'50% 100%',1000,90)},
    '05':()=>{pop(0,0,0,650);pop(1,450);pop(2,550);grow(4,500,'x','0% 50%',500);rise(R(5,23),600,22,520,.18);wobble(0,1000,6,'50% 100%');blink(1,900)},
    '06':()=>{wipe([23,24],0,'l',700,80);wipe([0,1,2,3],250,'b',700,40);pop([5],350);fade([6,8,21,22],450);pop([4,7],500,60);rise(R(25,38),550,35,560,.18);fade(R(9,20),800);drift([23,24],1000,.02,800,200);pulse([0,1],1100,1.05,700)},
    '08':()=>{grow(0,0,'y','50% 100%',650);pop([12,13,14],400,70);grow(15,350,'y','50% 100%',600);wipe(R(16,19),100,'l',650,70);rise(R(1,11),450,30,520,.2);sway(15,1100,5,'50% 100%',800);drift(R(16,19),900,.018,650,120)},
    '09':()=>{wipe([0,1,2],0,'l',800,140);drift([0,1,2],1200,.01,600,150)},
    '10':()=>{draw(0,0,900);spinIn(1,200,-220,900);rise(R(2,9),400,40);spin(1,1300,5000)},
    '11':()=>{pop(9,0,0,420);grow(1,150,'y','50% 100%',650);pop(0,520,0,620);rise(R(10,18),550,35,520,.18);fade(R(19,22),800);fade(R(2,8),850);sway([0,1],1250,3,'50% 100%',1200);steam(.56,.02,900,3,.06)},
    '12':()=>{flickIn([0,1,2,3,4],0,130);flick([0,1,2,3,4],1200,160)},
    '14':()=>{wipe(0,0,'l',900);pulse(0,1100,1.03,800)},
    '15':()=>{wipe(0,0,'b',900);wipe(1,450,'l',500);pop([2,3,4],550,50);spin([2,3,4],1200,4000,'50% 50%');slide(5,600,.2,0,700);slide(6,650,-.2,0,700);drift([5,6],1300,.025,1100,300);pop([7,8],750,80);bob([7,8],1300,.025,350,150)},
    '16':()=>{draw(0,0,1100,0,.004);wipe(R(1,8),300,'l',650,50);fade(R(9,27),700,15);sway(0,1300,2.5,'60% 100%',1100)},
    '17':()=>{wipe(0,0,'b',650);run(P[0],[{transform:`translateY(${H*.12}px)`},{transform:`translateY(${-H*.05}px)`,offset:.6},{transform:'translateY(0)'}],{duration:700,delay:450,easing:EO,composite:'add'});fade([1,2],800);bob(0,1300,.03,600)},
    '18':()=>{grow(0,0,'x','0% 50%',600);rise([1,2,3,4],350,60);pulse(0,1100,1.04,450)},
    '20':()=>{wipe(0,0,'l',850);S([1,2,3,4,5]).forEach((i,k)=>run(P[i],[{transform:`translateX(${(.5-[0.05,.27,.5,.72,.95][k])*W*.9}px)`,opacity:0},{transform:'translateX(0)',opacity:1}],{duration:800,delay:450,easing:EO}));bob([1,2,3,4,5],1300,.035,800,140)},
    '21':()=>{draw(0,0,1200,0,.005);draw(3,350,900,0,.005);drop([2,1,4],750,90,700,.4);bob([1,2,4],1500,.03,500,120)},
    '22':()=>{drop(R(0,5),0,70,750,.8);wipe(R(6,12),450,'r',700,30);jump(R(0,5),1300,70)},
    '24':()=>{fly(0,0,-.7,.7,-30,1000);fade(2,700);bob(0,1100,.035,800);sway(0,1100,3,'50% 50%',1200,0)},
    '27':()=>{slide(0,0,-.3,0,750,0,EO);run(Q[0],[{transform:'rotate(0)'},{transform:'rotate(-14deg)',offset:.3},{transform:'rotate(8deg)',offset:.6},{transform:'rotate(0)'}],{duration:800,delay:750,fill:'none'});rise(R(1,10),400,35)},
    '28':()=>{run(P[0],[{clipPath:'polygon(0 0,0 0,0 0,0 0)'},{clipPath:'polygon(0 0,200% 0,0 200%,0 0)'}],{duration:1000,easing:EIO});pulse(0,1200,1.02,900)},
    '29':()=>{run(P[0],[{transform:'scale(0,0)'},{transform:'scale(1.15,.85)',offset:.5},{transform:'scale(.92,1.08)',offset:.7},{transform:'scale(1)'}],{duration:700,easing:EO});org(P[0],'50% 100%');pop([1,2,3],450,40);drop(R(4,13),400,45,650,.45);jump(R(4,13),1300,70);wobble(0,1500,3,'50% 100%');blink([1,2],1000)},
    '33':()=>{rise(R(0,9),0,70,900,.12);fade(R(10,63),650,8,600)},
    '35':()=>{run(P[0],[{transform:`translate(${-W*.15}px,${H*.25}px) scale(.7)`,opacity:0},{transform:'translate(0,0) scale(1)',opacity:1}],{duration:850,easing:EO});org(P[0]);rise(R(1,7),350,45);bob(0,1000,.03,500);sway(0,1000,2,'30% 100%',500,0)},
    '36':()=>{rise(3,0,0,600,.15);pop(2,250);drop(0,350,0,700,.5);pop(1,550);wipe(R(28,52),500,'l',500,15);fade([...R(4,27),...R(53,79)],750,6);tip(0,1400,-12,'10% 100%')},
    '37':()=>{drop(1,0,0,650,.6);drop(0,280,0,650,.6);rise(R(2,8),500,45);bob(0,1300,.015,500)},
    '38':()=>{roll(R(19,24),0,70,800);pop([...R(10,18),...R(0,9)],450,25,420);spin(21,1400,2600)},
    '39':()=>{draw(0,0,1100,0,.004);wipe(R(1,13),450,'l',450,30);pulse(0,1300,1.03,700)},
    '40':()=>{slide(1,0,-.3,0,650,0,EO);slide(0,120,0,-.6,650,0,EO);slide(2,240,.3,0,650,0,EO);fade(R(3,20),650,12)},
    '41':()=>{spinIn(0,0,-270,1000);pop(R(1,13),450,30,420);spin(0,1100,6000)},
    '44':()=>{pop(0,0,0,600);grow(3,150,'y','50% 100%',500);grow(1,250,'y','50% 100%',550);rise([4,5,6,7,2,8,9],400,40);twinkle(0,1000)},
    '45':()=>{rise([3,4,5,6,2],0,60);grow([1,0],250,'y','50% 100%',650,120);bob(4,1100,.05,500);pulse([1,0],1100,1.04,600)},
    '46':()=>{wipe([8,9],0,'l',600,80);slide(0,250,0,.35,700,0,EO);rise(R(1,7),450,40);drift([8,9],900,.012,600,200);bob(0,1100,.025,700)},
  };
  const ORDER=['01','06','18','11','24','04','41','22','15','02','35','12','08','37','21','29','44','10','28','36','03','16','46','20','38','05','40','14','27','09','33','45','39','17'];
  const DUR=2700;
  function clear(){anims.forEach(a=>a.cancel());anims=[];box.textContent='';}
  function show(k){clear();const d=D[k];W=d.w;H=d.h;const pad=Math.max(W,H)*.04;
    svg=document.createElementNS(NS,'svg');svg.setAttribute('viewBox',`${-pad} ${-pad} ${W+2*pad} ${H+2*pad}`);svg.setAttribute('preserveAspectRatio','xMidYMid meet');
    P=[];Q=[];d.p.forEach(dd=>{const g=document.createElementNS(NS,'g'),q=document.createElementNS(NS,'g'),p=document.createElementNS(NS,'path');p.setAttribute('d',dd);q.appendChild(p);g.appendChild(q);g.style.transformBox=q.style.transformBox='fill-box';svg.appendChild(g);P.push(g);Q.push(q);});
    box.appendChild(svg);if(!reduce&&T[k])T[k]();}
  function next(){if(!running)return;const k=ORDER[idx%ORDER.length];idx++;show(k);timer=setTimeout(()=>{if(!running)return;const a=svg.animate([{opacity:1},{opacity:0}],{duration:140,fill:'forwards'});a.onfinish=next;},reduce?2200:DUR);}
  function start(){if(running||!D||!visible||document.hidden)return;running=true;next();}
  function stop(){running=false;clearTimeout(timer);anims.forEach(a=>a.pause());}
  new IntersectionObserver(es=>{visible=es[0].isIntersecting;visible?start():stop();}).observe(box);
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  const SRC=document.currentScript&&document.currentScript.src;fetch(SRC?SRC.replace(/reel\.js/,'reel.json'):'assets/reel.json').then(r=>r.json()).then(j=>{D=j;start();}).catch(()=>{});
  window.__reel={show:k=>{running=false;clearTimeout(timer);show(k)},keys:ORDER};
})();
