// Lab map: star-chart network diagram with the travelling packet
const maps=[];
const stName={live:'live',dev:'in development',spec:'specified only'};
function starMap(o){
 const s=document.getElementById(o.el),ro=document.getElementById(o.ro);
 let sd=o.seed;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
 const bg=Array.from({length:140},()=>[rnd(),rnd(),rnd()]);
 let sel=o.sel,W=0,H=0;
 const P=k=>[28+o.N[k].x*(W-56),22+o.N[k].y*(H-52)];
 function show(k){sel=k;const n=o.N[k];
  ro.innerHTML=`<span class="k">// ${o.kicker}</span><h3></h3><p class="r"></p><p class="dd"></p><div class="legend">${o.legend}</div>`;
  ro.querySelector('h3').textContent=n.t;ro.querySelector('.r').textContent=n.role+' · '+(n.st?stName[n.st]:n.v);ro.querySelector('.dd').textContent=n.d;
  s.querySelectorAll('.node').forEach(g=>g.classList.toggle('on',g.dataset.k===k));}
 function dot(n,x,y){const r=n.r;
  if(n.st==='dev')return`<circle cx="${x}" cy="${y}" r="${r}" fill="#050a1c" stroke="#eaf6ff" stroke-width="1.5"/><path d="M${x} ${y-r}A${r} ${r} 0 0 1 ${x} ${y+r}Z" fill="#eaf6ff"/>`;
  if(n.st==='spec')return`<circle cx="${x}" cy="${y}" r="${r}" fill="#050a1c" stroke="#8aa0c8" stroke-width="1.5" stroke-dasharray="2 2"/>`;
  if(n.ext)return`<rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" transform="rotate(45 ${x} ${y})" fill="#9cc4ff"/>`;
  return`<circle cx="${x}" cy="${y}" r="${r}" fill="#eaf6ff"/>`;}
 function draw(){W=s.clientWidth;H=s.clientHeight;const small=W<520,g=o.el+'-glow';
  let h=`<svg viewBox="0 0 ${W} ${H}"><defs><radialGradient id="${g}"><stop offset="0" stop-color="#6fe3ff" stop-opacity=".55"/><stop offset="1" stop-color="#6fe3ff" stop-opacity="0"/></radialGradient></defs>`;
  h+=bg.map(b=>`<circle cx="${b[0]*W}" cy="${b[1]*H}" r="${.4+b[2]*1.1}" fill="#cfe0ff" opacity="${.15+b[2]*.5}"/>`).join('');
  h+=o.E.map(([a,b])=>{const p=P(a),q=P(b);return`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#3d8bff" stroke-opacity=".45" stroke-width="1.2"${o.N[b].st==='spec'?' stroke-dasharray="3 4"':''}/>`}).join('');
  h+=Object.keys(o.N).map(k=>{const n=o.N[k],[x,y]=P(k),anchor=n.x>.84?'end':n.x<.16?'start':'middle',lbl=small&&n.s?n.s:n.t,ty=y+n.r+18>H-6?y-n.r-10:y+n.r+18,dim=n.st==='spec';
   return`<g class="node" data-k="${k}" tabindex="0" role="button" aria-label="${n.t}, ${n.role}"><circle cx="${x}" cy="${y}" r="${n.r*3.4}" fill="url(#${g})" opacity="${dim?.35:1}"/><circle class="halo" cx="${x}" cy="${y}" r="${n.r+6}" fill="transparent" stroke="transparent"/>${dot(n,x,y)}<text x="${x}" y="${ty}" text-anchor="${anchor}" font-size="14" font-weight="600" fill="${dim?'#8aa0c8':'#d6e4ff'}">${lbl}${small||!n.v?'':`<tspan fill="#8aa0c8" font-weight="400"> ${n.v}</tspan>`}</text></g>`}).join('');
  h+=`<circle id="${o.el}-pkt" r="4" fill="#6fe3ff" style="filter:drop-shadow(0 0 6px #6fe3ff)"/></svg>`;
  s.innerHTML=h;
  s.querySelectorAll('.node').forEach(el=>{el.onclick=()=>show(el.dataset.k);el.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();show(el.dataset.k)}}});
  show(sel);}
 const obs=new ResizeObserver(draw);obs.observe(s);
 maps.push({pkt:()=>document.getElementById(o.el+'-pkt'),path:o.path,P,ready:()=>W>0});
}
starMap({el:'map',ro:'readout',seed:7,sel:'galatea',kicker:'star selected',
 legend:'Packet path: <b>Tempest → Gaia → CRS309 → Galatea → CRS309 → Gaia → Temple</b>. Every inter-VLAN byte is routed by the firewall.',
 N:{
 galatea:{x:.46,y:.12,r:9,t:'Galatea',v:'gateway',role:'Firewall · OPNsense',d:'Routes all 11 VLANs over a 2×2.5G LACP bond. Named aliases and scoped rules throughout, CrowdSec, split-horizon DNS.'},
 crs309:{x:.46,y:.38,r:7,t:'CRS309',v:'core',role:'Core switch · MikroTik',d:'Eight SFP+ ports in three LACP bonds to the firewall, hypervisor and edge switch. Every VLAN tagged on every bond.'},
 crs326:{x:.2,y:.53,r:6,t:'CRS326',v:'edge',role:'Edge switch · MikroTik',d:'Access ports with per-device PVIDs, bonded 10G uplink to the core.'},
 wap:{x:.1,y:.84,r:5,t:'wAP ax',v:'wireless',role:'Access point',d:'SSIDs Cassiopeia, Andromeda and Lyra, all named for constellations. IoT devices live on their own isolated VLAN.'},
 gaia:{x:.66,y:.6,r:9,t:'Gaia',v:'hypervisor',role:'Proxmox VE 9 host',d:'i5-8500, 64 GB RAM, ZFS-mirrored root, bonded 2×10G fiber. Hosts six VMs, one per security zone.'},
 orchid:{x:.84,y:.3,r:5,t:'Orchid',v:'VLAN 10',role:'DMZ services VM',d:'Reverse proxy, SSO, Git, wiki and self-hosted apps behind one front door.'},
 temple:{x:.93,y:.53,r:6,t:'Temple',v:'VLAN 80',role:'NAS VM',d:'ZFS mirror for critical data plus a MergerFS + SnapRAID pool for bulk media; NFS to other VLANs.'},
 hydra:{x:.9,y:.8,r:5,t:'Hydra',v:'VLAN 60',role:'Container VM',d:'Docker workloads and the monitoring stack: Prometheus, Grafana and exporters for every host.'},
 tempest:{x:.74,y:.92,r:5,t:'Tempest',v:'VLAN 70',role:'Media VM',d:'Plex on bare Ubuntu with iGPU passthrough for hardware transcoding.'},
 flame:{x:.54,y:.9,r:5,t:'Flame',v:'VLAN 90',role:'Automation VM',d:'Home Assistant, with mDNS reflected between IoT and automation VLANs only.'},
 arrow:{x:.4,y:.76,r:5,t:'Arrow',v:'VLAN 110',role:'VPN VM',d:'WireGuard tunnel with a kill switch; isolated egress zone.'}},
 E:[['galatea','crs309'],['crs309','crs326'],['crs326','wap'],['crs309','gaia'],['gaia','orchid'],['gaia','temple'],['gaia','hydra'],['gaia','tempest'],['gaia','flame'],['gaia','arrow']],
 path:['tempest','gaia','crs309','galatea','crs309','gaia','temple']});
function tick(t){if(!document.documentElement.classList.contains('no-motion'))maps.forEach(m=>{const pk=m.pkt();if(!pk||!m.ready())return;const seg=m.path.length-1,u=(t/1400)%seg,i=Math.floor(u),f=u-i,a=m.P(m.path[i]),b=m.P(m.path[i+1]);pk.setAttribute('cx',a[0]+(b[0]-a[0])*f);pk.setAttribute('cy',a[1]+(b[1]-a[1])*f)});if(!still)requestAnimationFrame(tick)}
requestAnimationFrame(tick);
