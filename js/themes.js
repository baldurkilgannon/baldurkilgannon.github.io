// Color wheel, style presets and the System 7 card navigator
{const BASE=216,wheel=document.getElementById('wheel'),pop=document.getElementById('huePop'),btn=document.getElementById('hueBtn'),sw=document.getElementById('hueSw');
 const q=(v,n)=>Math.round(Math.round(v/255*n)*255/n);
 const hsl=(h,s,l)=>{const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return[f(0),f(8),f(4)].map(x=>Math.round(x*255))};
 const c8=h=>{const[r,g,b]=hsl(h,1,.58);return`rgb(${q(r,7)},${q(g,7)},${q(b,3)})`};
 const N=24,R1=96,R0=58,arc=(r,a)=>[100+r*Math.cos(a),100+r*Math.sin(a)];
 let html='';for(let i=0;i<N;i++){const h=i*360/N,a0=(i-.5)/N*2*Math.PI-Math.PI/2,a1=(i+.5)/N*2*Math.PI-Math.PI/2,[x0,y0]=arc(R1,a0),[x1,y1]=arc(R1,a1),[x2,y2]=arc(R0,a1),[x3,y3]=arc(R0,a0);
  html+=`<g class="seg" data-h="${h}" tabindex="0" role="button" aria-label="Hue ${h} degrees"><path d="M${x0} ${y0}A${R1} ${R1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${R0} ${R0} 0 0 0 ${x3} ${y3}Z" fill="${c8(h)}" stroke="#060d24" stroke-width="1.5" shape-rendering="crispEdges"/></g>`}
 html+=`<g class="seg" data-h="reset" tabindex="0" role="button" aria-label="Reset to default blue"><path d="M100 52a48 48 0 1 1 0 96a48 48 0 1 1 0-96Z" fill="#0b1634" stroke="#1d2f63" stroke-width="1.5"/><text x="100" y="104" text-anchor="middle" font-size="13" font-family="Space Mono,monospace" fill="#d6e4ff">RESET</text></g>`;
 wheel.innerHTML=html;
 const store2={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
 const PRE={mac:'grayscale(1)',amber:'grayscale(1) sepia(1) saturate(5) hue-rotate(-12deg) brightness(1.1)',green:'grayscale(1) sepia(1) saturate(6) hue-rotate(72deg) brightness(1.05)',dos:'',msdos:'grayscale(1)',win95:'',gnome:''};
 const PSW={mac:'#b6b6b6',amber:'#ffb000',green:'#33ff66',dos:'#55ff55',msdos:'#aaaaaa',win95:'#008080',gnome:'#729fcf'};
 const apply=v=>{let f='',d=0;if(v!=null&&v in PRE)f=PRE[v];else if(v!=null){d=((v-BASE)%360+360)%360;f=d?`hue-rotate(${d}deg)`:''}
  root.style.filter=f;root.style.setProperty('--hr',d+'deg');root.classList.toggle('preset',v!=null&&v in PRE);root.classList.toggle('th-mac',v==='mac');root.classList.toggle('th-dos',v==='dos');root.classList.toggle('th-msdos',v==='msdos');root.classList.toggle('dosterm',v==='msdos'||v==='win95');root.classList.toggle('th-win95',v==='win95');root.classList.toggle('th-gnome',v==='gnome');root.classList.toggle('th-ibm',v==='green');root.classList.toggle('th-dec',v==='amber');root.classList.toggle('th-term',v==='green'||v==='amber');
  sw.style.background=(v!=null&&v in PRE)?PSW[v]:v==null?'#3d8bff':c8(v);
  wheel.querySelectorAll('.seg').forEach(g=>g.classList.toggle('on',String(v)===g.dataset.h));
  pop.querySelectorAll('.pre').forEach(b=>{const on=b.dataset.p===v||(b.dataset.p==='modern'&&v==null);b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))})};
 const saved=store2.get('hue');apply(saved===null||saved==='reset'?null:(saved in PRE)?saved:+saved);
 const pick=g=>{const h=g.dataset.h;if(h==='reset'){apply(null);store2.set('hue','reset')}else{apply(+h);store2.set('hue',h)}};
 wheel.querySelectorAll('.seg').forEach(g=>{g.addEventListener('click',()=>pick(g));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(g)}})});
 const scanFor=on=>{if(sOn!==on)tgS.click()};
 pop.querySelectorAll('.pre').forEach(b=>b.addEventListener('click',()=>{close();if(b.dataset.p==='modern'){apply(null);store2.set('hue','reset');scanFor(true);return}apply(b.dataset.p);store2.set('hue',b.dataset.p);scanFor(b.dataset.p==='green'||b.dataset.p==='amber')}));
 const close=()=>{pop.hidden=true;btn.setAttribute('aria-expanded','false')};
 btn.addEventListener('click',e=>{e.stopPropagation();pop.hidden=!pop.hidden;btn.setAttribute('aria-expanded',String(!pop.hidden))});
 document.addEventListener('click',e=>{if(e.isTrusted&&!pop.hidden&&!pop.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});}
{const ids=['top','projects','lab','ops','music','log','contact'];document.querySelectorAll('.hcnav button').forEach(b=>b.addEventListener('click',()=>{const d=+b.dataset.d;if(!d){scrollTo({top:0});return}const els=ids.map(i=>document.getElementById(i)).filter(Boolean),y=scrollY+120;let cur=0;els.forEach((el,i)=>{if(el.getBoundingClientRect().top+scrollY<=y)cur=i});const nx=els[Math.max(0,Math.min(els.length-1,cur+d))];nx.scrollIntoView()}))}
