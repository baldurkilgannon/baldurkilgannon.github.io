// Hero terminal: commands, profile readout and the identity switch
const out=document.getElementById('out'),cmd=document.getElementById('cmd');
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const say=(t,c='')=>{const p=document.createElement('p');p.className=c;p.textContent=t;out.appendChild(p);out.scrollTop=out.scrollHeight};
const go=id=>document.getElementById(id).scrollIntoView();
const C={
 help:()=>['commands: cat ~/.profile  whoami  projects  lab  ops  log  contact  clear','try: ls projects'].forEach(l=>say(l,'d')),
 neofetch:()=>{const tpl=document.getElementById('nfTpl');out.appendChild(tpl.content.cloneNode(true));out.scrollTop=out.scrollHeight},
 whoami:()=>['randall newsom // EE student, Texas State','focus: computer engineering, networks','prev: trust & safety ops manager','status: looking for undergrad research'].forEach(l=>say(l)),
 'ls projects':()=>{cases.forEach(c=>say(`case-${c[0]}-${c[1].toLowerCase().replace(/ /g,'-')}.md`));['Basic-Keypad-Lock/  [verilog]','ConverterApp/  [c++]','test-alliance-ops-platform/  [prd]'].forEach(l=>say(l))},
 projects:()=>{say('opening ~/projects ...','d');go('projects')},
 lab:()=>{say('rendering star chart ...','d');go('lab')},
 ops:()=>{say('opening ~/ops ...','d');go('ops')},
 log:()=>{say('opening ~/log ...','d');go('log')},
 contact:()=>{say('opening ~/contact ...','d');go('contact')},
 uptime:()=>say('lab: 11 vlans, 6 vms, 3 bonds, 0 regrets'),
 'sudo hire':()=>{say('[sudo] permission granted. routing you to ~/contact','c');go('contact')},
 clear:()=>{out.innerHTML=''}};
document.getElementById('cli').addEventListener('submit',e=>{e.preventDefault();const v=cmd.value.trim().toLowerCase();cmd.value='';if(!v)return;const dos=root.classList.contains('dosterm');say((dos?'C:\\HOME\\'+(document.querySelector('.term label .dosp .swp')||{}).textContent+'>':'$ ')+v,'c');(C[v]||(()=>say(dos?'Bad command or file name':'command not found: '+v+'  (try help)','d')))()});
C['cat ~/.profile']=C.neofetch;{const p=document.createElement('p');p.className='c';p.innerHTML='<span class="unixp">$ cat ~/.profile</span><span class="dosp">C:\\HOME\\<span class="swp" data-a="RANDALL" data-b="BALDUR">RANDALL</span>&gt;TYPE PROFILE.TXT</span>';out.appendChild(p)}C.neofetch();
{const IDS=['randall_newsom@txst','baldur_kilgannon@eve'],POOL='abcdefghijklmnopqrstuvwxyz_@.0123456789';let cur=0;
 const scramble=(el,to,pool=POOL)=>{const from=el.textContent,len=Math.max(from.length,to.length),t0=performance.now(),dur=750;
  const f=t=>{const k=Math.min(1,(t-t0)/dur),fixed=Math.floor(k*len);let s='';for(let i=0;i<len;i++){if(i<fixed)s+=to[i]||'';else if(i<Math.round(from.length+(to.length-from.length)*k))s+=pool[Math.random()*pool.length|0]}el.textContent=s;if(k<1)requestAnimationFrame(f);else el.textContent=to};requestAnimationFrame(f)};
 const ART=["██████╗  █████╗ ███╗   ██╗██████╗  █████╗ ██╗     ██╗\n██╔══██╗██╔══██╗████╗  ██║██╔══██╗██╔══██╗██║     ██║\n██████╔╝███████║██╔██╗ ██║██║  ██║███████║██║     ██║\n██╔══██╗██╔══██║██║╚██╗██║██║  ██║██╔══██║██║     ██║\n██║  ██║██║  ██║██║ ╚████║██████╔╝██║  ██║███████╗███████╗\n╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═════╝ ╚═╝  ╚═╝╚══════╝╚══════╝\n\n███╗   ██╗███████╗██╗    ██╗███████╗ ██████╗ ███╗   ███╗\n████╗  ██║██╔════╝██║    ██║██╔════╝██╔═══██╗████╗ ████║\n██╔██╗ ██║█████╗  ██║ █╗ ██║███████╗██║   ██║██╔████╔██║\n██║╚██╗██║██╔══╝  ██║███╗██║╚════██║██║   ██║██║╚██╔╝██║\n██║ ╚████║███████╗╚███╔███╔╝███████║╚██████╔╝██║ ╚═╝ ██║\n╚═╝  ╚═══╝╚══════╝ ╚══╝╚══╝ ╚══════╝ ╚═════╝ ╚═╝     ╚═╝", "██████╗  █████╗ ██╗     ██████╗ ██╗   ██╗██████╗\n██╔══██╗██╔══██╗██║     ██╔══██╗██║   ██║██╔══██╗\n██████╔╝███████║██║     ██║  ██║██║   ██║██████╔╝\n██╔══██╗██╔══██║██║     ██║  ██║██║   ██║██╔══██╗\n██████╔╝██║  ██║███████╗██████╔╝╚██████╔╝██║  ██║\n╚═════╝ ╚═╝  ╚═╝╚══════╝╚═════╝  ╚═════╝ ╚═╝  ╚═╝\n\n██╗  ██╗██╗██╗      ██████╗  █████╗ ███╗   ██╗███╗   ██╗ ██████╗ ███╗   ██╗\n██║ ██╔╝██║██║     ██╔════╝ ██╔══██╗████╗  ██║████╗  ██║██╔═══██╗████╗  ██║\n█████╔╝ ██║██║     ██║  ███╗███████║██╔██╗ ██║██╔██╗ ██║██║   ██║██╔██╗ ██║\n██╔═██╗ ██║██║     ██║   ██║██╔══██║██║╚██╗██║██║╚██╗██║██║   ██║██║╚██╗██║\n██║  ██╗██║███████╗╚██████╔╝██║  ██║██║ ╚████║██║ ╚████║╚██████╔╝██║ ╚████║\n╚═╝  ╚═╝╚═╝╚══════╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═══╝ ╚═════╝ ╚═╝  ╚═══╝"],CAPS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 const dip=document.getElementById('dip');dip.addEventListener('click',()=>{cur=1-cur;dip.setAttribute('aria-pressed',cur?'true':'false');const still=root.classList.contains('no-motion');
  document.querySelectorAll('.who').forEach(el=>{if(still)el.textContent=IDS[cur];else scramble(el,IDS[cur])});
  document.querySelectorAll('.swp').forEach(el=>{const to=el.dataset[cur?'b':'a'];if(still)el.textContent=to;else scramble(el,to,CAPS)});
  const art=document.querySelector('.nmA');if(art)art.textContent=ART[cur]})}say('type help for commands','d');
