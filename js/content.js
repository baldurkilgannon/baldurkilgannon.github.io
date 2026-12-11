// Project data and the case-study cards
const cases=[
 ['01','VLAN migration','Moved every VM off a flat network onto 11 segmented VLANs with tagged bonds end to end, without losing services along the way.'],
 ['02','Cross-VLAN NFS','Exporting storage to clients on several VLANs: pinning mountd, alias-based firewall rules, and per-share subnet scoping.'],
 ['03','Docker NFS race','Containers started before their NFS mount and silently wrote to local disk. Fixed with a systemd dependency on the mount.'],
 ['04','Duplicate gateway IP','A switch answering ARP for the gateway caused intermittent Wi-Fi outages. Traced with ARP tables and fixed at the source.']];
document.getElementById('cards').innerHTML=cases.map(c=>`<a class="card" href="${repo}"><span class="tag">[${c[0]}] CASE STUDY</span><h3>${c[1]}</h3><p>${c[2]}</p><span class="go">READ &gt;&gt;</span></a>`).join('');
