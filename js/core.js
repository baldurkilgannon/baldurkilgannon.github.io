// Shared state: clock, reduced-motion flag, Star motion / Scanlines toggles
const repo='https://github.com/baldurkilgannon/homelab-network-infrastructure';
const ck=document.getElementById('clock'),tf=new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'America/Chicago'});
const tickClock=()=>{ck.textContent=tf.format(new Date())};tickClock();setInterval(tickClock,15000);
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement,tgM=document.getElementById('tgMotion'),tgS=document.getElementById('tgScan');
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const apply=(btn,cls,on)=>{root.classList.toggle(cls,!on);btn.setAttribute('aria-pressed',on);btn.querySelector('b').textContent=on?'on':'off'};
let mOn=store.get('motion')?store.get('motion')==='1':!still,sOn=store.get('scan')!=='0';
apply(tgM,'no-motion',mOn);apply(tgS,'no-scan',sOn);
tgM.onclick=()=>{mOn=!mOn;apply(tgM,'no-motion',mOn);store.set('motion',mOn?'1':'0')};
tgS.onclick=()=>{sOn=!sOn;apply(tgS,'no-scan',sOn);store.set('scan',sOn?'1':'0')};
