// The Observatory: astrolabe chart, rotating sky, display options, CRT transitions
{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||(()=>{try{return localStorage.getItem('motion')==='0'}catch(e){return false}})();
if(still)document.documentElement.classList.add('still');
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const R=document.documentElement;
const opt=(id,key,cls,def)=>{const b=document.getElementById(id);let on=ls.get(key)?ls.get(key)==='1':def;
 const set=()=>{R.classList.toggle(cls,!on);b.setAttribute('aria-pressed',on);b.querySelector('b').textContent=on?'on':'off'};set();
 b.onclick=()=>{on=!on;set();ls.set(key,on?'1':'0')}};
opt('optVig','dm-vig','novig',true);
const back=document.getElementById('back');
const out=document.createElement('div');out.className='outfade';out.setAttribute('aria-hidden','true');document.body.appendChild(out);
document.querySelectorAll('a[href="index.html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
 try{sessionStorage.setItem('dm-return','1')}catch(err){}
 const go=()=>{location.href='index.html#glx'};
 if(still){go();return}document.body.style.transformOrigin=`50% ${scrollY+innerHeight/2}px`;document.documentElement.classList.add('crtoff');setTimeout(()=>{out.classList.add('on');go()},640)}));
addEventListener('pageshow',ev=>{if(ev.persisted){out.classList.remove('on');document.documentElement.classList.remove('crtoff');document.body.style.transformOrigin=''}});

const zones=[[10,'Orchid','DMZ services: reverse proxy, SSO, Git, wiki'],[60,'Hydra','Containers and the monitoring stack'],[70,'Tempest','Media server with iGPU transcoding'],[80,'Temple','NAS: ZFS mirror plus MergerFS and SnapRAID'],[90,'Flame','Home automation'],[110,'Arrow','VPN egress, isolated']];
document.getElementById('zones').innerHTML=zones.map(z=>`<tr><td class="v">${z[0]}</td><td>${z[1]}</td><td>${z[2]}</td></tr>`).join('');

const C=300,pt=(r,deg)=>{const a=(deg-90)*Math.PI/180;return[C+r*Math.cos(a),C+r*Math.sin(a)]};
const inner=[['CRS309','core switch',0],['Gaia','hypervisor',120],['CRS326','edge switch',180],['wAP ax','wireless',240]];
const outer=zones.map((z,i)=>[z[1],z[0],30+i*60]);
const rim=[1,10,20,30,40,50,60,70,80,90,110];
let s=`<svg viewBox="0 0 600 600">`;
s+=`<circle cx="300" cy="300" r="292" fill="#0d120d" stroke="#c9a84c" stroke-width="3"/><circle cx="300" cy="300" r="262" fill="none" stroke="#8a6e2a" stroke-width="1.2"/>`;
for(let d=0;d<360;d+=3){const L=d%30===0?9:d%15===0?6:3,[x1,y1]=pt(292,d),[x2,y2]=pt(292-L,d);s+=`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#8a6e2a" stroke-width="${d%30?0.8:1.4}"/>`}
rim.forEach((v,i)=>{const d=i*360/rim.length+16,[x,y]=pt(274,d);s+=`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="15" fill="#c9a84c" opacity=".85" transform="rotate(${d} ${x} ${y})">${v}</text>`});
s+=`<circle cx="300" cy="300" r="190" fill="none" stroke="#2a7a2a" stroke-width="1.2" stroke-dasharray="2 6"/><circle cx="300" cy="300" r="112" fill="none" stroke="#7aba7a" stroke-width="1.2"/>`;
s+=`<ellipse cx="300" cy="300" rx="200" ry="70" fill="none" stroke="#8a6e2a" stroke-width="1" opacity=".6" transform="rotate(-20 300 300)"/>`;
s+=`<g class="alidade"><line x1="300" y1="30" x2="300" y2="570" stroke="#c9a84c" stroke-width="2" opacity=".55"/><path d="M292 40 L300 22 L308 40Z" fill="#c9a84c" opacity=".8"/></g>`;
inner.forEach(([n,r,d])=>{const[x,y]=pt(112,d),[a,b]=pt(112,d);s+=`<line x1="300" y1="300" x2="${a}" y2="${b}" stroke="#8a6e2a" stroke-width="1"/><circle cx="${x}" cy="${y}" r="9" fill="#c9a84c"/><circle cx="${x}" cy="${y}" r="3.5" fill="#060a06"/>`;const[lx,ly]=pt(148,d);s+=`<text x="${lx}" y="${ly}" text-anchor="middle" font-size="20" font-weight="700" fill="#e8e2cc" style="paint-order:stroke" stroke="#0d120d" stroke-width="5">${n}</text>`});
outer.forEach(([n,v,d])=>{const[x,y]=pt(190,d),[a,b]=pt(112,120);s+=`<line x1="${a}" y1="${b}" x2="${x}" y2="${y}" stroke="#2a7a2a" stroke-width="1" opacity=".7"/>`});
outer.forEach(([n,v,d])=>{const[x,y]=pt(190,d);s+=`<circle cx="${x}" cy="${y}" r="16" fill="#7aba7a" opacity=".15"/><circle cx="${x}" cy="${y}" r="7" fill="#7aba7a"/>`;const[lx,ly]=pt(190,d);const below=ly>300;s+=`<text x="${lx}" y="${below?ly+30:ly-16}" text-anchor="middle" font-size="20" font-weight="700" fill="#e8e2cc" style="paint-order:stroke" stroke="#0d120d" stroke-width="5">${n}<tspan x="${lx}" dy="${below?18:-20}" font-size="15" font-weight="500" fill="#7aba7a">VLAN ${v}</tspan></text>`});
s+=`<circle cx="300" cy="300" r="34" fill="#c9a84c" opacity=".12"/><circle cx="300" cy="300" r="20" fill="#c9a84c"/><circle cx="300" cy="300" r="8" fill="#060a06"/>`;
s+=`<text x="300" y="352" text-anchor="middle" font-size="21" font-weight="700" fill="#c9a84c" style="paint-order:stroke" stroke="#0d120d" stroke-width="5">Galatea</text><text x="300" y="372" text-anchor="middle" font-size="15" fill="#a4ab95">firewall</text>`;
s+=`</svg>`;
document.getElementById('astro').innerHTML=s;

const cv=document.getElementById('sky'),ctx=cv.getContext('2d');let W,H,D,PX,PY,RMAX,stars=[];
const mk=()=>{const n=Math.round(Math.min(1000,W*H/2000));stars=Array.from({length:n},()=>{const r=Math.sqrt(Math.random())*RMAX,a=Math.random()*6.283,z=Math.random();return{r,a,s:z<.7?.9+Math.random()*.9:1.3+Math.random()*1.1,o:z<.7?.25+Math.random()*.3:.55+Math.random()*.4,sp:.0006+Math.random()*.0014,ph:Math.random()*6.283,g:Math.random()<.28}})};
const size=()=>{D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;ctx.setTransform(D,0,0,D,0,0);PX=W*.82;PY=-H*.18;RMAX=Math.hypot(Math.max(PX,W-PX),H-PY)+40;mk()};size();addEventListener('resize',size);
let shoot=null,nextShoot=performance.now()+6000+Math.random()*8000;
function paint(t){ctx.clearRect(0,0,W,H);const rot=still?0:t*0.0000055;
 for(const s of stars){const a=s.a+rot,x=PX+s.r*Math.cos(a),y=PY+s.r*Math.sin(a);if(x<-4||x>W+4||y<-4||y>H+4)continue;
  const f=Math.max(0,s.o+(still?0:Math.sin(t*s.sp+s.ph)*s.o*.45));ctx.fillStyle=s.g?`rgba(201,168,76,${f})`:`rgba(150,205,150,${f*.8})`;
  if(s.s>1.2){ctx.beginPath();ctx.arc(x,y,s.s,0,6.283);ctx.fill();ctx.fillStyle=s.g?`rgba(201,168,76,${f*.18})`:`rgba(150,205,150,${f*.15})`;ctx.beginPath();ctx.arc(x,y,s.s*3.2,0,6.283);ctx.fill()}
  else{ctx.beginPath();ctx.arc(x,y,s.s/2+.2,0,6.283);ctx.fill()}}
 if(!still){if(!shoot&&t>nextShoot){const x=Math.random()*W*.8,y=Math.random()*H*.4;shoot={x,y,t0:t,dx:1.6+Math.random(),dy:.6+Math.random()*.5}}
  if(shoot){const k=(t-shoot.t0)/900;if(k>1){shoot=null;nextShoot=t+9000+Math.random()*12000}else{const L=140,x=shoot.x+shoot.dx*k*380,y=shoot.y+shoot.dy*k*380,gr=ctx.createLinearGradient(x,y,x-shoot.dx*L/2,y-shoot.dy*L/2);gr.addColorStop(0,`rgba(240,217,138,${.8*(1-k)})`);gr.addColorStop(1,'rgba(240,217,138,0)');ctx.strokeStyle=gr;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-shoot.dx*L/2,y-shoot.dy*L/2);ctx.stroke()}}
  requestAnimationFrame(paint)}}
requestAnimationFrame(paint);
}
