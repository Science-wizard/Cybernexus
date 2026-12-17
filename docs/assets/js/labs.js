/* CyberNexus Lab — browser-only, defensive simulations. No network calls. */
(function(){
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function modPow(b,e,m){let r=1n;b=BigInt(b);e=BigInt(e);m=BigInt(m);while(e>0n){if(e&1n)r=r*b%m;b=b*b%m;e>>=1n}return Number(r)}
function caesar(t,shift){return String(t).replace(/[a-z]/gi,c=>{const b=c<="Z"?65:97;return String.fromCharCode((c.charCodeAt(0)-b+shift%26+26)%26+b)})}
function xorText(t,k){return [...String(t)].map(c=>c.charCodeAt(0)^k).map(c=>String.fromCharCode(c)).join("")}
function ipToInt(ip){const p=ip.split(".").map(Number);if(p.length!==4||p.some(x=>isNaN(x)||x<0||x>255))return null;return ((p[0]<<24)>>>0)+(p[1]<<16)+(p[2]<<8)+p[3]}
function intToIp(n){return [(n>>>24)&255,(n>>>16)&255,(n>>>8)&255,n&255].join(".")}
function subnet(ip,prefix){
  const base=ipToInt(ip); if(base===null||prefix<0||prefix>32) return null;
  const mask=prefix===0?0:(0xFFFFFFFF<<(32-prefix))>>>0;
  const net=(base&mask)>>>0, bc=(net|(~mask>>>0))>>>0, hosts=prefix>=31?0:Math.pow(2,32-prefix)-2;
  return {network:intToIp(net),broadcast:intToIp(bc),first:prefix>=31?intToIp(net):intToIp(net+1),last:prefix>=31?intToIp(bc):intToIp(bc-1),hosts,mask:intToIp(mask),total:Math.pow(2,32-prefix)};
}
async function sha256(text){const buf=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(text));return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
function pwScore(pw){
  if(!pw) return {score:0,label:"—",bits:0};
  let pool=0; if(/[a-z]/.test(pw))pool+=26; if(/[A-Z]/.test(pw))pool+=26; if(/[0-9]/.test(pw))pool+=10; if(/[^A-Za-z0-9]/.test(pw))pool+=33;
  const bits=Math.round(pw.length*Math.log2(pool||1));
  const s=bits<28?0:bits<40?1:bits<60?2:bits<80?3:bits<100?4:5;
  return {score:s,label:["Very weak","Weak","Fair","Good","Strong","Excellent"][s],bits};
}
window.CX_HELP={modPow,caesar,xorText,subnet,ipToInt,intToIp,pwScore,sha256,esc};

function shell(id,title,desc,body,extra=""){
  return `<div class="lab-shell" id="lab-${id}">
    <span class="tag em">CyberNexus Lab · Interactive</span>
    <h2 style="margin:10px 0 6px">${title}</h2><p class="muted" style="max-width:820px">${desc}</p>
    ${body}${extra}
    <div class="callout good mt"><strong>Try this:</strong> <span data-lab-tip>Change one input and explain — in your own words — what changed and why. That sentence is the lesson.</span></div>
  </div>`;
}
function stepper(containerId, steps, render){
  const c=document.getElementById(containerId); if(!c) return;
  let i=0;
  function draw(){
    c.innerHTML=`<div class="stepper">${steps.map((_,j)=>`<span class="step-dot ${j===i?"cur":j<i?"done":""}">${j+1}</span>`).join("")}</div>
      <div>${render(steps[i],i)}</div>
      <div class="flex mt"><button class="btn btn-sm" data-prev ${i===0?"disabled":""}>← Previous</button>
      <button class="btn btn-sm btn-primary" data-next>${i===steps.length-1?"↺ Restart":"Next step →"}</button>
      <span class="muted small">Step ${i+1} of ${steps.length}: <strong style="color:var(--txt)">${esc(steps[i].t)}</strong></span></div>`;
    $("[data-prev]",c)?.addEventListener("click",()=>{i--;draw()});
    $("[data-next]",c)?.addEventListener("click",()=>{i=i===steps.length-1?0:i+1;draw()});
  }
  draw();
}

/* ---------- Lab definitions ---------- */
const LABS=[
{id:"packet",mod:7,title:"Packet Journey Simulator",desc:"Watch one HTTP packet travel client → switch → router → internet → server, and inspect every header that changes along the way.",icon:"⇄"},
{id:"dns",mod:6,title:"DNS Resolution Lab",desc:"From typing a name to an IP address: recursive resolver, root, TLD and authoritative servers — with TTL caching.",icon:"☰"},
{id:"tcp",mod:5,title:"TCP Handshake Lab",desc:"SYN → SYN-ACK → ACK, sequence numbers, and why reliability needs state on both ends.",icon:"⇋"},
{id:"tls",mod:12,title:"TLS Handshake Lab",desc:"How strangers agree a private secret in public: ClientHello, certificates, ECDHE and the first encrypted byte.",icon:"🔒"},
{id:"subnet",mod:5,title:"Subnet Calculator",desc:"Real CIDR math: network, broadcast, usable hosts and mask for any IPv4/prefix. Try /24, /26, /30 and /32.",icon:"⊞"},
{id:"firewall",mod:18,title:"Firewall Rules Simulator",desc:"Evaluate packets against an ordered rule set. First match wins — order is security policy.",icon:"🛡"},
{id:"password",mod:12,title:"Password Hashing & Avalanche Lab",desc:"SHA-256 fingerprints, the avalanche effect, entropy estimates — and why fast hashes fail for passwords.",icon:"#"},
{id:"cipher",mod:11,title:"Caesar & XOR Cipher Lab",desc:"Classical ciphers scored by eye: shifts preserve frequency; XOR shows the road to stream ciphers.",icon:"↻"},
{id:"dh",mod:12,title:"Diffie–Hellman Key Exchange Lab",desc:"Public numbers, private secrets, one shared secret. Pick small primes and watch both sides agree.",icon:"⚿"},
{id:"rsa",mod:12,title:"RSA Mathematics Lab",desc:"Toy RSA end-to-end: primes → keys → encrypt → decrypt. Then see why 2048-bit factoring is a different universe.",icon:"κ"},
{id:"binary-cpu",mod:1,title:"Binary Converter & CPU Visualizer",desc:"Decimal↔binary↔hex conversions plus a stepping fetch–decode–execute machine you can drive.",icon:"01"},
{id:"sqli",mod:14,title:"SQL Injection Prevention Lab",desc:"The same payload through a vulnerable string-built query vs a parameterized query. Simulation only — no database, no attack on real systems.",icon:"⛔"},
{id:"xss",mod:14,title:"XSS Prevention Lab",desc:"Raw output vs context-encoded output. The payload is rendered inert (escaped preview + sandboxed frame) to teach the defense.",icon:"✕"},
{id:"logtriage",mod:28,title:"SOC Log Triage Lab",desc:"Ten log lines. Click the suspicious ones, get scored, and learn what a SOC analyst hunts first.",icon:"◎"},
{id:"integrity",mod:26,title:"File Integrity Verifier",desc:"Hash a file's contents, store the fingerprint, then tamper and watch verification catch it — the core of forensics & monitoring.",icon:"✓"},
{id:"threatmodel",mod:9,title:"STRIDE Threat Modeling Lab — Online Banking",desc:"Click each component, classify its STRIDE threats, and match mitigations. The Module 9 practical, interactive.",icon:"⬢"},
{id:"irsim",mod:27,title:"Incident Response Simulation",desc:"A fictional ransomware timeline. Make containment decisions under pressure and get an after-action score.",icon:"⚑"},
];

function renderPacket(el){
 el.innerHTML=shell("packet","Packet Journey Simulator","Send an HTTP GET from your laptop to a web server. Click through each hop: the frame is rebuilt at every router, the IP stays end-to-end, and TCP carries the byte stream reliably.",
 `<div id="pkt-steps"></div>`);
 const S=[
  {t:"Your laptop builds the packet",b:`<div class="flow"><div class="node hot"><b>💻 Laptop</b><span class="mono small">192.168.1.10:54321</span></div><span class="arrow">→</span><div class="node"><b>HTTP/TCP/IP/Ethernet</b><span class="small muted">GET /index.html</span></div></div><p><strong>Application:</strong> HTTP <code>GET /index.html HTTP/1.1</code>. <strong>TCP</strong> adds ports + sequence number. <strong>IP</strong> adds source/destination. <strong>Ethernet</strong> adds MAC addresses for the local hop.</p>`},
  {t:"The switch learns and forwards",b:`<p>The switch reads the destination MAC, consults its CAM table (learned from source MACs), and forwards only to the right port — unlike a hub, which floods everything. <em>Security note:</em> switches can be attacked by CAM exhaustion; port security + 802.1X are the counters.</p><pre>Ethernet: src 3C:7A:.., dst GATEWAY-MAC | IP: 192.168.1.10 → 203.0.113.20 | TCP: 54321 → 443</pre>`},
  {t:"The router examines the destination IP",b:`<p>Your gateway sees destination <code>203.0.113.20</code> is <strong>not</strong> on the local subnet, so it consults its routing table (longest-prefix match) and forwards to the next hop. It strips the old Ethernet frame and builds a new one for the next link — frames are local, packets are end-to-end.</p>`},
  {t:"Crossing networks (NAT + ISP)",b:`<p>Your home router performs <strong>NAT</strong>: <code>192.168.1.10:54321 → PUBLIC-IP:61001</code>, recording the mapping so replies return. ISP routers repeat longest-prefix routing across autonomous systems. TTL decrements each hop; at zero the packet dies (that's how <code>traceroute</code> works).</p>`},
  {t:"The server receives and replies",b:`<p>The server's NIC → kernel → TCP stack reassembles the byte stream in order → TLS decrypts (if HTTPS) → HTTP handler responds. The reply retraces the path. Your browser renders progressively as bytes arrive.</p><div class="callout good"><strong>Inspect it yourself:</strong> capture on <em>your own</em> VM with Wireshark/tcpdump and compare every field with this simulation.</div>`},
 ];
 stepper("pkt-steps",S,s=>s.b);
}
function renderDns(el){
 el.innerHTML=shell("dns","DNS Resolution Lab","Type a name, follow the resolver. Every step is cacheable — TTLs are why DNS feels instant after the first lookup.",
 `<div class="flex mb"><div style="flex:2;min-width:220px"><label>Hostname</label><input id="dnsName" value="www.example.com"></div>
  <div style="flex:1;min-width:160px"><label>Cached TTL remaining</label><select id="dnsTtl"><option value="0">0s — cold cache</option><option value="180">180s — warm cache</option></select></div></div>
  <div id="dns-steps"></div>`);
 function run(){
   const name=$("#dnsName").value.trim()||"www.example.com", ttl=+$("#dnsTtl").value;
   const parts=name.split("."), host=parts[0], tld=parts[parts.length-2]||"com";
   const steps= ttl>0 ? [
     {t:"Cache hit — no network needed",b:`<p>The stub resolver checks cache first: <code>${esc(name)} → 93.184.216.34</code> with ${ttl}s of TTL left. <strong>Lesson:</strong> most DNS answers never leave your machine. Attackers know this — cache poisoning targets exactly this trust.</p>`},
     {t:"Done in microseconds",b:`<p>Your browser now opens TCP/TLS to <code>93.184.216.34:443</code>. The whole internet naming system is, most of the time, a local cache hit.</p>`},
   ] : [
     {t:"Browser asks the recursive resolver",b:`<p><code>${esc(name)}</code> is not cached. Your OS asks your recursive resolver (ISP or 8.8.8.8-style): “Who is ${esc(name)}?” The resolver does the legwork so you don't have to.</p>`},
     {t:"Root servers point to the TLD",b:`<p>The resolver asks a <strong>root</strong> server: “Who answers for <code>.${esc(tld)}</code>?” Root answers with a referral to <code>.${esc(tld)}</code> nameservers. Root sees the query — privacy note: DoH/DoT encrypt this leg.</p>`},
     {t:"TLD points to the authoritative zone",b:`<p>Asking the <code>.${esc(tld)}</code> server for <code>${esc(parts.slice(-2).join("."))}</code> returns a referral to that zone's authoritative nameservers.</p>`},
     {t:"Authoritative answer + caching",b:`<p>The authoritative server for <code>${esc(tld)}</code> zone owner answers: <code>${esc(name)} A 93.184.216.34, TTL 300</code>. The resolver caches it for 300s — every client behind it now gets instant answers. <strong>DNSSEC</strong> would sign this chain so resolvers can verify authenticity.</p>`},
   ];
   stepper("dns-steps",steps,s=>s.b);
 }
 $("#dnsName").addEventListener("change",run); $("#dnsTtl").addEventListener("change",run); run();
}
function renderTcp(el){
 el.innerHTML=shell("tcp","TCP Handshake Lab","Reliability begins before a single byte of data: both sides must agree on initial sequence numbers and window sizes.",
 `<div id="tcp-steps"></div>`);
 const S=[
  {t:"CLOSED → SYN",b:`<p>Client picks a random initial sequence number <code>ISN=1000</code> and sends <code>SYN seq=1000</code>. Nothing is trusted yet — this is also connection #1 a SYN-flood abuses (defense: SYN cookies).</p><pre>Client → Server : SYN, seq=1000, MSS=1460, window=64240</pre>`},
  {t:"SYN → SYN-ACK",b:`<p>Server allocates state, picks <code>ISN=5000</code>, replies <code>SYN-ACK seq=5000 ack=1001</code> — “I heard your 1000; next expected is 1001.”</p><pre>Server → Client : SYN-ACK, seq=5000, ack=1001</pre>`},
  {t:"ACK → ESTABLISHED",b:`<p>Client sends <code>ACK seq=1001 ack=5001</code>. Both sides are now ESTABLISHED with synchronized sequence spaces. Data flows with ACKs, retransmission, flow control and congestion control on top.</p><pre>Client → Server : ACK, seq=1001, ack=5001  →  ESTABLISHED ✓</pre><div class="callout"><strong>Why 3 messages, not 2?</strong> Each side must prove to the other that it can both send <em>and</em> receive, and synchronize ISNs against old/delayed segments.</div>`},
 ];
 stepper("tcp-steps",S,s=>s.b);
}
function renderTls(el){
 el.innerHTML=shell("tls","TLS Handshake Lab (TLS 1.3, simplified)","The handshake is the Module 12 story told live: public-key math agrees ephemeral secrets; certificates bind them to names; symmetric crypto takes over.",
 `<div id="tls-steps"></div>`);
 const S=[
  {t:"ClientHello",b:`<p>Browser → server: supported cipher suites, a random nonce, and an ECDHE <strong>key share</strong> (public half of a one-time Diffie–Hellman). “If you pick this group, here's my share.”</p>`},
  {t:"ServerHello + certificate",b:`<p>Server picks parameters, sends its key share + <strong>certificate chain</strong>. Your browser validates: chain to a trusted CA, name matches, not expired, revocation status. This is the identity moment — a valid cert proves control of the domain, not honesty.</p>`},
  {t:"Shared secret (never transmitted)",b:`<p>Both sides combine private×peer-public (ECDHE) into the same secret. An eavesdropper saw both publics and still faces the discrete-log problem. Compromise of long-term keys later cannot decrypt recorded traffic — <strong>forward secrecy</strong>.</p>`},
  {t:"Finished — encrypted from here",b:`<p>Both sides derive session keys (HKDF), exchange authenticated <code>Finished</code> messages, and switch to AEAD (AES-GCM / ChaCha20-Poly1305) for HTTP. TLS 1.3 usually completes in <strong>1 round trip</strong>.</p><div class="callout warn"><strong>HTTPS does not protect against:</strong> a compromised endpoint, a malicious site with a valid cert, or metadata (who/when/how much). Encryption ≠ trust.</div>`},
 ];
 stepper("tls-steps",S,s=>s.b);
}
function renderSubnet(el){
 el.innerHTML=shell("subnet","IP Subnet Calculator","Type any IPv4 network. The math is exact — this is the same calculation routers and exams do.",
 `<div class="searchbar"><div style="flex:2;min-width:200px"><label>IP address</label><input id="snIp" value="192.168.1.130"></div>
 <div style="flex:1;min-width:140px"><label>Prefix (CIDR)</label><input id="snPre" type="number" min="0" max="32" value="26"></div>
 <button class="btn btn-primary" id="snGo">Calculate</button></div>
 <div id="snOut" class="mt"></div>`);
 function run(){const r=subnet($("#snIp").value.trim(),+$("#snPre").value);
   $("#snOut").innerHTML= r? `<div class="grid g4">${[["Network",r.network],["Broadcast",r.broadcast],["Mask",r.mask],["First host",r.first],["Last host",r.last],["Usable hosts",r.hosts],["Total addresses",r.total],["Type", +$("#snPre").value>=31?"Point-to-point / host":"Network"]].map(([k,v])=>`<div class="card"><span class="tag">${k}</span><div class="mono" style="font-size:1.05rem;margin-top:8px">${esc(v)}</div></div>`).join("")}</div>
   <p class="muted mt">/26 ⇒ 64 addresses, 62 usable. Splitting <code>192.168.1.0/24</code> into four /26s gives .0, .64, .128, .192 — try <code>192.168.1.0</code> with /26 then /27, and watch usable counts halve each time.</p>`
   : `<div class="callout bad">Invalid IP/prefix. IPv4 only here; prefix must be 0–32.</div>`;}
 $("#snGo").addEventListener("click",run); run();
}
function renderFirewall(el){
 const RULES=[["1","ALLOW","tcp","*",443,"HTTPS to web servers"],["2","ALLOW","tcp","10.0.0.0/8",22,"SSH from internal bastion range"],["3","DENY","tcp","*",23,"Telnet — never"],["4","DENY","*","*", "*","Default deny"]];
 el.innerHTML=shell("firewall","Firewall Rules Simulator","Ordered, first-match-wins. Submit a packet and trace which rule decides its fate.",
 `<div class="card mb"><h3>Active rule set (evaluated top → bottom)</h3><table><tr><th>#</th><th>Action</th><th>Proto</th><th>Source</th><th>Dst port</th><th>Intent</th></tr>
 ${RULES.map(r=>`<tr><td class="mono">${r[0]}</td><td><span class="tag ${r[1]==="ALLOW"?"em":"rd"}">${r[1]}</span></td><td>${r[2]}</td><td class="mono">${r[3]}</td><td class="mono">${r[4]}</td><td class="muted">${r[5]}</td></tr>`).join("")}</table></div>
 <div class="searchbar">
  <div style="flex:1;min-width:150px"><label>Protocol</label><select id="fwProto"><option>tcp</option><option>udp</option></select></div>
  <div style="flex:1;min-width:170px"><label>Source IP</label><input id="fwSrc" value="203.0.113.9"></div>
  <div style="flex:1;min-width:140px"><label>Destination port</label><input id="fwPort" type="number" value="443"></div>
  <button class="btn btn-primary" id="fwGo">Evaluate packet</button></div><div id="fwOut" class="mt"></div>`);
 function inRange(ip,net){if(net==="*")return true;const [b,p]=net.split("/");const s=subnet(ip,0),t=subnet(b,+p);return s&&t&&(s.network>=t.network&&ipToInt(ip)<=ipToInt(t.broadcast))}
 function run(){const proto=$("#fwProto").value,src=$("#fwSrc").value.trim(),port=+$("#fwPort").value;let verdict=null,why="";
   for(const r of RULES){const pm=r[2]==="*"||r[2]===proto;const sm=inRange(src,r[3]);const dm=r[4]==="*"||+r[4]===port;
     if(pm&&sm&&dm){verdict=r[1];why=`Rule ${r[0]} matched first (${r[5]}). Evaluation stops here.`;break}}
   $("#fwOut").innerHTML=verdict?`<div class="callout ${verdict==="ALLOW"?"good":"bad"}"><strong>${verdict}</strong> — ${esc(proto.toUpperCase())} ${esc(src)} → :${port}. ${why} Try port 23 (Telnet must die), port 22 from 8.8.8.8 vs 10.1.2.3, then 8080 (default deny).</div>`:`<div class="callout bad">No rule matched — implicit default deny.</div>`;}
 $("#fwGo").addEventListener("click",run); run();
}
function renderPassword(el){
 el.innerHTML=shell("password","Password Hashing & Avalanche Lab","SHA-256 via the Web Crypto API — your browser's real implementation. Change one character and watch ~half the bits flip.",
 `<div class="searchbar"><div style="flex:2;min-width:220px"><label>Text A</label><input id="pwA" value="correct horse battery staple"></div>
 <div style="flex:2;min-width:220px"><label>Text B (change one character)</label><input id="pwB" value="correct horse battery staplf"></div>
 <button class="btn btn-primary" id="pwGo">Hash both</button></div>
 <div id="pwOut" class="mt"></div>
 <div class="card mt"><h3>Password strength estimator</h3><div class="searchbar"><div style="flex:3;min-width:220px"><label>Test password (never reuse a real one here)</label><input id="pwTest" type="password" placeholder="Type a practice password…"></div></div>
 <div id="pwScoreOut" class="mt"></div>
 <p class="muted small">Entropy ≈ length × log₂(pool). Servers must store Argon2/bcrypt hashes with unique salts — SHA-256 is far too fast for passwords. Use a password manager + MFA for real accounts.</p></div>`);
 async function run(){const a=await sha256($("#pwA").value),b=await sha256($("#pwB").value);
  let diff=0;for(let i=0;i<a.length;i+=2){const x=parseInt(a.substr(i,2)^b.substr(i,2),16);diff+=x.toString(2).padStart(8,"0").split("1").length-1}
  $("#pwOut").innerHTML=`<div class="grid g2"><div class="card"><span class="tag">A · SHA-256</span><div class="mono-out mt">${a}</div></div>
  <div class="card"><span class="tag am">B · SHA-256</span><div class="mono-out mt">${b}</div></div></div>
  <div class="callout ${diff>80?"good":"warn"} mt"><strong>${diff} of 256 bits differ</strong> after a one-character change — the avalanche effect. Predictable inputs → unpredictable-looking, irreversible fingerprints. That's why integrity checks and Git commits use hashes.</div>`;}
 $("#pwGo").addEventListener("click",run); run();
 $("#pwTest").addEventListener("input",e=>{const s=pwScore(e.target.value);
   $("#pwScoreOut").innerHTML=e.target.value?`<div class="flex"><span class="tag ${s.score>=3?"em":s.score>=2?"am":"rd"}">${s.label}</span><span class="muted">≈ ${s.bits} bits of entropy · bar length ${"█".repeat(s.score*3)||"∅"}</span></div>
   <div class="progress mt"><i style="width:${s.score*20}%"></i></div><p class="muted small mt">Practice only — never type real passwords into websites.</p>`:"";});
}
function renderCipher(el){
 el.innerHTML=shell("cipher","Caesar & XOR Cipher Lab","Classical cryptography in 30 seconds: a shift cipher and the XOR that modern stream ciphers still use.",
 `<div class="searchbar"><div style="flex:3;min-width:220px"><label>Plaintext</label><input id="ciText" value="MEET AT THE PARK AT DAWN"></div>
 <div style="flex:1;min-width:110px"><label>Caesar shift</label><input id="ciShift" type="number" value="7"></div>
 <div style="flex:1;min-width:110px"><label>XOR key (0–255)</label><input id="ciKey" type="number" value="42"></div>
 <button class="btn btn-primary" id="ciGo">Encrypt</button></div><div id="ciOut" class="mt"></div>
 <div class="callout mt"><strong>Why Caesar falls:</strong> only 25 keys exist, and letter frequency (E≈12% in English) survives every shift. Try shift 7 vs 19 — decryption is just the inverse shift. XOR with a repeating short key falls to the same frequency logic; ChaCha20 fixes it with a huge counter-derived keystream and a nonce.</div>`);
 function run(){const t=$("#ciText").value,s=+$("#ciShift").value||0,k=((+$("#ciKey").value||0)%256+256)%256;
  const c=caesar(t,s),x=xorText(t,k),xb=[...x].map(ch=>ch.charCodeAt(0).toString(16).padStart(2,"0")).join(" ");
  $("#ciOut").innerHTML=`<div class="grid g2"><div class="card"><span class="tag">Caesar (+${s})</span><div class="mono-out mt">${esc(c)}</div><p class="small muted mt">Decrypt: shift by ${26-(s%26||26)} (inverse).</p></div>
  <div class="card"><span class="tag vi">XOR (key ${k})</span><div class="mono-out mt">${esc(xb)}</div><p class="small muted mt">Same key decrypts: XOR is its own inverse — try it.</p></div></div>`;}
 $("#ciGo").addEventListener("click",run); run();
}
function renderDh(el){
 el.innerHTML=shell("dh","Diffie–Hellman Key Exchange Lab","Toy parameters so you can verify every number by hand. Real systems use 2048-bit+ groups or elliptic curves (ECDHE in TLS 1.3).",
 `<div class="searchbar">
  <div><label>Prime p</label><input id="dhP" type="number" value="23"></div><div><label>Generator g</label><input id="dhG" type="number" value="5"></div>
  <div><label>Alice secret a</label><input id="dhA" type="number" value="6"></div><div><label>Bob secret b</label><input id="dhB" type="number" value="15"></div>
  <button class="btn btn-primary" id="dhGo">Exchange</button></div><div id="dhOut" class="mt"></div>`);
 function run(){const p=+$("#dhP").value,g=+$("#dhG").value,a=+$("#dhA").value,b=+$("#dhB").value;
  try{const A=modPow(g,a,p),B=modPow(g,b,p),sa=modPow(B,a,p),sb=modPow(A,b,p);
  $("#dhOut").innerHTML=`<div class="flow"><div class="node"><b>Alice</b><span class="small muted">secret a=${a}</span></div><span class="arrow">⇄ public A=${A}, B=${B}</span><div class="node"><b>Bob</b><span class="small muted">secret b=${b}</span></div></div>
  <pre>Alice computes B^a mod p = ${sa}   ·   Bob computes A^b mod p = ${sb}   ·   shared secret = ${sa}${sa===sb?" ✓":" ✗"}</pre>
  <p class="muted">An eavesdropper sees p=${p}, g=${g}, A=${A}, B=${B} — and to recover a or b must solve a discrete logarithm. Easy at p=23, infeasible at real sizes. <strong>Unauthenticated DH is MITM-vulnerable</strong> — TLS wraps it in certificates.</p>`;}
  catch(e){$("#dhOut").innerHTML=`<div class="callout bad">Check inputs: p must be prime, secrets ≥1.</div>`}}
 $("#dhGo").addEventListener("click",run); run();
}
function renderRsa(el){
 el.innerHTML=shell("rsa","RSA Mathematics Lab","Complete toy RSA with hand-checkable primes. Security scales with key size — 61×53 is breakable by eye; RSA-2048 is not.",
 `<div class="searchbar"><div><label>Prime p</label><input id="rsP" type="number" value="61"></div><div><label>Prime q</label><input id="rsQ" type="number" value="53"></div>
 <div><label>Message m (&lt; n)</label><input id="rsM" type="number" value="65"></div><button class="btn btn-primary" id="rsGo">Run RSA</button></div><div id="rsOut" class="mt"></div>`);
 function egcd(a,b){return b?Object.assign(egcd(b,a%b),{}):{g:a,x:1,y:0}}
 function inv(a,m){let [old_r,r]=[a,m],[old_s,s]=[1,0];while(r){const q=Math.floor(old_r/r);[old_r,r]=[r,old_r-q*r];[old_s,s]=[s,old_s-q*s]}return (old_s%m+m)%m}
 function run(){const p=+$("#rsP").value,q=+$("#rsQ").value,m=+$("#rsM").value,n=p*q,phi=(p-1)*(q-1);
  let e=2;while(e<phi&&egcd(e,phi).g!==1)e++; const d=inv(e,phi); const c=modPow(m,e,n),back=modPow(c,d,n);
  $("#rsOut").innerHTML=`<pre>n = p·q = ${p}·${q} = ${n}
φ(n) = (p−1)(q−1) = ${phi}
e (smallest coprime &gt;1) = ${e}      d = e⁻¹ mod φ(n) = ${d}
encrypt: c = m^e mod n = ${m}^${e} mod ${n} = ${c}
decrypt: m = c^d mod n = ${c}^${d} mod ${n} = ${back} ${back===m?"✓":"✗"}</pre>
  <div class="callout"><strong>Public key</strong> (n=${n}, e=${e}) — share freely. <strong>Private key</strong> d=${d} — never share. Factoring ${n} (${p}×${q}) took you one glance; factoring a 2048-bit n is believed infeasible classically — and Shor's quantum algorithm is why post-quantum migration (Module 36) matters.</div>`;}
 $("#rsGo").addEventListener("click",run); run();
}
function renderBinaryCpu(el){
 el.innerHTML=shell("binary-cpu","Binary Converter & CPU Visualizer","Conversions first, then drive a tiny CPU through fetch–decode–execute.",
 `<div class="searchbar"><div style="flex:1;min-width:150px"><label>Decimal</label><input id="bcDec" type="number" value="173"></div>
 <div style="flex:1;min-width:150px"><label>Binary</label><input id="bcBin" class="mono"></div>
 <div style="flex:1;min-width:150px"><label>Hex</label><input id="bcHex" class="mono"></div></div>
 <div id="bcOut" class="mt"></div><hr style="border-color:var(--line2)" class="mt mb">
 <h3>Fetch–Decode–Execute: compute 7 + 5</h3><div id="cpu-steps"></div>`);
 function conv(){const d=parseInt($("#bcDec").value)||0;$("#bcBin").value=d.toString(2);$("#bcHex").value="0x"+d.toString(16).toUpperCase();
  $("#bcOut").innerHTML=`<p class="mono">173₁₀ = ${d.toString(2)}₂ = 0x${d.toString(16).toUpperCase()}₁₆ · 8 bits: <code>${d.toString(2).padStart(8,"0")}</code> · ASCII: ${d>=32&&d<127?esc(String.fromCharCode(d)):"(non-printable)"}</p>`}
 $("#bcDec").addEventListener("input",conv); conv();
 const S=[
  {t:"FETCH",b:`<pre>PC = 0x1000 → MAR ← PC. Control unit puts the address on the bus. Memory returns instruction word → MDR → IR.</pre><p><strong>State:</strong> PC=0x1000 · IR ← <code>LOAD R1, 7</code></p>`},
  {t:"DECODE",b:`<p>The control unit's decoder examines the opcode in IR: “LOAD immediate into R1.” It asserts control signals that will steer the datapath — no ALU work yet.</p><p><strong>State:</strong> IR=<code>LOAD R1,7</code> · decoded: dest=R1, value=7</p>`},
  {t:"EXECUTE (LOAD)",b:`<p>Datapath writes 7 into register R1. PC increments to 0x1004 — ready for the next instruction. <strong>Registers now:</strong> R1=7.</p>`},
  {t:"FETCH / DECODE (ADD)",b:`<pre>IR ← LOAD R2, 5 → decode: ADD destination R3 = R1 + R2</pre><p>Control unit fetches the next instruction and decodes the ALU operation and operand registers.</p>`},
  {t:"EXECUTE (ADD) → 12",b:`<p>The ALU adds: R3 = R1 + R2 = 7 + 5 = <strong>12</strong>. Flags (zero/carry) update. This 5-step dance, billions of times per second across billions of transistors, <em>is</em> computing — every program you will ever run is this loop.</p>`},
 ];
 stepper("cpu-steps",S,s=>s.b);
}
function renderSqli(el){
 el.innerHTML=shell("sqli","SQL Injection Prevention Lab","A <em>simulation</em> of query construction — no database is queried. Watch the payload become syntax in the vulnerable version, and stay inert data in the parameterized version.",
 `<div class="searchbar"><div style="flex:3;min-width:240px"><label>Username input (try: <span class="mono">' OR '1'='1</span>)</label><input id="sqIn" value="' OR '1'='1"></div>
 <button class="btn btn-primary" id="sqGo">Compare</button></div><div id="sqOut" class="mt"></div>`);
 function run(){const v=$("#sqIn").value;
  $("#sqOut").innerHTML=`<div class="grid g2">
   <div class="card" style="border-color:rgba(248,113,113,.45)"><span class="tag rd">✗ Vulnerable — string built</span><pre class="mt">SELECT * FROM users
WHERE username = '${esc(v)}'</pre>
   <p class="small">The database parses your input <strong>as SQL</strong>. With <code>' OR '1'='1</code> the predicate becomes always-true → every row matches → authentication bypass (in a real vulnerable app).</p></div>
   <div class="card" style="border-color:rgba(52,211,153,.45)"><span class="tag em">✓ Secure — parameterized</span><pre class="mt">SELECT * FROM users
WHERE username = ?   -- bound param:
-- value: ${esc(v)}</pre>
   <p class="small">The driver sends code and data on separate channels. Your input can <strong>never</strong> become syntax — it's compared as a literal string. This is the fix: parameterized queries/prepared statements, plus least-privilege DB accounts.</p></div></div>
   <div class="callout warn mt"><strong>Rule:</strong> never concatenate untrusted input into SQL, shell commands, LDAP filters or templates. Structure beats sanitization.</div>`;}
 $("#sqGo").addEventListener("click",run); run();
}
function renderXss(el){
 el.innerHTML=shell("xss","XSS Prevention Lab","The payload you type is <em>never executed</em>: the left side shows it escaped (inert text), the right side shows it inside a sandboxed frame with scripts disabled — so you see the defense, safely.",
 `<div class="searchbar"><div style="flex:3;min-width:240px"><label>Comment text (try: <span class="mono">&lt;img src=x onerror=alert(1)&gt;</span>)</label><input id="xsIn" value="<b>Hello</b> <script>alert(1)<\/script>"></div>
 <button class="btn btn-primary" id="xsGo">Render both ways</button></div><div id="xsOut" class="mt"></div>`);
 function run(){const v=$("#xsIn").value;
  $("#xsOut").innerHTML=`<div class="grid g2">
   <div class="card" style="border-color:rgba(52,211,153,.45)"><span class="tag em">✓ Safe — output-encoded</span><div class="mono-out mt">${esc(v)}</div><p class="small mt">Special chars became entities (<code>&amp;lt;</code> etc.). The browser displays text; it cannot become markup or script. Frameworks (React, Angular) do this by default.</p></div>
   <div class="card" style="border-color:rgba(248,113,113,.45)"><span class="tag rd">✗ Unsafe pattern — raw HTML (sandboxed demo)</span><iframe sandbox class="mt" title="Sandboxed XSS demo" style="width:100%;height:90px;background:#070b12;border:1px solid var(--line2);border-radius:10px" srcdoc="&lt;body style='color:#e8eff7;font-family:sans-serif'&gt;Comment: ${esc(v).replace(/"/g,"&quot;")}&lt;/body&gt;"></iframe><p class="small mt">In a real vulnerable app, <code>&lt;script&gt;</code> here would run in victims' browsers (stored XSS). Defenses: context-aware encoding, CSP, HttpOnly cookies, Trusted Types.</p></div></div>`;}
 $("#xsGo").addEventListener("click",run); run();
}
function renderLog(el){
 const LINES=[
  ["10.0.2.14 - - [08:01:12] \"GET /index.html HTTP/1.1\" 200 4312",0],
  ["10.0.2.14 - - [08:01:40] \"GET /admin HTTP/1.1\" 403 209",1,"Brute-force/probing of admin path"],
  ["Failed password for invalid user oracle from 203.0.113.88 port 51234 ssh2",1,"SSH brute force pattern"],
  ["10.0.3.5 - - [08:03:02] sudo: alice : COMMAND=/usr/bin/cat /etc/shadow",1,"Privilege misuse — alice shouldn't read shadow"],
  ["sshd[2210]: Accepted publickey for bob from 10.0.3.22",0],
  ["10.0.2.9 - - \"POST /login?id=1' OR '1'='1 HTTP/1.1\" 200",1,"SQLi attempt in query"],
  ["CRON-INFO (root) CMD (daily backup.sh)",0],
  ["10.0.4.1 - - \"GET /../../etc/passwd HTTP/1.1\" 400",1,"Path traversal attempt"],
  ["kernel: [usb 1-2] new high-speed USB device disconnected after 4s",0],
  ["10.0.9.9 - - DNS query TXT random-looking-subdomain.evil.example flags=0x8180",1,"Possible DNS tunneling/exfil pattern"],
 ];
 el.innerHTML=shell("logtriage","SOC Log Triage Lab","Click every suspicious line, then score yourself. Real SOC work: separate signal from noise fast, then escalate with evidence.",
 `<div id="ltList" class="mono-out" style="padding:8px">${LINES.map((l,i)=>`<div class="logline" data-i="${i}">${esc(l[0])}<span class="flg"></span></div>`).join("")}</div>
 <div class="flex mt"><button class="btn btn-primary" id="ltScore">Score my triage</button><span id="ltOut" class="muted"></span></div>`);
 const picked=new Set();
 $$(".logline",el).forEach(n=>n.addEventListener("click",()=>{const i=+n.dataset.i;picked.has(i)?picked.delete(i):picked.add(i);n.classList.toggle("sel",picked.has(i));n.style.background=picked.has(i)?"rgba(0,229,255,.12)":""}));
 $("#ltScore").addEventListener("click",()=>{
   let tp=0,fp=0,fn=[];LINES.forEach((l,i)=>{if(l[1]&&picked.has(i))tp++;else if(l[1]&&!picked.has(i))fn.push(l[2]);else if(!l[1]&&picked.has(i))fp++});
   const total=LINES.filter(l=>l[1]).length;
   $("#ltOut").innerHTML=`<strong style="color:${tp===total&&fp===0?"var(--em)":"var(--am)"}">${tp}/${total} threats caught</strong> · ${fp} false alarm(s)${fn.length?`<br><span class="small">Missed: ${fn.join(" · ")}</span>`:""}`;
   $$(".logline",el).forEach((n,i)=>{const l=LINES[i];n.classList.add(l[1]?"sus":"ok");n.querySelector(".flg").textContent=l[1]?("⚠ "+l[2]):"routine";});
 });
}
function renderIntegrity(el){
 el.innerHTML=shell("integrity","File Integrity Verification Lab","Hash a 'file', record the fingerprint — then tamper with it and watch verification fail. This is how forensics, package managers and SIEM file-integrity monitoring work.",
 `<div class="searchbar"><div style="flex:3;min-width:220px"><label>File contents</label><input id="fiText" value="patient-record-1042: blood-type O+, consent=true"></div>
 <button class="btn" id="fiHash">Hash &amp; record baseline</button><button class="btn btn-primary" id="fiVerify">Verify now</button></div>
 <div id="fiOut" class="mt"></div>`);
 let base=null;
 async function hash(){base=await sha256($("#fiText").value);
   $("#fiOut").innerHTML=`<div class="callout good"><strong>Baseline recorded</strong><div class="mono-out mt">SHA-256: ${base}</div><p class="small">Now edit the file text above (e.g. change O+ to A+) and press <em>Verify now</em>.</p></div>`;}
 $("#fiHash").addEventListener("click",hash);
 $("#fiVerify").addEventListener("click",async()=>{if(!base){$("#fiOut").innerHTML=`<div class="callout warn">Record a baseline first.</div>`;return}
  const now=await sha256($("#fiText").value);
  $("#fiOut").innerHTML= now===base?`<div class="callout good"><strong>✓ INTEGRITY OK</strong> — hash matches baseline.<div class="mono-out mt">${now}</div></div>`
   :`<div class="callout bad"><strong>✗ TAMPER DETECTED</strong> — current hash differs from baseline. In production this pages the SOC.<div class="mono-out mt">now: ${now}\nbase: ${base}</div></div>`;});
 hash();
}
function renderThreat(el){
 const COMP=[
  ["Web app / API","Spoofing (fake login), Tampering (price/balance), Info disclosure (IDOR) → MITRE-style: enforce server-side authZ, parameterized queries, output encoding.","AuthN/Z per request, least-privilege DB user, audit log immutability."],
  ["Identity provider","Credential stuffing, MFA fatigue, token theft → MFA (phishing-resistant FIDO2), rate-limiting, breached-password screening." ,"Passwordless/FIDO2 + risk-based step-up authentication."],
  ["Database","SQLi, excessive data exposure, backup theft → parameterized queries, encryption at rest, field-level tokenization for PAN." ,"Backups encrypted, tested restores, no prod data in dev."],
  ["Payment flow","Man-in-the-middle, replay, race conditions → TLS+HSTS, idempotency keys, nonces, server-side amount recomputation." ,"PCI DSS scope minimization via hosted payment fields."],
  ["Admin console","Privilege escalation, session fixation → short sessions, JIT elevation, step-up auth for sensitive ops." ,"PAM vaulting with recorded sessions."],
 ];
 el.innerHTML=shell("threatmodel","STRIDE Threat Modeling — Online Banking","Click a component to reveal its threats and mitigations. This is the Module 9 practical: assets, trust boundaries, STRIDE, controls.",
 `<div class="chips mb" id="tmChips">${COMP.map((c,i)=>`<button class="chip ${i===0?"active":""}" data-tm="${i}">${esc(c[0])}</button>`).join("")}</div><div id="tmOut"></div>`);
 function show(i){const c=COMP[i];$$("#tmChips .chip").forEach((n,j)=>n.classList.toggle("active",j===i));
  $("#tmOut").innerHTML=`<div class="card"><h3>${esc(c[0])}</h3><p><strong style="color:var(--rd)">Threats:</strong> ${esc(c[1])}</p><div class="callout good"><strong>Mitigations:</strong> ${esc(c[2])}</div></div>`;}
 $$("#tmChips .chip").forEach(n=>n.addEventListener("click",()=>show(+n.dataset.tm))); show(0);
}
function renderIr(el){
 const SC=[
  {t:"08:12 — EDR alerts: ransomware precursor `vssadmin delete shadows` on FIN-WS-014",q:"First move?",o:["Power off the whole company network immediately","Isolate FIN-WS-014 from network, preserve volatile evidence, start IR bridge", "Delete the EDR alert as noise"],a:1,w:"Isolate fast (contain the host), capture memory/logs, declare incident — downtime decisions come from declared severity, not panic."},
  {t:"08:40 — Lateral movement suspected toward file server FS-02 (SMB admin$ access)",q:"Next containment?",o:["Wait for confirmation tomorrow","Snapshot FS-02, disable compromised account, block SMB east-west, hunt IOCs fleet-wide"],a:1,w:"Contain identity + segment: kill sessions/tokens, restrict SMB, hunt across EDR for the same hashes/behaviors."},
  {t:"11:05 — Attacker demands payment via note; backups verified clean (isolated, 2 days old)",q:"Recovery path?",o:["Pay immediately","Eradicate (remove persistence/tools), rebuild from known-good images, restore data, monitor hyper-carefully"],a:1,w:"No payment: restore from verified backups on rebuilt systems. Eradication precedes recovery, or you restore reinfected."},
  {t:"Day 3 — Service restored; executives ask 'are we sure it's gone?'",q:"Close-out requires…",o:["A press release","Lessons-learned: timeline, detection gaps (MFA, segmentation, EDR coverage), tracked remediation owners/dates"],a:1,w:"IR ends with improve: every gap gets an owner and deadline — or the next incident is a rerun."},
 ];
 el.innerHTML=shell("irsim","Incident Response Simulation","A fictional ransomware incident. Choose each response, get expert feedback, finish with an after-action grade.",
 `<div id="irBox"></div>`);
 let i=0,score=0;
 function draw(){const b=$("#irBox");
  if(i>=SC.length){b.innerHTML=`<div class="callout ${score>=3?"good":"warn"}"><strong>After-action: ${score}/${SC.length}</strong> — ${score>=3?"Solid IR instincts: contain, eradicate, recover, learn.":"Review Module 27, then replay — containment order matters."}<div class="flex mt"><button class="btn btn-primary" onclick="document.getElementById('irBox').scrollIntoView()">Replay (reload page)</button><a class="btn" href="#/module/27">Study Module 27</a></div></div>`;return}
  const s=SC[i];
  b.innerHTML=`<div class="quiz-q"><span class="tag">Incident ${i+1}/${SC.length}</span><h3 style="margin:10px 0 4px">${esc(s.q)}</h3><p class="muted">${esc(s.t)}</p>
  ${s.o.map((o,j)=>`<button class="opt" data-ir="${j}"><span>${"ABC"[j]}.</span><span>${esc(o)}</span></button>`).join("")}<div id="irFb"></div></div>`;
  $$("[data-ir]",b).forEach(n=>n.addEventListener("click",()=>{const j=+n.dataset.ir;const ok=j===s.a;if(ok)score++;
    $$("[data-ir]",b).forEach(x=>x.classList.add(+x.dataset.ir===s.a?"correct":+x.dataset.ir===j&&!ok?"wrong":""));n.disabled=true;
    $("#irFb").innerHTML=`<div class="feedback ${ok?"ok":"no"}">${ok?"✓":"✗"} ${esc(s.w)}<div class="flex mt"><button class="btn btn-sm btn-primary" id="irNext">${i===SC.length-1?"See after-action":"Continue →"}</button></div></div>`;
    $("#irNext").addEventListener("click",()=>{i++;draw()});}));}
 draw();
}

const RENDER={packet:renderPacket,dns:renderDns,tcp:renderTcp,tls:renderTls,subnet:renderSubnet,firewall:renderFirewall,password:renderPassword,cipher:renderCipher,dh:renderDh,rsa:renderRsa,"binary-cpu":renderBinaryCpu,sqli:renderSqli,xss:renderXss,logtriage:renderLog,integrity:renderIntegrity,threatmodel:renderThreat,irsim:renderIr};
window.CX_LABS=LABS; window.CX_RENDER_LAB=(id,el)=>{const f=RENDER[id]; if(f)f(el); else el.innerHTML="<p>Lab not found.</p>"};
})();
