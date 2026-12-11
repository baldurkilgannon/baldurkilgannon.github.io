// Card tilt and code rain, degauss, waveform, hover boxes, name glitch, page transitions
const RAIN='アイウエオカキクケコサシスセソタチツテト0123456789ABCDEF<>/{}$#=';
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.card').forEach(card=>{
 let timer=0,raf=0,cv=null;
 const stop=()=>{clearTimeout(timer);cancelAnimationFrame(raf);if(cv){const c=cv;c.classList.remove('on');setTimeout(()=>c.remove(),600);cv=null}};
 const start=()=>{if(!mOn||cv||/th-(mac|dos|msdos|term|win95|gnome)/.test(root.className))return;cv=document.createElement('canvas');cv.className='crain';cv.setAttribute('aria-hidden','true');card.prepend(cv);
  const W=cv.width=card.clientWidth,H=cv.height=card.clientHeight,ctx=cv.getContext('2d'),fs=12,drops=Array.from({length:Math.ceil(W/fs)},()=>-Math.random()*H/fs);
  ctx.font=`${fs}px 'JetBrains Mono',ui-monospace,monospace`;requestAnimationFrame(()=>cv&&cv.classList.add('on'));let last=0;
  const step=t=>{if(!cv)return;if(t-last>55){last=t;ctx.globalCompositeOperation='destination-out';ctx.fillStyle='rgba(0,0,0,.14)';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
   drops.forEach((d,i)=>{if(d>0){ctx.fillStyle=Math.random()<.12?'#eaf6ff':'#6fe3ff';ctx.fillText(RAIN[Math.random()*RAIN.length|0],i*fs,d*fs)}drops[i]=d*fs>H&&Math.random()>.96?0:d+1})}
   raf=requestAnimationFrame(step)};raf=requestAnimationFrame(step)};
 card.addEventListener('mouseenter',()=>{timer=setTimeout(start,3500)});
 card.addEventListener('mousemove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--ry',(x*10).toFixed(2)+'deg');card.style.setProperty('--rx',(-y*8).toFixed(2)+'deg')});
 card.addEventListener('mouseleave',()=>{stop();card.style.removeProperty('--rx');card.style.removeProperty('--ry')});
});
let dgBusy=false;
document.getElementById('dgBtn').addEventListener('click',()=>{if(dgBusy)return;dgBusy=true;
 const fx=document.createElement('div');fx.className='dgx';fx.setAttribute('aria-hidden','true');if(mOn)document.body.appendChild(fx);
 root.classList.remove('degauss');void root.offsetWidth;root.classList.add('degauss');
 setTimeout(()=>{root.classList.remove('degauss');fx.remove();dgBusy=false},1450)});
{const wv=document.getElementById('wave');let sd=29;const r=()=>(sd=sd*16807%2147483647)/2147483647;const n=72;
 wv.innerHTML=Array.from({length:n},(_,i)=>{const env=Math.sin(Math.PI*i/(n-1))**.6,hgt=Math.round(10+env*(30+r()*60));return`<i style="height:${hgt}%;animation-delay:-${(r()*1.6).toFixed(2)}s"></i>`}).join('')}
document.querySelectorAll('#ops>.wrap,#music>.wrap,#log .two>div').forEach(el=>{el.classList.add('trace');let t0=0,ft=0;el.addEventListener('mouseenter',()=>{t0=performance.now();clearTimeout(ft);el.classList.remove('flick')});el.addEventListener('mouseleave',()=>{if(performance.now()-t0>1350&&matchMedia('(hover:hover)').matches){el.classList.add('flick');ft=setTimeout(()=>el.classList.remove('flick'),520)}});el.insertAdjacentHTML('beforeend','<svg class="tr" aria-hidden="true"><rect x="0" y="0" width="100%" height="100%" pathLength="1"/></svg><i class="cn a"></i><i class="cn b"></i><i class="cn c"></i><i class="cn d"></i>')});
{const nm=document.getElementById('nameH');let nt=0,busy=0;
 const swap=on=>{if(nm.classList.contains('alt')===on)return;if(!mOn){nm.classList.toggle('alt',on);return}clearTimeout(busy);nm.classList.remove('glx');void nm.offsetWidth;nm.classList.add('glx');setTimeout(()=>nm.classList.toggle('alt',on),170);busy=setTimeout(()=>nm.classList.remove('glx'),430)};
 nm.addEventListener('mouseenter',()=>{if(root.classList.contains('preset'))return;nt=setTimeout(()=>swap(true),0)});
 nm.addEventListener('mouseleave',()=>{clearTimeout(nt);swap(false)});}
const warp=document.getElementById('warp');
document.querySelectorAll('a.dm,a.dm-go').forEach(a=>a.addEventListener('click',e=>{if(!mOn||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();root.classList.remove('glitch','crtoff');void root.offsetWidth;root.classList.add('glitch');setTimeout(()=>{root.classList.remove('glitch');document.body.style.transformOrigin=`50% ${scrollY+innerHeight/2}px`;root.classList.add('crtoff')},460);setTimeout(()=>{warp.classList.add('on');location.href=a.getAttribute('href')},1100)}));
function glitchIn(){root.classList.remove('glitch');void root.offsetWidth;root.classList.add('glitch');setTimeout(()=>root.classList.remove('glitch'),520)}
addEventListener('pageshow',()=>{warp.classList.remove('on');root.classList.remove('crtoff');document.body.style.transformOrigin='';let back=location.hash==='#glx';try{if(sessionStorage.getItem('dm-return')==='1')back=true;sessionStorage.removeItem('dm-return')}catch(e){}if(back){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}if(mOn)requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(glitchIn,60)))}});
