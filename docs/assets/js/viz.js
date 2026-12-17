/* Visualizations — SVG diagrams + packet/OS/crypto explorers. */
(function(){
"use strict";
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function node(x,y,label,sub,hot,col){
  return `<g ${hot?'style="cursor:pointer"':''}>
  <rect x="${x-62}" y="${y-26}" width="124" height="52" rx="12" fill="${hot?'rgba(0,229,255,.12)':'#0a101a'}" stroke="${hot?'#00e5ff':'rgba(148,176,206,.35)'}" stroke-width="1.5"/>
  <text x="${x}" y="${y-3}" text-anchor="middle" font-size="13" font-weight="700" fill="#e8eff7">${label}</text>
  <text x="${x}" y="${y+14}" text-anchor="middle" font-size="9.5" fill="#93a4b8">${sub}</text></g>`;
}
function arrow(x1,x2,y,label){
  return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#00e5ff" stroke-width="1.6" opacity=".7"/>
  <polygon points="${x2},${y} ${x2-9},${y-4} ${x2-9},${y+4}" fill="#00e5ff"/>
  ${label?`<text x="${(x1+x2)/2}" y="${y-8}" text-anchor="middle" font-size="10" fill="#00e5ff">${label}</text>`:""}`;
}
window.CX_VIZ = function(page){
  const main=document.getElementById("main");
  main.innerHTML=`
  <div class="wrap pagehead">
    <div class="breadcrumb"><a href="#/">Home</a> › Visualizations</div>
    <h1 style="font-size:2.2rem">Visualizations</h1>
    <p class="sec-sub">Big systems, made inspectable: packet journeys, OSI layers, crypto flows, OS internals, an attack-surface map and the incident lifecycle. Click hotspots to learn.</p>
  </div>
  <div class="wrap">
   <section>
    <h2>Network Journey — one HTTPS request</h2><p class="sec-sub">A packet to <span class="mono">203.0.113.20:443</span>. Frames are rebuilt per hop; the IP packet is end-to-end; NAT rewrites your private address at the edge.</p>
    <div class="glass"><svg viewBox="0 0 1080 210" width="100%" role="img" aria-label="Network path diagram">
      ${node(80,105,"💻 Laptop","192.168.1.10",true)}${arrow(145,205,105,"ARP · Ethernet")}
      ${node(268,105,"Switch","CAM table",true)}${arrow(333,415,105,"to gateway MAC")}
      ${node(478,105,"Home Router","NAT · DHCP",true)}${arrow(543,665,105,"public IP:61001 → :443")}
      ${node(728,105,"ISP Routers","longest-prefix",true)}${arrow(793,880,105,"TLS · HTTP")}
      ${node(948,105,"Web Server","203.0.113.20",true)}
      <text x="540" y="185" text-anchor="middle" font-size="11" fill="#93a4b8">Response returns along the reverse path · TTL decrements per router (traceroute) · TLS encrypts above TCP</text>
    </svg></div>
    <div class="grid g3 mt">
      <div class="card"><span class="tag">Layer 2 · Switch</span><h3>MAC forwarding</h3><p>Switches learn source MAC→port mappings and forward frames only where needed. Hubs flood; switches filter. Attack: CAM-table exhaustion → port security + 802.1X.</p></div>
      <div class="card"><span class="tag em">Layer 3 · Router</span><h3>IP routing + NAT</h3><p>Routers match destination IP by longest prefix, decrement TTL, rebuild Layer-2 headers. NAT maps <code>192.168.1.10:54321 ↔ PUBLIC:61001</code> — address conservation, not authentication.</p></div>
      <div class="card"><span class="tag vi">Layers 4–7 · Server</span><h3>TCP/TLS/HTTP</h3><p>TCP reorders reliably; TLS encrypts + authenticates; HTTP carries the request. Inspect your own traffic in Wireshark on a lab VM you own.</p></div>
    </div>
   </section>

   <section>
    <h2>Packet Anatomy Inspector</h2><p class="sec-sub">Click a layer to see exactly what it adds. This nesting — <em>encapsulation</em> — is OSI in one picture.</p>
    <div class="grid g2">
      <div class="card" id="pktLayers">
        ${[["Application","HTTP request / response data","GET /index.html · headers · body","#a78bfa"],["Transport (TCP)","Ports, sequence numbers, ACKs, window","src 192.168.1.10:54321 → dst 203.0.113.20:443 · seq=1000","#38bdf8"],["Network (IP)","Source/destination addresses, TTL, protocol","192.168.1.10 → 203.0.113.20 · TTL 64 · proto 6 (TCP)","#00e5ff"],["Link (Ethernet)","MAC addresses + EtherType, FCS checksum","src 3C:7A:… dst GW-MAC · EtherType 0x0800","#34d399"]].map((l,i)=>`
        <button class="opt layer-btn" data-layer="${i}" style="text-align:left"><span style="width:12px;height:12px;border-radius:4px;background:${l[3]};flex:none;margin-top:4px"></span><span><strong>${l[0]}</strong><br><span class="small muted">${l[1]}</span></span></button>`).join("")}
      </div>
      <div class="card" id="pktDetail"></div>
    </div>
   </section>

   <section>
    <h2>OS Internals Map</h2><p class="sec-sub">Why the kernel boundary is the security boundary: everything unprivileged must ask.</p>
    <div class="glass"><svg viewBox="0 0 1080 240" width="100%" role="img" aria-label="OS architecture diagram">
      <rect x="30" y="30" width="470" height="180" rx="14" fill="rgba(56,189,248,.06)" stroke="rgba(56,189,248,.4)"/>
      <text x="265" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#38bdf8">USER SPACE (ring 3) — unprivileged</text>
      ${node(135,105,"Browser","process",true)}${node(295,105,"Shell","process",true)}${node(425,105,"Malware?","still jailed",true)}
      <text x="265" y="165" text-anchor="middle" font-size="11" fill="#93a4b8">own address space · own UID · own memory</text>
      <text x="265" y="195" text-anchor="middle" font-size="12" fill="#00e5ff">── system calls: read/write/open/fork (the border) ──</text>
      <rect x="560" y="30" width="490" height="180" rx="14" fill="rgba(0,229,255,.07)" stroke="#00e5ff"/>
      <text x="805" y="58" text-anchor="middle" font-size="13" font-weight="700" fill="#00e5ff">KERNEL SPACE (ring 0) — fully privileged</text>
      ${node(685,105,"Scheduler","processes/threads",true)}${node(845,105,"VMM","paging · TLB",true)}${node(965,105,"Drivers","hardware",true)}
      <text x="805" y="165" text-anchor="middle" font-size="11" fill="#93a4b8">enforces isolation · owns hardware · #1 protection target</text>
      <text x="540" y="232" text-anchor="middle" font-size="11" fill="#93a4b8">…and why kernel bugs are catastrophic: the referee itself is compromised.</text>
    </svg></div>
   </section>

   <section>
    <h2>Cryptography Flow</h2><p class="sec-sub">Data is protected by three tools working together: symmetric speed, public-key agreement, hash integrity.</p>
    <div class="glass"><svg viewBox="0 0 1080 200" width="100%" role="img" aria-label="Crypto flow diagram">
      ${node(90,100,"Plaintext","message",true)}${arrow(155,255,100,"AES-GCM + key")}
      ${node(320,100,"Ciphertext","+ auth tag",true)}${arrow(385,545,100,"network (hostile)")}
      ${node(610,100,"Ciphertext","decrypt",true)}${arrow(675,775,100,"same key")}
      ${node(845,100,"Plaintext ✓","integrity verified",true)}
      <text x="320" y="160" text-anchor="middle" font-size="11" fill="#93a4b8">Key agreed via ECDHE (public math) · certificates prove identity · SHA-256 fingerprints anything else</text>
    </svg>
    <div class="flex mt"><a class="btn btn-sm" href="#/lab/dh">DH Lab →</a><a class="btn btn-sm" href="#/lab/rsa">RSA Lab →</a><a class="btn btn-sm" href="#/lab/password">Hashing Lab →</a><a class="btn btn-sm" href="#/lab/tls">TLS Lab →</a></div></div>
   </section>

   <section>
    <h2>Attack Surface — Fictional Enterprise “Northwind Retail”</h2><p class="sec-sub">Click each exposed component. Defensive exercise: name the weakness, then the mitigation. (Module 9 applied.)</p>
    <div class="glass"><svg viewBox="0 0 1080 330" width="100%" role="img" aria-label="Attack surface diagram">
      <rect x="20" y="20" width="1040" height="290" rx="18" fill="rgba(248,113,113,.04)" stroke="rgba(248,113,113,.35)" stroke-dasharray="8 6"/>
      <text x="40" y="48" font-size="12" fill="#f87171">INTERNET — untrusted</text>
      ${node(150,110,"Web Shop","203.0.113.20",true)}${node(350,110,"VPN Gateway","remote access",true)}${node(550,110,"Mail Server","phishing target",true)}${node(750,110,"Partner SFTP","3rd party",true)}
      <rect x="60" y="175" width="960" height="115" rx="14" fill="rgba(52,211,153,.05)" stroke="rgba(52,211,153,.4)"/>
      <text x="80" y="202" font-size="12" fill="#34d399">INTERNAL ZONES — segmented, monitored</text>
      ${node(210,245,"App Servers","DMZ",true)}${node(450,245,"Database","PCI data",true)}${node(690,245,"AD / IdP","identities",true)}${node(910,245,"OT / POS","store systems",true)}
    </svg></div>
    <div id="asDetail" class="card mt"></div>
   </section>

   <section>
    <h2>Incident Lifecycle</h2><p class="sec-sub">Every IR story — including the 10 case studies — moves through these six phases. Weaknesses cluster in Prepare and Identify.</p>
    <div class="grid g3" id="irPhases"></div>
   </section>
  </div>`;
  // packet layers
  const LAYERS=[
    ["Application — HTTP","Payload: the actual request/response. MIME types, methods (GET/POST…), headers (Host, Cookie, Authorization), body. HTTP is stateful-less: cookies/tokens layer memory on top.","Inspect: curl -v against your own localhost server; read every header line by line."],
    ["Transport — TCP","Header: src/dst ports, sequence & acknowledgment numbers, flags (SYN/ACK/FIN/RST), window size, urgent pointer, checksum. TCP turns IP's unreliable datagrams into an ordered, reliable stream.","Security: ports define services attack-surface; flags reveal scans (SYN scan = SYNs without ACK completion)."],
    ["Network — IP","Header: version, TTL, protocol, header checksum, src/dst IPv4/IPv6. Routers use longest-prefix match. IPv6 removes NAT necessity and adds extension headers + mandatory ICMPv6.","Security: TTL expiry powers traceroute; spoofed sources defeat naive IP trust — never authorize by IP alone."],
    ["Link — Ethernet","Header/trailer: dst/src MAC (48-bit), EtherType (0x0800 = IPv4), FCS (CRC). Exists only on one broadcast domain; rebuilt at every router.","Security: ARP is unauthenticated — ARP spoofing/MITM lives here. Defenses: DAI, static bindings for critical hosts, 802.1X."],
  ];
  const det=document.getElementById("pktDetail");
  function showLayer(i){det.innerHTML=`<span class="tag">Layer inspector</span><h3 style="margin:10px 0 6px">${esc(LAYERS[i][0])}</h3><p class="muted">${esc(LAYERS[i][1])}</p><div class="callout good">${esc(LAYERS[i][2])}</div>`;
    document.querySelectorAll(".layer-btn").forEach((b,j)=>b.classList.toggle("sel",j===i));}
  document.querySelectorAll(".layer-btn").forEach(b=>b.addEventListener("click",()=>showLayer(+b.dataset.layer)));
  showLayer(2);
  // attack surface
  const AS={
   "Web Shop":["BUY button talks to payment API","Risks: OWASP flaws (Module 14), WAF bypass, vulnerable components.","Mitigations: parameterized queries, output encoding, patch SLAs, WAF + rate limiting, CSP headers."],
   "VPN Gateway":["Remote workers' entry point","Risks: unpatched appliance CVEs, credential stuffing (Colonial Pipeline lesson).","Mitigations: MFA (FIDO2), patching cadence, device posture checks."],
   "Mail Server":["Human-click surface","Risks: phishing → credential/theft → initial access.","Mitigations: DMARC/SPF/DKIM, filtering, phishing-resistant MFA, reporting culture."],
   "Partner SFTP":["3rd-party file exchange","Risks: vendor compromise pivots inward (Target HVAC lesson).","Mitigations: scoped accounts, jump-host mediation, egress monitoring."],
   "App Servers":["Business logic tier","Risks: broken access control (IDOR), SSRF to metadata/cloud creds.","Mitigations: server-side authZ on every object, egress allow-lists, IMDSv2."],
   "Database":["Crown-jewel PCI/PII store","Risks: SQLi, excessive exposure, backup theft.","Mitigations: least-privilege service accounts, encryption, tokenization, audit logging."],
   "AD / IdP":["Identity control plane","Risks: Kerberos abuse, token theft, standing admin.","Mitigations: tiered admin, PAM/JIT elevation, Conditional Access, rotation."],
   "OT / POS":["Store operations tech","Risks: flat network lateral movement (Target POS lesson).","Mitigations: strict segmentation, allow-listing, offline backups, alerting on new services."],
  };
  const asd=document.getElementById("asDetail");
  function showAs(k){const v=AS[k];asd.innerHTML=`<span class="tag rd">Attack surface</span><h3 style="margin:10px 0 6px">${esc(k)} — ${esc(v[0])}</h3><p class="muted">${esc(v[1])}</p><div class="callout good">${esc(v[2])}</div>`;}
  document.querySelectorAll("svg text").forEach(()=>{});
  // attach by matching label text in svg groups: simpler — buttons below svg
  const btns=document.createElement("div");btns.className="flex mt";
  Object.keys(AS).forEach(k=>{const b=document.createElement("button");b.className="chip";b.textContent=k;b.addEventListener("click",()=>{showAs(k);btns.querySelectorAll(".chip").forEach(c=>c.classList.remove("active"));b.classList.add("active")});btns.appendChild(b)});
  asd.before(btns); showAs("Web Shop"); btns.firstChild.classList.add("active");
  // IR phases
  const PH=[["1 · Prepare","Plans, backups, detection coverage, tabletop exercises — decided calmly, before the 3 a.m. phone call."],["2 · Identify","Alerts triaged, incidents declared with severity; evidence preserved from minute one."],["3 · Contain","Isolate hosts/accounts/segments to stop spread — containment before eradication."],["4 · Eradicate","Remove root cause: persistence, compromised creds, vulnerable entry point."],["5 · Recover","Rebuild known-good, restore verified data, hyper-careful monitoring."],["6 · Lessons Learned","Timeline, detection gaps, owned fixes with dates. The phase that prevents reruns."]];
  document.getElementById("irPhases").innerHTML=PH.map(p=>`<div class="card"><span class="tag em">${p[0]}</span><p style="margin-top:10px">${esc(p[1])}</p></div>`).join("");
};
})();
