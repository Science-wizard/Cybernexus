/* CyberNexus app — hash router, curriculum engine, progress (localStorage). */
(function(){
"use strict";
const D=window.CX_DATA, M=D.modules;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byNum=n=>M.find(m=>m.num===+n);
const findLesson=id=>{for(const m of M){const l=m.lessons.find(x=>x.id===id);if(l)return{lesson:l,module:m}}return null};
const NAV=[["#/","Home"],["#/paths","Learning Paths"],["#/curriculum","Curriculum"],["#/labs","Labs"],["#/viz","Visualizations"],["#/cases","Case Studies"],["#/assessments","Assessments"],["#/library","Knowledge Library"],["#/progress","My Progress"]];
$("#mainNav").innerHTML=NAV.map(([h,l])=>`<a href="${h}" data-nav="${h}">${l}</a>`).join("");
$("#navToggle").addEventListener("click",()=>{const n=$("#mainNav"),o=n.classList.toggle("open");$("#navToggle").setAttribute("aria-expanded",o)});

/* ---------- persistent progress ---------- */
const KEY="cybernexus-v1";
let S; try{S=JSON.parse(localStorage.getItem(KEY))||{}}catch(e){S={}}
S.done=S.done||{}; S.bm=S.bm||[]; S.notes=S.notes||{}; S.quiz=S.quiz||{}; S.seen=S.seen||[]; S.labDone=S.labDone||{};
const today=new Date().toISOString().slice(0,10);
if(!S.seen.includes(today)){S.seen.push(today);save()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}renderXP()}
window.__cxToast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),2600)};
function xp(){let x=Object.keys(S.done).length*10;for(const k in S.quiz)x+=S.quiz[k].score*5;return x}
function renderXP(){$("#xpPill").textContent=xp()+" XP"}
function modulePct(m){return m.lessons.length?Math.round(m.lessons.filter(l=>S.done[l.id]).length/m.lessons.length*100):0}
function masteryFor(m){const q=S.quiz[m.num];const pct=modulePct(m);if(q&&q.pct>=80&&pct===100)return"Expert";if(q&&q.pct>=80)return"Proficient";if(pct>=60)return"Competent";if(pct>0)return"Developing";return"Introduced"}
const BADGES=[
 ["🌱","First Steps","Complete your first lesson",()=>Object.keys(S.done).length>=1],
 ["🧭","Explorer","Finish Module 1 (Computers)",()=>modulePct(byNum(1))===100],
 ["🐧","Linux Hand","Finish Module 3 (Linux)",()=>modulePct(byNum(3))===100],
 ["🌐","Network Navigator","Finish Module 5 (Networking)",()=>modulePct(byNum(5))===100],
 ["🔐","Crypto Literate","Finish Module 12 (Modern Crypto)",()=>modulePct(byNum(12))===100],
 ["🧪","Lab Rat","Open any 5 labs",()=>Object.keys(S.labDone).length>=5],
 ["🎓","Quiz Ace","Score ≥80% on any module quiz",()=>Object.values(S.quiz).some(q=>q.pct>=80)],
 ["🏛️","Architect Mind","Finish all 39 modules",()=>M.every(m=>modulePct(m)===100)],
 ["🔥","Streak Starter","Visit on 3 different days",()=>S.seen.length>=3],
 ["📚","Scholar","Bookmark 5 lessons",()=>S.bm.length>=5],
];

/* ---------- shared bits ---------- */
const tags=m=>`<div class="meta-row"><span class="tag">${esc(m.level)}</span><span class="tag ${m.difficulty==="Advanced"?"rd":m.difficulty==="Intermediate"?"am":"em"}">${esc(m.difficulty)}</span><span class="tag">${m.lessons.length} lessons</span><span class="tag">~${m.minutes} min</span><span class="tag">${masteryFor(m)}</span></div>`;
const pbar=p=>`<div class="progress" role="progressbar" aria-valuenow="${p}"><i style="width:${p}%"></i></div>`;
function modCard(m){const p=modulePct(m);return `<article class="card"><span class="tag">Module ${m.num}</span><h3><a href="#/module/${m.num}" style="color:var(--txt);text-decoration:none">${esc(m.title)}</a></h3><p>${esc(m.overview)}</p>${tags(m)}${pbar(p)}<div class="flex mt"><span class="muted small">${p}% complete</span><a class="btn btn-sm ${p?"":"btn-primary"} right" href="#/lesson/${m.lessons[0].id}">${p?"Continue →":"Start →"}</a></div></article>`}

/* ---------- pages ---------- */
function Home(){
 const total=M.reduce((a,m)=>a+m.lessons.length,0);
 return `
 <section class="hero"><canvas id="netCanvas" aria-hidden="true"></canvas>
  <div class="hero-inner">
    <span class="eyebrow">The Complete Cybersecurity Learning Universe</span>
    <h1>MASTER THE ART OF<br><span class="grad">CYBERSECURITY</span></h1>
    <p class="lead">From understanding your first computer network to engineering enterprise-grade security architectures — explore the entire cybersecurity universe, one concept at a time. Understand the system. Discover the weakness. Engineer the defense.</p>
    <div class="hero-cta"><a class="btn btn-primary" href="#/lesson/${M[0].lessons[0].id}">▶ Start Learning</a><a class="btn" href="#/curriculum">Explore Curriculum</a><a class="btn btn-ghost" href="#/labs">Enter the Lab</a></div>
    <div class="stats">
      <div class="stat"><b>${M.length}</b><span>Modules · 13 parts</span></div>
      <div class="stat"><b>${total}</b><span>Lessons &amp; topics</span></div>
      <div class="stat"><b>${window.CX_LABS.length}</b><span>Interactive labs</span></div>
      <div class="stat"><b>7</b><span>Professional tracks</span></div>
      <div class="stat"><b>10</b><span>Case studies</span></div>
      <div class="stat"><b>${Object.keys(S.done).length}</b><span>Lessons you've completed</span></div>
    </div>
  </div>
 </section>
 <div class="wrap">
  <section><h2>Your progression</h2><p class="sec-sub">Five levels, zero assumed knowledge. Each level unlocks the next — revisit anything, anytime.</p>
   <div class="grid">${D.meta.levels.map((l,i)=>`<div class="card"><span class="tag ${["em","am","","vi","rd"][i]}">Level ${i+1}</span><h3>${esc(l.name)}</h3><p>${esc(l.desc)}</p><p class="small">${M.filter(m=>m.level===l.name).length} modules · <a href="#/curriculum?level=${encodeURIComponent(l.name)}">browse →</a></p></div>`).join("")}</div>
  </section>
  <section><h2>Featured learning paths</h2><p class="sec-sub">After the foundations, specialize. Seven professional tracks, each mapped to the modules that build it.</p>
   <div class="grid g3">${D.tracks.slice(0,3).map(t=>trackCard(t)).join("")}</div>
   <p class="mt"><a class="btn" href="#/paths">All 7 tracks →</a></p></section>
  <section><h2>Curriculum at a glance</h2><p class="sec-sub">Computing → Networking → Security → Cryptography → Web → Offense/Defense → Systems → Forensics → Cloud → Advanced Engineering → Governance.</p>
   ${D.parts.map(p=>`<details ${p.modules[0]===1?"open":""}><summary>Part ${p.roman} — ${esc(p.title)} <span class="muted small">(${p.modules.length} modules)</span></summary><div class="grid g3 mt">${p.modules.map(n=>modCard(byNum(n))).join("")}</div></details>`).join("")}
  </section>
  <section><h2>CyberNexus Lab previews</h2><p class="sec-sub">Real simulations in your browser — subnet math, TLS handshakes, RSA, firewall rules, SOC triage. Safe by design: defensive, local, authorized.</p>
   <div class="grid g4">${window.CX_LABS.slice(0,4).map(l=>labCard(l)).join("")}</div>
   <p class="mt"><a class="btn btn-primary" href="#/labs">Open all labs →</a></p></section>
  <section><h2>The principles under everything</h2><p class="sec-sub">Three properties every control protects, three questions every design must answer.</p>
   <div class="grid g3">
    ${[["🔒 Confidentiality","Only the right people can read it.","Encryption, access control, classification. <a href='#/module/8'>Module 8 →</a>"],["🧬 Integrity","It is what it claims to be — unaltered.","Hashes, signatures, version control. <a href='#/module/12'>Module 12 →</a>"],["⏱ Availability","It's there when needed.","Backups, redundancy, DDoS defense. <a href='#/module/18'>Module 18 →</a>"],["🪪 Authentication","Prove who you are.","Passwords + MFA, passkeys, certificates. <a href='#/module/22'>Module 22 →</a>"],["🎛 Authorization","Prove what you're allowed to do.","RBAC/ABAC, least privilege. <a href='#/module/22'>Module 22 →</a>"],["📜 Accountability","Actions leave attributable evidence.","Logging, SIEM, audit trails. <a href='#/module/28'>Module 28 →</a>"]].map(c=>`<div class="card glass"><h3>${c[0]}</h3><p>${c[1]}<br>${c[2]}</p></div>`).join("")}
   </div></section>
  <section><h2>Learn from real failures</h2><p class="sec-sub">WannaCry, SolarWinds, Equifax, Log4Shell — defensive lessons from public incidents.</p>
   <div class="grid g3">${D.cases.slice(0,3).map(c=>caseCard(c)).join("")}</div>
   <p class="mt"><a class="btn" href="#/cases">All case studies →</a></p></section>
 </div>`;
}
function trackCard(t){return `<article class="card"><span class="tag vi">Track ${t.id}</span><h3>${esc(t.title)}</h3><p>${esc(t.description)}</p><p class="small muted">${t.focus.slice(0,3).map(esc).join(" · ")}</p><div class="flex mt"><a class="btn btn-sm" href="#/paths">View track →</a><span class="muted small">${t.modules.length} core modules</span></div></article>`}
function labCard(l){const m=byNum(l.mod);return `<article class="card"><div style="font-size:1.6rem">${l.icon}</div><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p><div class="flex"><a class="btn btn-sm btn-primary" href="#/lab/${l.id}">Launch lab</a><a class="small" href="#/module/${l.mod}">Module ${l.mod}</a></div></article>`}
function caseCard(c){return `<article class="card"><span class="tag rd">Case study</span><h3><a href="#/case/${c.id}" style="color:var(--txt);text-decoration:none">${esc(c.title)}</a></h3><p>${esc(c.background)}</p><p class="small"><strong style="color:var(--em)">Lesson:</strong> ${esc(c.lessons.split(".")[0])}.</p></article>`}

function Paths(){
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › Learning Paths</div>
 <h1 style="font-size:2.2rem">Professional Specialization Tracks</h1>
 <p class="sec-sub">Complete the foundations first (Parts I–III), then follow a track. Every offensive track stays inside explicitly authorized environments.</p>
 ${D.tracks.map(t=>`<div class="card mb" id="track-${t.id}"><span class="tag vi">Track ${t.id}</span><h3 style="font-size:1.3rem">${esc(t.title)}</h3><p>${esc(t.description)}</p>
 <div class="flex">${t.focus.map(f=>`<span class="tag">${esc(f)}</span>`).join("")}</div>
 <h4 style="margin:18px 0 8px">Core modules</h4><div class="grid g2">${t.modules.map(n=>{const m=byNum(n);return `<div class="card" style="padding:16px"><strong>Module ${n}: ${esc(m.title)}</strong><div class="mt">${pbar(modulePct(m))}</div><a class="small" href="#/module/${n}">Open module →</a></div>`}).join("")}</div></div>`).join("")}
 <div class="glass"><h3>Not sure where you fit?</h3><p class="muted">Start at Module 1 — it assumes nothing. Your level is diagnosed naturally: when lessons feel easy, answer the mastery challenges and move faster.</p><a class="btn btn-primary" href="#/curriculum">Browse the curriculum →</a></div>
 </div>`;
}

function Curriculum(params){
 const level=params.get("level")||"";
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › Curriculum</div>
 <h1 style="font-size:2.2rem">The Complete Curriculum</h1>
 <p class="sec-sub">39 modules · 13 parts · ${M.reduce((a,m)=>a+m.lessons.length,0)} lessons. Every module: objectives, lessons, practical labs, assessments and a mastery checkpoint.</p>
 <div class="searchbar mb"><div style="flex:3;min-width:220px"><label>Search modules &amp; topics</label><input id="cq" placeholder="e.g. TLS, subnetting, Kerberos, ransomware…" value="${esc(level?"":"")}"></div>
 <div style="flex:1;min-width:160px"><label>Level</label><select id="clvl"><option value="">All levels</option>${D.meta.levels.map(l=>`<option ${l.name===level?"selected":""}>${l.name}</option>`).join("")}</select></div></div>
 <div id="cResults"></div></div>`;
}
function renderCurriculum(){
 const q=($("#cq")?.value||"").toLowerCase(), lvl=$("#clvl")?.value||"";
 const box=$("#cResults"); if(!box)return;
 const match=m=> (!lvl||m.level===lvl) && (!q||m.title.toLowerCase().includes(q)||m.topics.some(t=>t.toLowerCase().includes(q)));
 const list=M.filter(match);
 box.innerHTML= q||lvl ? `<p class="muted">${list.length} module(s) match. ${list.map(m=>`<a href="#/module/${m.num}">Module ${m.num}: ${esc(m.title)}</a>`).join(" · ")||"None — try another term."}</p><div class="grid g3">${list.map(modCard).join("")}</div>`
 : D.parts.map(p=>`<details open><summary>Part ${p.roman} — ${esc(p.title)}</summary><div class="grid g3 mt">${p.modules.map(n=>modCard(byNum(n))).join("")}</div></details>`).join("");
}

function ModulePage(n){
 const m=byNum(n); if(!m)return `<div class="wrap pagehead"><h1>Module not found</h1></div>`;
 const p=modulePct(m), q=S.quiz[m.num];
 return `<div class="wrap pagehead">
 <div class="breadcrumb"><a href="#/">Home</a> › <a href="#/curriculum">Curriculum</a> › Module ${m.num}</div>
 <span class="tag">Part: ${esc(m.part)}</span><h1 style="font-size:2.2rem;margin:10px 0 4px">Module ${m.num}: ${esc(m.title)}</h1>
 ${tags(m)}<p class="sec-sub" style="margin-top:10px">${esc(m.overview)}</p>
 <div class="grid g4 mb">
   <div class="card"><span class="tag">Prerequisite</span><p class="mt">${esc(m.prereq)}</p></div>
   <div class="card"><span class="tag">Your mastery</span><p class="mt"><strong>${masteryFor(m)}</strong>${q?` · last quiz ${q.pct}%`:""}</p></div>
   <div class="card"><span class="tag">Progress</span><div class="mt">${pbar(p)}<p class="small muted mt">${p}% · ${m.lessons.filter(l=>S.done[l.id]).length}/${m.lessons.length} lessons</p></div></div>
   <div class="card"><span class="tag em">Checkpoint</span><p class="mt"><a href="#/quiz/${m.num}">Mastery quiz (≥80%) →</a></p></div>
 </div>
 <div class="grid g2">
  <div class="card"><h3>Learning objectives</h3><ul>${m.objectives.map(o=>`<li>${esc(o)}</li>`).join("")}</ul>
   <h3 style="margin-top:18px">Practical laboratory</h3><p>${esc(m.lab)}</p>
   <p class="small muted">Safe-environment rule: own systems, lab VMs, or explicitly authorized targets only.</p></div>
  <div class="card"><h3>Continue learning</h3>
   <div class="flex mt"><a class="btn btn-primary" href="#/lesson/${m.lessons[0].id}">▶ ${p?"Resume":"Start"} here</a>
   <a class="btn" href="#/quiz/${m.num}">Take quiz</a>
   ${m.num>1?`<a class="btn btn-ghost" href="#/module/${m.num-1}">← Module ${m.num-1}</a>`:""}
   ${m.num<39?`<a class="btn btn-ghost" href="#/module/${m.num+1}">Module ${m.num+1} →</a>`:""}</div>
   <h3 style="margin-top:18px">Authoritative references</h3><p class="small">NIST (SP 800 series, CSF) · OWASP · MITRE ATT&CK · RFC Editor · official vendor docs for AWS/Azure/GCP/Linux. Full list in <span class="mono">content/</span> per module.</p></div>
 </div>
 <h2 style="margin-top:30px">Lessons</h2>
 <div class="grid g2">${m.lessons.map((l,i)=>`<div class="card" style="padding:18px"><div class="flex"><span class="tag ${S.done[l.id]?"em":""}">${S.done[l.id]?"✓ Done":"Lesson "+(i+1)}</span><span class="muted small right">~${l.minutes} min · ${esc(l.difficulty)}</span></div>
 <h3 style="margin:8px 0 4px"><a href="#/lesson/${l.id}" style="color:var(--txt);text-decoration:none">${esc(l.title)}</a></h3>
 <p class="small muted">${esc(l.objectives[0])}</p>
 <div class="flex mt"><a class="btn btn-sm" href="#/lesson/${l.id}">${S.done[l.id]?"Review":"Open lesson →"}</a>
 <button class="btn btn-sm btn-ghost" data-bm="${l.id}">${S.bm.includes(l.id)?"★ Bookmarked":"☆ Bookmark"}</button></div></div>`).join("")}</div>
 </div>`;
}

function sec(n,title,body){return `<section class="lesson-sec" id="sec${n}"><h2><span class="num">${n}</span>${esc(title)}</h2>${body}</section>`}
function LessonPage(id){
 const f=findLesson(id); if(!f)return `<div class="wrap pagehead"><h1>Lesson not found</h1><a href="#/curriculum">← Curriculum</a></div>`;
 const {lesson:l,module:m}=f; const idx=m.lessons.indexOf(l);
 const done=!!S.done[l.id], bm=S.bm.includes(l.id);
 const q=(D.quiz[m.num]||[])[idx%(D.quiz[m.num]?.length||1)];
 return `<div class="wrap">
 <div class="lesson-layout">
  <aside class="lesson-nav" aria-label="Module lessons">
   <strong class="small" style="color:var(--cy)">MODULE ${m.num}</strong><p class="small muted">${esc(m.title)}</p>
   ${m.lessons.map((x,i)=>`<a href="#/lesson/${x.id}" class="${x.id===l.id?"cur":""} ${S.done[x.id]?"done":""}">${S.done[x.id]?"✓ ":""}${i+1}. ${esc(x.title)}</a>`).join("")}
   <hr style="border-color:var(--line2)"><a href="#/module/${m.num}">Module overview →</a><a href="#/quiz/${m.num}">Quiz this module →</a>
  </aside>
  <article class="lesson-body">
   <div class="breadcrumb mt"><a href="#/">Home</a> › <a href="#/curriculum">Curriculum</a> › <a href="#/module/${m.num}">Module ${m.num}</a> › ${esc(l.title)}</div>
   <h1 style="font-size:1.9rem;margin:4px 0">${esc(l.title)}</h1>
   <div class="meta-row"><span class="tag">${esc(m.part)}</span><span class="tag em">~${l.minutes} min</span><span class="tag">${esc(l.difficulty)}</span><span class="tag vi">${esc(m.level)}</span></div>
   <div class="card mb"><strong>Learning objectives</strong><ul style="margin:8px 0 0">${l.objectives.map(o=>`<li>${esc(o)}</li>`).join("")}</ul>
   <p class="small muted mt">Prerequisite: ${esc(m.prereq)} · Then: ${idx<m.lessons.length-1?esc(m.lessons[idx+1].title):"module mastery quiz"}</p></div>
   ${sec(1,"The Big Picture",`<p>${esc(l.bigPicture)}</p>`)}
   ${sec(2,"Intuitive Explanation",`<div class="callout">${esc(l.intuition)}</div>`)}
   ${sec(3,"Technical Deep Dive",`<p>${esc(l.deep)}</p>`)}
   ${sec(4,"Visual Understanding",`<p>${esc(l.visual)}</p><p class="flex mt"><a class="btn btn-sm" href="#/viz">Open Visualizations →</a><a class="btn btn-sm" href="#/labs">Open Labs →</a></p>`)}
   ${sec(5,"Real-World Applications",`<p>${esc(l.realWorld)}</p>`)}
   ${sec(6,"Practical Laboratory",`<p>${esc(l.lab)}</p><p class="small muted">Run everything on machines you own or are authorized to test — lab VMs and browser simulations first.</p>`)}
   ${sec(7,"Common Misconceptions",l.misconceptions.map(x=>`<div class="callout warn">${esc(x)}</div>`).join(""))}
   ${q?sec(8,"Knowledge Check",`<div class="quiz-q" data-kc><p><strong>${esc(q.q)}</strong></p>${q.options.map((o,i)=>`<button class="opt" data-i="${i}"><span>${"ABCD"[i]}.</span><span>${esc(o)}</span></button>`).join("")}<div class="kc-fb"></div></div>`):""}
   ${sec(9,"Mastery Challenge",`<p>${esc(l.challenge)}</p>`)}
   ${sec(10,"Further Exploration",`<ul>${l.further.map(x=>`<li>${esc(x)}</li>`).join("")}</ul><p class="small muted">Authoritative sources: NIST · OWASP · MITRE ATT&CK · RFCs · official documentation.</p>`)}
   <div class="lesson-sec">
     <h2 style="margin-top:0">Your notes <span class="muted small">(saved in this browser)</span></h2>
     <textarea id="noteBox" rows="3" placeholder="Write a one-sentence takeaway, a question, or a failure example…">${esc(S.notes[l.id]||"")}</textarea>
     <p class="flex mt"><button class="btn btn-sm" id="noteSave">Save note</button><span class="muted small" id="noteMsg"></span></p>
   </div>
   <div class="flex mb">
     <button class="btn ${done?"":"btn-primary"}" id="doneBtn">${done?"✓ Completed — click to undo":"Mark lesson complete (+10 XP)"}</button>
     <button class="btn" id="bmBtn">${bm?"★ Bookmarked":"☆ Bookmark"}</button>
     <span class="right flex">${idx>0?`<a class="btn" href="#/lesson/${m.lessons[idx-1].id}">← Prev</a>`:""}${idx<m.lessons.length-1?`<a class="btn btn-primary" href="#/lesson/${m.lessons[idx+1].id}">Next lesson →</a>`:`<a class="btn btn-primary" href="#/quiz/${m.num}">Take mastery quiz →</a>`}</span>
   </div>
  </article>
 </div></div>`;
}

function LabsPage(){
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › CyberNexus Lab</div>
 <h1 style="font-size:2.2rem">CyberNexus Lab</h1>
 <p class="sec-sub">Guided, browser-based simulations — packet transmission, DNS, TCP/TLS handshakes, subnetting, firewalls, hashing, ciphers, DH/RSA, injection prevention, SOC triage, integrity, threat modeling and incident response. Nothing leaves your browser; nothing touches real systems.</p>
 <div class="callout warn mb"><strong>Safety rule (SPEC §6):</strong> labs are defensive simulations. Never scan, attack or intercept third-party systems without explicit written authorization.</div>
 <div class="grid g3">${window.CX_LABS.map(l=>labCard(l)).join("")}</div></div>`;
}
function LabPage(id){
 const l=window.CX_LABS.find(x=>x.id===id); if(!l)return `<div class="wrap pagehead"><h1>Lab not found</h1></div>`;
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › <a href="#/labs">CyberNexus Lab</a> › ${esc(l.title)}</div>
 <div id="labHost" class="mt"></div>
 <div class="flex mt"><a class="btn" href="#/labs">← All labs</a><a class="btn btn-ghost" href="#/module/${l.mod}">Related: Module ${l.mod} — ${esc(byNum(l.mod).title)}</a>
 <button class="btn right" id="labDoneBtn">${S.labDone[l.id]?"✓ Lab visited":"Mark lab visited"}</button></div></div>`;
}

function CasesPage(){
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › Case Studies</div>
 <h1 style="font-size:2.2rem">Real-World Case Studies</h1>
 <p class="sec-sub">Publicly documented incidents studied defensively: root causes, detection opportunities and engineering lessons — not attack recipes.</p>
 <div class="grid g2">${D.cases.map(c=>caseCard(c)).join("")}</div></div>`;
}
function CasePage(id){
 const c=D.cases.find(x=>x.id===id); if(!c)return `<div class="wrap pagehead"><h1>Case not found</h1></div>`;
 const sec2=(t,b)=>`<div class="lesson-sec"><h2 style="margin-top:0">${t}</h2><p>${esc(b)}</p></div>`;
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › <a href="#/cases">Case Studies</a> › ${esc(c.title)}</div>
 <span class="tag rd">Defensive case study</span><h1 style="font-size:2rem;margin:10px 0">${esc(c.title)}</h1>
 ${sec2("Background",c.background)}
 ${sec2("Root causes & security failures",c.rootCause)}
 ${sec2("Attack progression (educational summary)",c.progression)}
 ${sec2("Organizational consequences",c.consequences)}
 ${sec2("Detection opportunities missed",c.detection)}
 ${sec2("Mitigation & lessons for engineers",c.lessons)}
 <div class="flex mb"><a class="btn" href="#/cases">← All cases</a><a class="btn btn-primary" href="#/viz">Map it on the attack surface →</a></div></div>`;
}

function AssessmentsPage(){
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › Assessments</div>
 <h1 style="font-size:2.2rem">Assessments &amp; Mastery</h1>
 <p class="sec-sub">Reading ≠ mastery. Each module ends with a checkpoint quiz (≥80% to advance your mastery level). Mixed exams sample the whole bank. Scores persist in your browser.</p>
 <div class="glass mb flex"><div><h3 style="margin:0 0 4px">Mixed Mastery Exam</h3><p class="muted" style="margin:0">20 questions drawn across all 39 modules — scenarios included.</p></div><a class="btn btn-primary right" href="#/exam">Start exam →</a></div>
 <div class="grid g3">${M.map(m=>{const q=S.quiz[m.num];return `<div class="card"><span class="tag">Module ${m.num}</span><h3>${esc(m.title)}</h3><p class="small">${q?`Best: <strong style="color:${q.pct>=80?"var(--em)":"var(--am)"}">${q.pct}%</strong> (${q.score}/${q.total})`:"Not attempted yet"} · Mastery: ${masteryFor(m)}</p>${pbar(modulePct(m))}<div class="flex mt"><a class="btn btn-sm ${q?"":"btn-primary"}" href="#/quiz/${m.num}">${q?"Retake":"Take quiz →"}</a><a class="small" href="#/module/${m.num}">Review module</a></div></div>`}).join("")}</div></div>`;
}
function QuizEngine(questions,onDone,title){
 let answers={},submitted=false;
 return {render(host){
   host.innerHTML=`<h1 style="font-size:2rem">${esc(title)}</h1><p class="muted">${questions.length} questions · instant feedback after each answer · explanation always shown.</p>
   ${questions.map((q,qi)=>`<div class="quiz-q"><p><strong>Q${qi+1}.</strong> ${esc(q.q)}</p>${q.options.map((o,i)=>`<button class="opt" data-q="${qi}" data-i="${i}"><span>${"ABCD"[i]}.</span><span>${esc(o)}</span></button>`).join("")}<div class="fb" id="fb${qi}"></div></div>`).join("")}
   <button class="btn btn-primary" id="qSubmit">Submit &amp; grade</button> <span id="qResult" class="muted"></span>`;
   $$(".opt",host).forEach(b=>b.addEventListener("click",()=>{if(submitted)return;const qi=+b.dataset.q;answers[qi]=+b.dataset.i;
     $$(`.opt[data-q="${qi}"]`,host).forEach(x=>x.classList.toggle("sel",x===b));}));
   $("#qSubmit",host).addEventListener("click",()=>{if(submitted)return;submitted=true;let score=0;
     questions.forEach((q,qi)=>{const ok=answers[qi]===q.answer;if(ok)score++;
       $$(`.opt[data-q="${qi}"]`,host).forEach(x=>{x.classList.add(+x.dataset.i===q.answer?"correct":+x.dataset.i===answers[qi]&&!ok?"wrong":"")});
       const f=$(`#fb${qi}`,host);f.innerHTML=`<div class="feedback ${ok?"ok":"no"}">${ok?"✓ Correct. ":"✗ Correct answer: "+esc(q.options[q.answer])+". "}${esc(q.why)}</div>`;});
     const pct=Math.round(score/questions.length*100);
     $("#qResult",host).innerHTML=`<strong style="color:${pct>=80?"var(--em)":"var(--am)"}">${score}/${questions.length} · ${pct}%</strong> ${pct>=80?"— mastery threshold reached 🎉":"— review the explanations, revise, retake."} <a href="#/assessments">All assessments →</a>`;
     onDone&&onDone(score,questions.length,pct); save(); window.scrollTo({top:host.offsetTop,behavior:"smooth"});});
 }};
}
function QuizPage(n){
 const m=byNum(n); const qs=D.quiz[n]||[];
 const e=QuizEngine(qs,(s,t,p)=>{const prev=S.quiz[n];if(!prev||p>prev.pct)S.quiz[n]={score:s,total:t,pct};if(p>=80)window.__cxToast(`🎉 Module ${n} mastery checkpoint passed (${p}%)`);save()},"Module "+n+" — "+m.title);
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › <a href="#/assessments">Assessments</a> › Module ${n}</div><div id="quizHost"></div>
 <p class="mt"><a href="#/module/${n}">← Back to module</a> · <a href="#/lesson/${m.lessons[0].id}">Re-study lessons</a></p></div>`;
}
function ExamPage(){
 const pool=[];for(const k in D.quiz)D.quiz[k].forEach(q=>pool.push({...q,mod:k}));
 const qs=pool.sort(()=>Math.random()-0.5).slice(0,20);
 const e=QuizEngine(qs,(s,t,p)=>{S.quiz.exam={score:s,total:t,pct:p};save()},"Mixed Mastery Exam");
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › <a href="#/assessments">Assessments</a> › Mixed Exam</div><div id="quizHost"></div></div>`;
}
function LibraryPage(){
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › Knowledge Library</div>
 <h1 style="font-size:2.2rem">Knowledge Library</h1>
 <p class="sec-sub">Plain-English glossary of the ideas that recur everywhere — search before any lesson confuses you.</p>
 <div class="searchbar mb"><div style="flex:1"><label>Search terms</label><input id="glossQ" placeholder="e.g. least privilege, PKI, SIEM…"></div></div>
 <div id="glossOut"></div></div>`;
}
function ProgressPage(){
 const total=M.reduce((a,m)=>a+m.lessons.length,0), doneN=Object.keys(S.done).length;
 const pct=Math.round(doneN/total*100);
 const next=M.find(m=>modulePct(m)<100);
 const earned=BADGES.filter(b=>b[3]()).length;
 const mastery=m=>masteryFor(m);
 return `<div class="wrap pagehead"><div class="breadcrumb"><a href="#/">Home</a> › My Progress</div>
 <h1 style="font-size:2.2rem">My Progress</h1>
 <p class="sec-sub">Stored privately in this browser (localStorage) — no account, no tracking. Mastery requires passing quizzes, not just reading.</p>
 <div class="kpi mb">
  <div class="stat"><b>${xp()}</b><span>XP earned</span></div>
  <div class="stat"><b>${doneN}/${total}</b><span>Lessons (${pct}%)</span></div>
  <div class="stat"><b>${M.filter(m=>modulePct(m)===100).length}/39</b><span>Modules complete</span></div>
  <div class="stat"><b>${Object.keys(S.quiz).filter(k=>S.quiz[k].pct>=80).length}</b><span>Quizzes ≥80%</span></div>
  <div class="stat"><b>${S.seen.length}</b><span>Active days</span></div>
  <div class="stat"><b>${earned}/10</b><span>Badges</span></div>
 </div>
 <div class="card mb"><h3>Overall journey</h3>${pbar(pct)}<p class="small muted mt">${pct}% of the universe explored. ${next?`Next up: <a href="#/module/${next.num}">Module ${next.num} — ${esc(next.title)}</a>`:"🎉 Entire curriculum complete!"}</p></div>
 <div class="grid g2">
  <div class="card"><h3>Mastery by level</h3>${D.meta.levels.map(l=>{const ms=M.filter(m=>m.level===l.name);const avg=Math.round(ms.reduce((a,m)=>a+modulePct(m),0)/ms.length);return `<p class="flex"><strong>${l.name}</strong><span class="right small muted">${avg}%</span></p>${pbar(avg)}`}).join("")}</div>
  <div class="card"><h3>Module mastery</h3><div style="max-height:300px;overflow:auto">${M.map(m=>`<p class="flex small" style="margin:6px 0"><span>Module ${m.num} · ${esc(m.title)}</span><span class="right" style="color:var(--cy)">${mastery(m)}</span></p>`).join("")}</div></div>
 </div>
 <section><h2>Achievement badges</h2><div class="grid g4 mt">${BADGES.map(b=>`<div class="badge ${b[3]()?"":"locked"}"><span class="ic">${b[0]}</span><strong>${b[1]}</strong><small>${b[2]}</small><span class="tag ${b[3]()?"em":""}">${b[3]()?"Earned":"Locked"}</span></div>`).join("")}</div></section>
 <div class="grid g2 mt">
  <div class="card"><h3>Bookmarks (${S.bm.length})</h3>${S.bm.length?S.bm.map(id=>{const f=findLesson(id);return f?`<p><a href="#/lesson/${id}">★ ${esc(f.lesson.title)}</a> <span class="muted small">· Module ${f.module.num}</span></p>`:""}).join(""):'<p class="muted">Bookmark lessons with ☆ on any lesson page.</p>'}</div>
  <div class="card"><h3>Your notes (${Object.keys(S.notes).length})</h3>${Object.keys(S.notes).length?Object.entries(S.notes).map(([id,txt])=>{const f=findLesson(id);return f?`<p><a href="#/lesson/${id}">${esc(f.lesson.title)}</a><br><span class="muted small">${esc(txt.slice(0,140))}${txt.length>140?"…":""}</span></p>`:""}).join(""):'<p class="muted">Notes you save on lesson pages appear here for revision.</p>'}</div>
 </div>
 <div class="glass mt"><h3>Recommended next</h3>${next?`<p class="muted">Continue ${esc(next.title)} — you are at ${modulePct(next)}%. ${S.quiz[next.num]&&S.quiz[next.num].pct<80?`Your last quiz scored ${S.quiz[next.num].pct}% — a retake after revision is the fastest mastery win.`:""}</p><a class="btn btn-primary" href="#/lesson/${next.lessons.find(l=>!S.done[l.id])?.id||next.lessons[0].id}">Continue →</a>`:"<p>Curriculum complete — revisit case studies and tracks.</p>"}
 <button class="btn btn-ghost right" id="resetBtn">Reset all progress</button></div>
 </div>`;
}

/* ---------- hero canvas ---------- */
let animId=null;
function heroAnim(){
 const c=$("#netCanvas"); if(!c)return; const ctx=c.getContext("2d");
 function size(){c.width=c.offsetWidth;c.height=c.offsetHeight} size();
 const N=46,P=Array.from({length:N},()=>({x:Math.random()*c.width,y:Math.random()*c.height,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}));
 let run=true;
 function frame(){if(!run)return;ctx.clearRect(0,0,c.width,c.height);
  for(const p of P){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>c.width)p.vx*=-1;if(p.y<0||p.y>c.height)p.vy*=-1}
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=P[i],b=P[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<150){ctx.strokeStyle=`rgba(0,229,255,${(1-d/150)*.25})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
  for(const p of P){ctx.fillStyle="rgba(0,229,255,.7)";ctx.beginPath();ctx.arc(p.x,p.y,1.6,0,7);ctx.fill()}
  animId=requestAnimationFrame(frame)}
 frame(); return ()=>{run=false;cancelAnimationFrame(animId)};
}

/* ---------- router ---------- */
let cleanup=null;
function route(){
 if(cleanup){cleanup();cleanup=null}
 const hash=location.hash||"#/", [path]=hash.slice(1).split("?"), seg=path.split("/").filter(Boolean);
 const params=new URLSearchParams((hash.split("?")[1]||""));
 const main=$("#main"); window.scrollTo(0,0); $("#mainNav").classList.remove("open");
 let navKey="#/";
 const go=(html,key)=>{main.innerHTML=html;navKey=key||navKey};
 if(seg.length===0){go(Home());cleanup=heroAnim()}
 else if(seg[0]==="paths"){go(Paths(),"#/paths")}
 else if(seg[0]==="curriculum"){go(Curriculum(params),"#/curriculum");renderCurriculum();
   $("#cq").addEventListener("input",renderCurriculum);$("#clvl").addEventListener("change",renderCurriculum)}
 else if(seg[0]==="module"){go(ModulePage(seg[1]),"#/curriculum")}
 else if(seg[0]==="lesson"){go(LessonPage(seg[1]),"#/curriculum");bindLesson(seg[1])}
 else if(seg[0]==="labs"){go(LabsPage(),"#/labs")}
 else if(seg[0]==="lab"){go(LabPage(seg[1]),"#/labs");
   const host=$("#labHost"); window.CX_RENDER_LAB(seg[1],host);
   S.labDone[seg[1]]=true; save();
   $("#labDoneBtn").addEventListener("click",()=>{window.__cxToast("🧪 Lab recorded in your progress");$("#labDoneBtn").textContent="✓ Lab visited"})}
 else if(seg[0]==="viz"){go(`<div id="vizHost"></div>`,"#/viz");window.CX_VIZ()}
 else if(seg[0]==="cases"){go(CasesPage(),"#/cases")}
 else if(seg[0]==="case"){go(CasePage(seg[1]),"#/cases")}
 else if(seg[0]==="assessments"){go(AssessmentsPage(),"#/assessments")}
 else if(seg[0]==="quiz"){go(QuizPage(seg[1]),"#/assessments");
   const qs=D.quiz[seg[1]]||[]; QuizEngine(qs,(s,t,p)=>{if(!S.quiz[seg[1]]||p>S.quiz[seg[1]].pct)S.quiz[seg[1]]={score:s,total:t,pct};save()},"Module "+seg[1]).render($("#quizHost"))}
 else if(seg[0]==="exam"){go(ExamPage(),"#/assessments");
   const pool=[];for(const k in D.quiz)D.quiz[k].forEach(q=>pool.push(q));
   QuizEngine(pool.sort(()=>Math.random()-.5).slice(0,20),(s,t,p)=>{S.quiz.exam={score:s,total:t,pct:p};save()},"Mixed Mastery Exam").render($("#quizHost"))}
 else if(seg[0]==="library"){go(LibraryPage(),"#/library");
   const draw=()=>{const q=($("#glossQ").value||"").toLowerCase();const list=D.glossary.filter(g=>!q||g.term.toLowerCase().includes(q)||g.def.toLowerCase().includes(q));
     $("#glossOut").innerHTML=`<p class="muted">${list.length} terms</p><div class="grid g3">${list.map(g=>`<div class="card"><h3>${esc(g.term)}</h3><p>${esc(g.def)}</p></div>`).join("")}</div>`};
   $("#glossQ").addEventListener("input",draw);draw()}
 else if(seg[0]==="progress"){go(ProgressPage(),"#/progress");
   $("#resetBtn").addEventListener("click",()=>{if(confirm("Reset ALL CyberNexus progress in this browser?")){localStorage.removeItem(KEY);location.reload()}})}
 else go(Home());
 $$("#mainNav a").forEach(a=>a.classList.toggle("active",a.dataset.nav===navKey));
 // bookmarks on module cards (event delegation)
 $$("[data-bm]").forEach(b=>b.addEventListener("click",()=>toggleBm(b.dataset.bm)));
 renderXP();
}
function toggleBm(id){const i=S.bm.indexOf(id);if(i>=0)S.bm.splice(i,1);else{S.bm.push(id);window.__cxToast("★ Bookmarked")}save();route()}
function bindLesson(id){
 const f=findLesson(id); if(!f)return;
 $("#doneBtn")?.addEventListener("click",()=>{if(S.done[id]){delete S.done[id]}else{S.done[id]=1;window.__cxToast("✓ Lesson complete +10 XP")}save();route()});
 $("#bmBtn")?.addEventListener("click",()=>toggleBm(id));
 $("#noteSave")?.addEventListener("click",()=>{S.notes[id]=$("#noteBox").value.trim();if(!S.notes[id])delete S.notes[id];save();$("#noteMsg").textContent="Saved ✓";window.__cxToast("📝 Note saved")});
 // knowledge check
 const kc=$("[data-kc]"); if(kc){const m=f.module;const q=(D.quiz[m.num]||[])[m.lessons.indexOf(f.lesson)%((D.quiz[m.num]||[]).length||1)];
  if(q)$$(".opt",kc).forEach(b=>b.addEventListener("click",()=>{const i=+b.dataset.i,ok=i===q.answer;
    $$(".opt",kc).forEach(x=>x.classList.add(+x.dataset.i===q.answer?"correct":+x.dataset.i===i&&!ok?"wrong":""));
    $(".kc-fb",kc).innerHTML=`<div class="feedback ${ok?"ok":"no"}">${ok?"✓ Correct — this counts toward module mastery. ":"✗ Not quite. "}${esc(q.why)} <a href="#/quiz/${m.num}">Full module quiz →</a></div>`;}));}
}
window.addEventListener("hashchange",route);
renderXP(); route();
})();
