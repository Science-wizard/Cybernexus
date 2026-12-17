#!/usr/bin/env python3
"""Generate CyberNexus data + content/ tree from SPEC.md (the original README spec).
Run: python3 build.py   ->  docs/assets/js/data.js  +  content/
Re-run whenever SPEC.md changes. Hand-authored teaching content lives here.
"""
import json, re, os, html

SPEC = open("SPEC.md").read().splitlines()

def slug(s):
    s = re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    return s[:60] or "topic"

# ---------- Parse curriculum from SPEC ----------
parts, modules, track_raw = [], [], {}
cur_part = cur_mod = None
in_tracks = False
for line in SPEC:
    m = re.match(r"# PART ([IVX]+) — (.+)", line)
    if m:
        cur_part = {"roman": m.group(1), "title": m.group(2).strip(), "modules": []}
        parts.append(cur_part); cur_mod = None; continue
    m = re.match(r"## Module (\d+): (.+)", line)
    if m:
        cur_mod = {"num": int(m.group(1)), "title": m.group(2).strip(),
                   "part": cur_part["title"] if cur_part else "", "topics": []}
        modules.append(cur_mod)
        if cur_part: cur_part["modules"].append(int(m.group(1)))
        continue
    if line.startswith("# 4. Professional Specialization"):
        in_tracks = True; continue
    if in_tracks:
        m = re.match(r"### Track ([A-G]): (.+)", line)
        if m:
            cur_track = m.group(1); track_raw[cur_track] = {"id": cur_track, "title": m.group(2).strip(), "focus": []}; continue
        m = re.match(r"- (.+)", line)
        if m and 'cur_track' in dir(): track_raw[cur_track]["focus"].append(m.group(1).rstrip("."))
        if line.startswith("# 5."): in_tracks = False
        continue
    if cur_mod and re.match(r"- ", line):
        t = line[2:].strip().rstrip(".")
        if t and not t.lower().startswith(("study:", "explain", "distributions to", "practical", "tools and")):
            if t not in cur_mod["topics"]: cur_mod["topics"].append(t)

# ---------- Hand-authored module metadata ----------
META = {
1:("Explorer","Beginner","What a computer physically is: bits, bytes, CPU, memory, and how an instruction travels from storage to execution. You cannot secure a system you cannot picture.","Think of a computer as a very fast clerk who only understands two symbols — on/off — and follows recipe cards (programs) one step at a time: fetch the next step, decode what it means, execute it.","Convert decimal↔binary↔hex by hand; trace a fetch–decode–execute loop for ADD 7+5."),
2:("Explorer","Beginner","The operating system is the manager between your programs and the hardware: processes, memory, files, permissions and the kernel boundary that security depends on.","Like an airport air-traffic controller: programs (planes) never touch the runway (hardware) directly — the OS schedules, separates and mediates everything.","Inspect processes; change file permissions; read a system log."),
3:("Practitioner","Beginner","Linux is the native language of servers, cloud and security tooling. Filesystem, shells, users, permissions, services and hardening.","The filesystem is one tree rooted at / ; the shell is a conversation with the kernel; permissions are the locks on every door.","Create users/groups; set permissions; write a Bash log-scan script; harden SSH."),
4:("Practitioner","Intermediate","Code is where vulnerabilities are born and where defenses are built. Python for automation, C for memory truth, and the wider language landscape.","Every bug class — overflow, injection, race — is a sentence a program misunderstood. Reading code is reading intent.","Build a log analyzer, a file-integrity checker and a password-strength estimator."),
5:("Explorer","Beginner","Networking from zero: addresses, subnets, ports, and how packets find their way across LANs and WANs. Exceptionally detailed by design.","Sending a packet is like mailing a letter: IP address = destination address, port = apartment number, router = postal sorting office.","Subnet 192.168.1.0/24 into /26s; trace ARP → switch → router → server."),
6:("Practitioner","Intermediate","Twenty-two protocols, each asked the same seven questions: what problem, why, how it works, security, weaknesses, securing.","A protocol is a shared language with rules. Most breaches exploit a protocol used exactly as designed — but without its security layer.","Capture DNS/HTTP/TLS in Wireshark on your own lab VM; compare Telnet vs SSH."),
7:("Practitioner","Intermediate","OSI/TCP-IP models, encapsulation, VLANs, VPNs, proxies and Zero Trust — the architecture packets travel through.","Each layer wraps the previous like nested envelopes: data → segment → packet → frame → bits on the wire.","Step a packet through every layer in the Network Simulator; inspect each header."),
8:("Explorer","Beginner","What cybersecurity actually protects — the CIA triad and the principles (least privilege, defense in depth, Zero Trust) behind every control.","A castle protects three things: who gets in (confidentiality), that nothing is swapped (integrity), and that the gates open when needed (availability).","Classify real controls against CIA + AAA; map an attack surface."),
9:("Practitioner","Intermediate","Threat modeling turns 'we should be secure' into assets, trust boundaries, STRIDE threats and mitigations — before code exists.","Draw the system, mark where trust changes, then ask how each flow could be spoofed, tampered, repudiated, disclosed, denied or elevated.","Threat-model an online bank with STRIDE in the Lab."),
10:("Practitioner","Intermediate","The mathematics under modern crypto: primes, modular arithmetic, inverses, entropy, randomness and complexity — from first principles.","Encryption is arithmetic with secrets. Modular arithmetic is clock arithmetic: 11pm + 3h = 2am, and that wraparound is the whole trick.","Compute modular inverses; explain why factoring/ discrete-log are hard."),
11:("Explorer","Beginner","Caesar, Vigenère, substitution and transposition — and why frequency analysis destroys them. History that explains modern design.","A Caesar cipher shifts letters; a language's fingerprint (common letters like E) survives the shift and betrays the key.","Break a Caesar and a substitution cipher with frequency analysis."),
12:("Specialist","Advanced","Symmetric/asymmetric encryption, hashing, signatures, PKI and TLS — the cryptography that protects data in transit and at rest.","A padlock anyone can snap shut but only you can open (public key) + a fingerprint nobody can fake (hash) = the internet's trust machinery.","Run the RSA, Diffie–Hellman, AES-mode and hash-avalanche labs."),
13:("Practitioner","Intermediate","How the web really works: browsers, DNS, HTTP, cookies, sessions, CORS, WebSockets and CDNs.","Typing a URL is a relay race: DNS finds the address, TCP/TLS opens a secure channel, HTTP asks, the server answers, the browser paints.","Follow one request end-to-end in DevTools; set/read cookies and sessions."),
14:("Specialist","Advanced","The OWASP Top 10 and 25 real vulnerability classes — root cause, mechanism, safe local demo, detection and the secure pattern that prevents each.","Vulnerabilities are usually correct code doing the wrong trust decision: user input trusted as SQL, HTML, a path, or a permission.","In the Lab: contrast vulnerable vs parameterized query; escaped vs raw HTML output."),
15:("Practitioner","Intermediate","Secure SDLC: requirements, validation, encoding, parameterized queries, secrets, SAST/DAST/SCA and supply-chain security.","Security is cheapest at design and most expensive after breach — shift left at every phase of the lifecycle.","Review a snippet; find the flaw; rewrite it securely; add a test."),
16:("Practitioner","Intermediate","Ethical hacking vs penetration testing vs vulnerability assessment; red/blue teams; authorization, scope and responsible disclosure.","A pentester is a hired burglar with a signed contract: scope, rules of engagement and a report — never a crime.","Draft rules of engagement for a fictional authorized test."),
17:("Specialist","Advanced","The 10-phase professional assessment lifecycle and the 15 core tools — what each does, when to use it, and how to read output.","Recon → discover → enumerate → validate → impact → report → fix → retest. Professionals differ from script-runners in authorization and evidence.","Read sample Nmap/Wireshark output; write a one-page finding."),
18:("Practitioner","Intermediate","Network defense: firewalls (stateful/NGFW), IDS/IPS, segmentation, VLAN/VPN security, secure DNS, WPA2/WPA3 and DDoS defense.","A firewall is a checkpoint that remembers conversations; segmentation builds walls inside the building so one room's fire can't take the whole floor.","Evaluate packets against firewall rules in the Lab."),
19:("Specialist","Advanced","How sniffing, spoofing, hijacking, MITM, replay and DoS emerge from protocol trust — and how defenders detect and stop each.","Most LAN protocols trust whoever speaks confidently (ARP, DNS). Defenders win by authenticating speakers and watching for lies.","Spot ARP/DNS anomalies in sample traffic; map mitigations."),
20:("Practitioner","Intermediate","Windows security: kernel, Active Directory, Kerberos/NTLM, NTFS, Defender, Sysmon, BitLocker and hardening.","Windows security is identity security: prove who you are (Kerberos ticket), then NTFS + policy decide what you may touch.","Read Event Viewer + Sysmon logs; audit NTFS ACLs."),
21:("Specialist","Advanced","Linux security engineering: isolation, capabilities, SELinux/AppArmor, firewall, SSH hardening, auditd and containers.","Least privilege in Linux is granular: a process should hold only the capabilities its job needs — no more.","Harden SSH on a lab VM; write an auditd rule; set a capability."),
22:("Practitioner","Intermediate","Identity is the new perimeter: authentication, MFA, OAuth2/OIDC, SAML, Kerberos, RBAC/ABAC, PAM and federation.","Authentication asks who; authorization asks what; accountability remembers. MFA adds a second kind of proof so one stolen secret isn't enough.","Walk an OAuth2 authorization-code flow; design RBAC for a hospital."),
23:("Explorer","Beginner","Malware taxonomy — viruses, worms, ransomware, rootkits, fileless/LOTL — how it arrives, hides and persists (concepts only, defense-first).","Malware is defined by behavior, not file type: self-copying (worm), hiding (rootkit), holding data hostage (ransomware), living in memory (fileless).","Classify samples by behavior using the MITRE-aligned table in the lesson."),
24:("Specialist","Advanced","Malware analysis: static/dynamic/behavioral, PE/ELF structure, strings, imports, hashing, sandboxes and IOCs — in isolated labs with harmless samples.","Static = read the recipe without cooking. Dynamic = watch it cook in a sealed kitchen. IOCs are the leftovers investigators hunt across the fleet.","Hash a harmless sample; list strings/imports; write an IOC report."),
25:("Specialist","Advanced","Reverse engineering: assembly, registers, stack frames, calling conventions, disassembly/decompilation with Ghidra, debugging with GDB.","Compiled code is a recipe translated to machine steps; reversing reconstructs the recipe — why Spectre-style bugs hide at this level.","Read x86-64 disassembly of a harmless hello-world; trace a stack frame."),
26:("Specialist","Advanced","Digital forensics: evidence, chain of custody, imaging, disk/memory/network/browser/mobile analysis and timeline reconstruction.","Forensics is archaeology with hashes: preserve first, image second, analyze a copy — and prove nothing changed along the way.","Build a timeline from sample artifacts; document chain of custody."),
27:("Practitioner","Intermediate","Incident response lifecycle: prepare, identify, contain, eradicate, recover, lessons learned — practiced on fictionalized scenarios.","IR is medicine for systems: triage fast, stop the bleeding (contain), remove the cause, restore, then learn so it can't recur the same way.","Run the Lab's fictional ransomware timeline decision-by-decision."),
28:("Practitioner","Intermediate","The SOC: SIEM/SOAR/EDR/XDR, alert triage, log correlation, detection engineering and metrics — Splunk, Elastic, Wazuh, Sentinel, Security Onion.","A SOC is a hospital ER for alerts: monitors beep, analysts triage, detections are the clinical pathways codified as rules.","Triage 10 sample alerts; write your first detection rule."),
29:("Explorer","Beginner","Cloud fundamentals: IaaS/PaaS/SaaS, public/private/hybrid, virtualization, shared responsibility and cloud networking.","Renting computing instead of buying it moves some locks to the landlord — shared responsibility says exactly which ones stay yours.","Split 10 controls between provider and customer under shared responsibility."),
30:("Specialist","Advanced","Cloud security across AWS/Azure/GCP: IAM, network controls, encryption/KMS, logging, posture management, serverless and misconfiguration.","Most cloud breaches are unlocked doors (public storage, over-privileged IAM), not broken locks — configuration is the control plane.","Audit a fictional cloud config; fix 5 misconfigurations."),
31:("Specialist","Advanced","Containers & Kubernetes: images, registries, namespaces/cgroups, isolation, RBAC, network policies, scanning and runtime security.","A container shares the host kernel — isolation is policy + namespaces, not a separate machine. That trade-off is the whole security story.","Harden a Dockerfile; write a K8s NetworkPolicy; scan an image with Trivy."),
32:("Specialist","Advanced","Memory safety: stack/heap layout, overflows, use-after-free, ASLR/DEP/canaries/CFI and memory-safe languages.","C trusts the programmer with addresses; attackers abuse that trust. Modern mitigations randomize, canary and bounds-check the trust away.","Trace stack vs heap in a harmless C example; explain each mitigation."),
33:("Specialist","Advanced","Hardware security: TPM/secure boot, firmware, side channels and Spectre/Meltdown — when the chip itself leaks secrets.","Software trusts hardware to keep secrets; side channels show that timing and cache state can whisper them anyway.","Diagram a secure-boot chain of trust; explain a cache side channel."),
34:("Practitioner","Intermediate","IoT security: device identity, secure boot/updates, constrained crypto, fleet networking and industrial IoT.","A million tiny computers with default passwords are a botnet waiting for instructions — identity and signed updates are survival.","Threat-model a smart thermostat end-to-end."),
35:("Specialist","Advanced","AI/ML security: poisoning, adversarial examples, extraction/inversion, prompt injection, RAG/agent risks and the AI supply chain.","Models add a new attack surface: data, weights and prompts are all inputs an attacker can craft.","Classify 6 AI attacks; design defenses for an LLM feature."),
36:("Architect","Advanced","Post-quantum security: qubits, Shor/Grover, lattice & hash-based signatures, and cryptographic agility/migration planning.","Quantum computers don't break all crypto equally: Shor kills RSA/ECC key exchange; Grover merely halves symmetric strength.","Timeline a migration: inventory → prioritize → hybrid → PQC."),
37:("Architect","Advanced","Governance, risk & compliance: ISO 27001, NIST CSF/SP 800, CIS, SOC 2, GDPR, PCI DSS, MITRE ATT&CK — purpose, structure, use.","GRC turns security from heroics into a system: assess risk, pick controls, prove with evidence, improve — auditable by others.","Map one control set to NIST CSF functions; draft a risk register row."),
38:("Architect","Advanced","Security architecture: Zero Trust, defense in depth, identity-centric design, boundaries, control selection and resilience.","Architecture is decisions made before the incident: assume breach, verify explicitly, grant least privilege — everywhere, always.","Design a Zero Trust architecture for a fictional hospital network."),
39:("Architect","Advanced","Security research done right: methodology, CVE/CVSS/CWE, advisories, patch analysis, reproducible experiments and ethics.","Research converts curiosity into public knowledge responsibly: reproduce, verify impact, disclose, document — in that order.","Score a CVE with CVSS; draft a responsible-disclosure timeline."),
}
LEVELS = ["Explorer","Practitioner","Specialist","Engineer","Architect"]

# flagship topic depth: substring -> (intuition, deep, misconception, lab)
FLAG = {
"what is a network":("Two or more computers linked so they can share: cables or radio waves carrying packets, rules (protocols) for who speaks to whom, and addresses so each message finds its destination.","A network is hosts + links + addressing + protocols. Hosts (laptops, servers, phones) attach via interfaces (NICs) with MAC addresses; IP addresses give them logical identities across routed networks; switches/routers move packets; protocols (TCP/IP) guarantee ordered delivery. Every cybersecurity property — confidentiality, integrity, availability — is enforced or lost somewhere in this stack.","'A network is just the internet.' Reality: your home LAN, a factory floor and the global internet are the same ideas at different scales.","In the Packet Journey lab, send one packet laptop→server and name the address used at each hop."),
"what is a computer":("A machine that follows instructions encoded as numbers. Hardware is the physical body; software is the recipe cards it executes billions of times per second.","A computer = CPU (ALU + control unit + registers) + memory hierarchy (registers→cache→RAM→storage) + I/O, coordinated by programs. Data is binary patterns; instructions fetch–decode–execute. Understanding this stack is prerequisite #1 for every security layer above it.","'Computers think.' Reality: they transform patterns by fixed rules — which is exactly why software bugs are systematic and findable.","Drive the CPU Visualizer: trace registers through ADD 7+5."),
"what is an operating system":("The manager software between programs and hardware: it schedules work, isolates memory, owns files and grants access — the referee for everything.","The kernel (ring 0) controls hardware; user processes (ring 3) must request services via system calls. OS duties: process/thread scheduling, virtual memory, filesystems + permissions, drivers, boot, services/daemons. Its security architecture (isolation, privilege separation) is the foundation every application stands on.","'The OS is just apps and a desktop.' Reality: the kernel beneath them mediates every byte and byte-range — desktop is decoration.","List processes in Task Manager / `ps aux` and identify which user each runs as."),
"ip address":("A logical address for a network interface — like a postal address for a house on the internet's street grid.","IPv4: 32 bits written as four octets (192.168.1.10), with public vs private ranges and CIDR prefixes (/24 = 24 network bits). IPv6: 128 bits, effectively inexhaustible, no NAT needed. IP addresses route packets; they do NOT prove identity — spoofing is trivial where filters are absent.","'An IP address identifies a person.' Reality: shared NAT, VPNs, DHCP churn and spoofing make IPs weak identity — attribute cautiously.","Use the Subnet Calculator: find network/broadcast/hosts for 192.168.1.130/26."),
"subnetting":("Cutting one network into smaller routed neighborhoods, each with its own network address and broadcast address.","CIDR borrows host bits for subnet bits: /24 gives 256 addresses; /26 gives 64 (62 usable); /30 gives 2 usable (point-to-point links). Routers match longest prefix first. Segmentation value: smaller subnets = smaller blast radius and clearer policy boundaries.","'Subnetting is exam trivia.' Reality: every firewall rule, VLAN design and cloud VPC depends on it daily.","Split 192.168.1.0/24 into four /26s in the Subnet Calculator."),
"osi":("A seven-layer reference model for how data travels: Physical→Data Link→Network→Transport→Session→Presentation→Application. Troubleshooting gold: find the broken layer.","Each layer adds its header (encapsulation) and trusts the layer below. OSI is conceptual; TCP/IP's 4 layers (link, internet, transport, application) are what shipped. Layers map security controls: firewall (L3/L4), TLS (L4–L6 boundary), WAF (L7).","'OSI is outdated, ignore it.' Reality: vendors, tickets and packet captures still speak OSI — fluency is leverage.","Use the Packet Anatomy Inspector: click each layer and name its header."),
"what is cybersecurity":("Protecting systems, networks and data from theft, damage and disruption — by designing, operating and improving controls, not by installing one tool.","Cybersecurity spans information/computer/network/application/cloud/operational/physical security. Core properties: confidentiality, integrity, availability; core disciplines: identify assets, assess risk, apply controls, detect, respond, recover. Threats exploit vulnerabilities via attack vectors against attack surfaces — defenders layer controls (least privilege, defense in depth, Zero Trust).","'Cybersecurity = antivirus.' Reality: it's an engineering discipline across people, process and technology.","Classify 5 real controls against CIA in Module 8's lesson on principles."),
"what is malware":("Software written to harm, steal or disrupt without consent — defined by behavior (self-copying, hiding, extorting), not by file type.","Families: virus (needs host file), worm (self-propagates), trojan (disguised), ransomware (encrypts for extortion), spyware/keyloggers (steal), rootkits (hide), fileless/LOTL (abuse legitimate tools in memory). Delivery: phishing, exploits, supply chain, removable media. CyberNexus teaches recognition and defense only, in isolated labs.","'Malware is always a suspicious .exe.' Reality: macros, scripts, signed updaters and living-off-the-land binaries carry most modern intrusions.","Classify the Module 23 behaviors table from memory: which family, which evidence?"),
"confidentiality":("Keeping data readable only by those authorized — the 'locked filing cabinet' property.","Enforced by access control (who may read), encryption (AES/TLS at rest and in transit), classification and DLP. Failures: leaks, breaches, misdirected sharing. Confidentiality without integrity/availability is a vault nobody can open — triad trade-offs are real design work.","'Encryption alone gives confidentiality.' Reality: keys, endpoints, sharing links and permissions decide who can decrypt — encryption is necessary, not sufficient.","For a sample file, list who can read it today vs who should (least privilege)."),
"threat modeling":("Drawing a system, marking trust boundaries, then systematically asking how each flow could be attacked — before code exists.","Method (STRIDE per element): identify assets & flows (DFDs), trust boundaries, then Spoofing/Tampering/Repudiation/Disclosure/DoS/Elevation per component; score (DREAD/CVSS) and mitigate. Azure Threat Modeling, attack trees and data-flow diagrams formalize it. Cheapest security there is: bugs found on paper cost hours; in production, headlines.","'Threat modeling is a compliance checkbox.' Reality: done early, it chooses architecture (auth, segmentation, logging) that retrofitting can't cheaply add.","Run the STRIDE banking lab: pick the payments flow, list threats + mitigations."),
"fetch-decode-execute":("A recipe card (instruction) is fetched from the counter (memory), read by the cook (control unit), and cooked with the tools (ALU).","[STRING_PLACEHOLDER_1]","'The CPU runs the whole program at once.' Reality: one instruction at a time (per core); parallelism comes from many cores and pipelining, each still fetch–decode–execute.","Use the CPU Visualizer: step ADD through fetch/decode/execute and watch PC/registers change."),
"binary":("Two symbols, huge reach. A light switch is a bit; eight switches spell a byte; patterns of bytes become numbers, letters, images and instructions.","Base-2 positional notation: each position is a power of two. 1011₂ = 8+2+1 = 11₁₀. Hex groups 4 bits per digit, which is why memory dumps are written in hex.","'Binary is only for programmers.' Reality: every image pixel, keypress and packet header is binary underneath.","Convert 173 to binary/hex by hand, then verify in the Lab converter."),
"kernel":("The kernel is the one program allowed to touch hardware. Everything else must ask it nicely — that asking is a system call.","User space runs unprivileged; kernel space runs with full hardware access. System calls are the controlled border crossing (read/write/open/fork). Security bugs here are catastrophic because the referee can be bribed.","'As administrator/root, programs bypass the kernel.' Reality: even root's syscalls cross the same boundary; the kernel still enforces isolation between processes.","Run `strace ls` on Linux and watch border crossings in real time."),
"process":("A process is a program loaded into memory with its own address space, resources and identity — like a tenant with a locked apartment.","Scheduling is time-sharing by the kernel: context switches save/restore registers and switch address spaces. Threads share memory but have separate stacks. PID, PPID, UID and cgroups define accountability.","'A sleeping process uses no resources and can't be attacked.' Reality: it still holds memory, file handles and credentials — dormant ≠ safe.","List processes (`ps aux`, Task Manager) and trace a parent→child tree."),
"virtual memory":("Each process gets a private virtual address space — apartment numbers that the kernel translates to real buildings (RAM frames).","Paging maps fixed-size virtual pages to physical frames via page tables (TLB-cached). Demand paging loads pages on fault; the working set determines thrashing. This isolation is a core security boundary.","'Virtual memory is just extra RAM on disk.' Reality: most pages never touch disk; it's an isolation + translation mechanism first.","Watch page faults/swap in `vmstat` while opening a large file in a lab VM."),
"permissions":("Permissions are the locks on files: who may read, write or execute — owner, group, others.","Unix mode bits (rwxrwxrwx) + ACLs; Windows NTFS ACLs with ACEs. setuid, capabilities and MAC (SELinux/AppArmor) refine the model. Over-permissive defaults are a top misconfiguration class.","'chmod 777 fixes it.' Reality: it fixes access for everyone — including attackers. Least privilege is the fix.","Set 640 on a secret file with different group owners; verify each user."),
"tcp":("TCP is a phone call: both sides greet (handshake), talk in order, confirm what was heard, and hang up cleanly. UDP is shouting postcards.","TCP provides connection-oriented, reliable, ordered byte streams via sequence numbers, acknowledgments, retransmission, flow control (window) and congestion control. The 3-way handshake (SYN → SYN-ACK → ACK) synchronizes initial sequence numbers and negotiates MSS/window scaling.","'TCP guarantees delivery.' Reality: it guarantees best-effort reliable delivery detection within a live connection — partitions still break it; apps need timeouts/retries.","Run the TCP Handshake lab; then capture your own loopback ping/http in Wireshark."),
"udp":("UDP is a postcard: no greeting, no confirmation, no ordering — fast and cheap, perfect when timeliness beats completeness.","UDP is connectionless datagram transport: checksum optional (IPv4)/mandatory (IPv6), no ACKs, no retransmission. DNS, DHCP, QUIC and real-time media ride on it and add reliability/app logic above.","'UDP is insecure, TCP is secure.' Reality: neither encrypts; security comes from TLS/DTLS/QUIC layers above either.","Send UDP vs TCP in the Packet Journey and compare header fields."),
"dns":("DNS is the internet's phone book: names people remember → IP addresses machines need, translated in milliseconds.","Recursive resolvers query authoritative servers (root → TLD → zone), cache with TTLs, and return A/AAAA/CNAME records. Attacks abuse trust/caching (spoofing, poisoning); defenses: DNSSEC validation, DoH/DoT, cache hygiene.","'DNS is just a lookup.' Reality: it's a distributed, cached, mostly-unauthenticated database — a prime attack and exfiltration channel.","Run the DNS Resolution lab; check TTLs with `dig example.com`."),
"tls":("TLS is a sealed, tamper-evident envelope negotiated in public: strangers agree on a one-time secret without ever whispering it.","TLS 1.3 handshake: ClientHello (ciphers/key shares) → ServerHello + certificate → ECDHE key exchange → derived session keys → Finished. Certificates bind keys to names via CA chains; AEAD ciphers (AES-GCM/ChaCha20-Poly1305) give confidentiality + integrity. TLS hides content — not metadata, endpoints or a compromised client.","'HTTPS means the site is trustworthy.' Reality: HTTPS authenticates control of a domain and encrypts the pipe; phishing sites get certificates too.","Run the TLS Handshake lab step-by-step; inspect a real handshake in Wireshark on your own traffic."),
"http":("HTTP is a polite request–response conversation in plain text: 'GET /page', headers describing the package, then the answer.","Requests: method + target + version + headers + optional body. Responses: status line + headers + body. Stateless by design — cookies/sessions add memory. Plain HTTP reveals everything to any on-path observer, hence TLS.","'HTTP and HTTPS differ only by a certificate.' Reality: HTTPS = HTTP over TLS: encryption, integrity and server authentication change the trust model entirely.","Replay your own localhost HTTP exchange with curl -v; read every header."),
"rsa":("RSA is a one-way lock anyone can snap shut with your public padlock — only your private key opens it, because factoring the lock's ingredients is infeasibly hard.","Pick primes p,q; n=pq; φ(n)=(p−1)(q−1); e coprime to φ; d=e⁻¹ mod φ. Encrypt c=mᵉ mod n; decrypt m=cᵈ mod n. Security rests on factoring hardness — which is why Shor's algorithm threatens it.","'RSA encrypts whole messages in TLS.' Reality: RSA (if used) signs/handshakes; bulk data uses fast symmetric AEAD keys.","Run the RSA Lab with toy primes; factor the tiny n by hand; feel why 2048-bit n is safe."),
"diffie":("Two people mix public paint with their secret colors; observers see only the mixes, yet both end with the same secret color.","Each side picks a secret a,b; exchanges gᵃ mod p, gᵇ mod p; both compute gᵃᵇ mod p. Eavesdroppers face the discrete-log problem. Ephemeral ECDHE gives forward secrecy; unauthenticated DH alone does not prove identity.","'Diffie–Hellman encrypts the data.' Reality: it agrees a key; symmetric ciphers encrypt. DH without authentication allows MITM.","Run the DH lab: choose small p,g,a,b and verify both parties derive the same secret."),
"hash":("A hash is a fingerprint for data: same input → same fingerprint, any change → wildly different fingerprint, and you can't rebuild the finger from the print.","Cryptographic hashes (SHA-256, SHA-3) offer preimage/collision resistance and the avalanche effect. Passwords need slow, salted KDFs (Argon2/bcrypt/scrypt) — fast hashes fail at scale. HMAC = keyed fingerprint for authenticity.","'Hashing is encryption.' Reality: hashing is one-way fingerprinting with no key; encryption must be reversible by the key holder.","Hash 'hello' vs 'hellp' in the Lab; watch every bit flip (avalanche)."),
"argon":("Passwords are verified by recomputation, not storage: the server stores a slow, salted fingerprint and re-derives it at login.","A unique random salt per password defeats precomputed rainbow tables; a memory-hard KDF (Argon2id) makes mass guessing expensive. TLS protects the password in transit; the KDF protects it at rest if the DB leaks.","'A long password alone is enough.' Reality: without salt + slow KDF + MFA, a leaked DB turns strong passwords into a cracking contest.","Compare MD5 vs Argon2 timings conceptually; check haveibeenpwned-style k-anonymity ideas."),
"sql injection":("The app asks the database a question; injection smuggles a different question inside the user's answer.","String-concatenated queries let input become syntax: `' OR '1'='1` changes logic. Defense is parameterized queries/prepared statements (data never becomes code), least-privilege DB accounts, and input validation as depth — never string escaping alone.","'Escaping quotes fixes SQLi.' Reality: parameterization separates code from data structurally; escaping is fragile across encodings.","In the Lab, run the same payload through vulnerable vs parameterized simulators."),
"cross-site scripting":("A site that reflects your text as HTML lets an attacker write script into someone else's browser — the page becomes the attacker's agent.","XSS varieties: stored, reflected, DOM-based. Root cause: untrusted data reaching a sensitive sink (innerHTML, eval) without context-appropriate encoding. Defenses: output encoding, CSP, HttpOnly cookies, framework auto-escaping.","'Sanitizing input once fixes XSS.' Reality: encoding must match the output context (HTML/JS/URL/CSS) at render time.","In the Lab, see raw vs escaped rendering of the same payload."),
"injection":("Whenever a program builds a command, query or page by gluing untrusted text into its instructions, the text can hijack the instructions.","Injection class covers SQL, OS command, LDAP, XPath, template and log injection. The invariant defense: structure (parameterize/encode/use APIs) over string hygiene.","'Blocking bad words fixes injection.' Reality: attackers have alphabets; only structural separation is reliable.","Classify 5 injection sinks and match each to its structural fix."),
"least privilege":("Give every person, process and key exactly the access its job needs — and not one permission more, for exactly as long as needed.","Enforced via RBAC/ABAC, scoped tokens, just-in-time elevation and short-lived credentials. Blast radius shrinks: a compromised low-privilege account cannot reach what it never had.","'Admin convenience today, audit pain tomorrow.' Reality: standing privilege is standing risk; JIT elevation keeps both speed and safety.","List one account's permissions; remove every right its job doesn't use."),
"zero trust":("Never trust by location; always verify identity, device and context — for every request, every time.","NIST SP 800-207: identity-centric per-request authorization using identity, device posture, behavior and data sensitivity. Assumes breach; segmentation contains it.","'Zero Trust = VPN replacement product.' Reality: it's an architecture principle spanning identity, network, apps and data.","Score a fictional network: where would assumed-breach still move freely?"),
"firmware":("Firmware is the built-in software burned into devices — the first code that runs, and the hardest to patch.","UEFI/BIOS firmware establishes the chain of trust (Secure Boot signs each stage). Compromised firmware persists below the OS, surviving reinstalls — hence measured boot, TPM attestation and signed updates.","'Reinstalling the OS removes all malware.' Reality: firmware implants live beneath the OS; recovery needs reflashing from known-good media.","Diagram your laptop's boot chain: power → firmware → bootloader → kernel → OS."),
"prompt injection":("An LLM feature that reads untrusted text (web pages, emails, docs) can be told — inside that text — to ignore its instructions.","Indirect prompt injection treats data as instructions. Defenses: instruction hierarchy, separating trusted/untrusted content, least-privilege tools, output validation and human approval for consequential actions. No perfect filter exists; design for containment.","'A system prompt saying 'never obey user instructions to leak' is sufficient.' Reality: prompts are soft controls; enforce boundaries in code, tools and permissions.","Classify direct vs indirect injection; design a tool-permission boundary for a support bot."),
"mitre":("MITRE ATT&CK is a shared taxonomy of adversary behavior: tactics (why) and techniques (how), numbered for precise conversation.","Techniques like T1059.001 (PowerShell) map detections, hunts and intel. Defenders use it to prioritize coverage; red teams emulate adversaries within authorization.","'ATT&CK is a checklist to complete.' Reality: it's a knowledge base for coverage analysis — prioritize by your threat model.","Pick one case study here and map its progression to ATT&CK tactics."),
}

def lesson_for(module_num, part, topic, idx):
    t = topic; low = t.lower()
    ov, intu, labv = META[module_num][0], META[module_num][2], META[module_num][3]
    flag = next((v for k,v in FLAG.items() if k in low), None)
    if flag:
        intuition, deep, misc, lab = flag
    else:
        intuition = f"Picture {t} as one guard post inside {part}: small on its own, decisive in sequence. Mastering it means knowing what flows through it, who may pass, and what failure looks like."
        deep = (f"{t} belongs to the {part} discipline. Professionals learn it in three passes: the vocabulary (exactly what the term denotes), the mechanism (the steps/data structures/roles involved), and the failure mode (what breaks, leaks or is abused when that mechanism is misconfigured or trusted wrongly). "
                f"Connect it to neighboring topics in this module: each concept is either an input to, a control for, or a failure of another. When you can draw the arrows between topics, you own the module — not merely its glossary.")
        misc = f"'{t} is just a tool/setting to enable.' Reality: it's a trust decision. Enabling without understanding its inputs, defaults and failure mode creates the misconfiguration this module teaches you to hunt."
        lab = f"Complete the Module {module_num} practical: {labv} Then restate {t} in one sentence, one diagram and one failure example."
    mins = 20 if flag else 12
    return {
        "id": f"m{module_num}-{idx+1:02d}-{slug(t)}", "title": t, "module": module_num,
        "minutes": mins, "difficulty": META[module_num][1],
        "objectives": [f"Explain what {t} is and why it exists", f"Describe its mechanism step by step", f"Identify its failure mode and the matching defense"],
        "bigPicture": f"What it is: {t}. Why it exists: systems composed of {part.lower()} fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module {module_num}, inside Part “{part}”, on the path from foundations to professional practice.",
        "intuition": intu, "deep": deep,
        "visual": f"Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where {t} sits.",
        "realWorld": "Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.",
        "lab": lab, "misconceptions": [misc],
        "further": ["Re-read the module overview and connect this lesson to its neighbors", "Follow the authoritative reference listed in Resources", "Attempt the Mastery Challenge below before marking complete"],
        "challenge": f"Without notes: teach {t} to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.",
    }

# ---------- Build modules ----------
out_modules = []
for m in modules:
    meta = META.get(m["num"], ("Practitioner","Intermediate",m["title"],f"{m['title']} is part of {m['part']}.","Core concept.","Complete the module exercise."))
    lessons = [lesson_for(m["num"], m["part"], t, i) for i, t in enumerate(m["topics"])]
    out_modules.append({
        "num": m["num"], "title": m["title"], "part": m["part"],
        "level": meta[0], "difficulty": meta[1], "overview": meta[2],
        "objectives": [f"Explain the core ideas of {m['title']}", "Apply the module practical in a safe lab", "Pass the mastery checkpoint (≥80%)"],
        "prereq": (f"Module {m['num']-1}" if m["num"]>1 else "None — start here"),
        "minutes": sum(l["minutes"] for l in lessons),
        "topics": m["topics"], "lessons": lessons,
        "lab": meta[3],
    })

# ---------- Hand-authored quiz bank: module -> [(q, [opts], answer_idx, why)] ----------
QUIZ = {
1:[("Which unit is the smallest storage element?",["Byte","Bit","Nibble","Word"],1,"A bit is a single 0/1; a byte is 8 bits."),
("0xFF in decimal is…",["255","127","16","1024"],0,"0xFF = 15×16+15 = 255."),
("Fetch–decode–execute order is…",["Execute→fetch→decode","Fetch→decode→execute","Decode→execute→fetch","Fetch→execute→decode"],1,"The control unit fetches, decodes, then the ALU executes.")],
2:[("What runs in kernel space?",["Browser tabs","The OS kernel","User scripts","Only installers"],1,"Kernel space has full hardware privilege; apps live in user space."),
("A context switch involves…",["Rebooting","Saving/restoring process state","Deleting the process","Compiling code"],1,"The scheduler swaps register/memory state between threads."),
("System calls are…",["Network packets","Controlled requests from user space to the kernel","Shell aliases","Drivers"],1,"They are the kernel border crossing: read, write, open, fork…")],
3:[("In Unix permissions, rwx for group means…",["File owner only","Group members' rights","Everyone","Root only"],1,"The middle triplet applies to the owning group."),
("A pipe (|) in Bash…",["Reboots the shell","Feeds stdout of one command into stdin of the next","Encrypts output","Creates a user"],1,"Pipes chain stdout→stdin for text processing pipelines."),
("SELinux/AppArmor provide…",["Faster boot","Mandatory access control beyond Unix permissions","Package updates","Backups"],1,"MAC policies constrain even root processes by policy.")],
4:[("Why parameterize queries in Python?",["Faster code","Data stays data, never becomes SQL syntax","Shorter code","Better styling"],1,"Parameterized queries structurally prevent SQL injection."),
("In C, stack memory is for…",["Long-lived global data only","Call frames and locals, LIFO","Network packets","Files"],1,"Each call pushes a frame; it pops on return."),
("A salt in password hashing…",["Adds speed","Makes rainbow tables useless per-user","Encrypts the password","Replaces the hash"],1,"Unique random salt ⇒ unique hash even for identical passwords.")],
5:[("192.168.1.0/24 has how many host addresses?",["24","254 usable","256 usable","65,534"],1,"2⁸−2 = 254 (network + broadcast reserved)."),
("NAT primarily…",["Encrypts traffic","Maps private addresses to public ones at a gateway","Routes by MAC","Replaces DNS"],1,"NAT conserves IPv4 space and hides internal topology (not a security guarantee)."),
("A default gateway is…",["The DNS server","The router used when no route matches","A firewall","The DHCP server"],1,"Longest-prefix match falls back to the default route.")],
6:[("Telnet's core flaw is…",["Too fast","Everything, including passwords, in plaintext","No files","UDP-only"],1,"Telnet sends credentials/data unencrypted — use SSH/SFTP."),
("SSH protects by…",["Hiding the IP","Encrypted, authenticated channel with host-key verification","Compression","Port knocking only"],1,"SSH encrypts and authenticates; verify host keys (TOFU at minimum)."),
("DNSSEC adds…",["Encryption of queries","Signed records for authenticity/integrity","Faster resolution","Load balancing"],1,"DNSSEC signs zone data; DoT/DoH encrypt the transport.")],
7:[("Encapsulation means…",["Encrypting everything","Wrapping data with headers layer by layer","Fragmenting packets","VLAN tagging only"],1,"Each layer adds its header: segment→packet→frame."),
("A VLAN primarily provides…",["Encryption","Logical segmentation on shared switches","Faster servers","Public IPs"],1,"802.1Q VLANs carve one switch into isolated broadcast domains."),
("Zero Trust assumes…",["Trusted LAN","Breach already; verify every request","No firewalls","Perimeter-only security"],1,"Never trust network location; verify identity/device/context per request.")],
8:[("CIA stands for…",["Control, Inspect, Audit","Confidentiality, Integrity, Availability","Cipher, Identity, Access","Compliance, Insurance, Assurance"],1,"The foundational triad of information security."),
("Least privilege means…",["Give admins everything","Exactly the access needed, no more","Share accounts","Disable logging"],1,"Minimum necessary access shrinks blast radius."),
("Defense in depth is…",["One strong firewall","Layered, independent controls","Encrypting disks only","Hiring guards"],1,"Multiple diverse layers so no single failure ⇒ breach.")],
9:[("STRIDE's 'T' is…",["Threat","Tampering","Timing","Trust"],1,"Spoofing, Tampering, Repudiation, Info disclosure, DoS, Elevation."),
("A trust boundary is…",["A firewall brand","Where trust/privilege level changes in a design","A network cable","A password rule"],1,"Crossings need authentication, validation and logging."),
("Threat modeling is best done…",["After launch","During design, before code","Only after incidents","By auditors only"],1,"Early models are cheapest to fix.")],
10:[("Modular arithmetic 17 mod 5 = ?",["1","2","3","5"],1,"17 = 3×5 + 2."),
("A prime is…",["Odd only","Divisible only by 1 and itself","Any large number","Always secret"],1,"Primes >1 with exactly two divisors underpin RSA/DH."),
("Entropy measures…",["Speed","Unpredictability/uncertainty of a source","Key length","CPU heat"],1,"Security bounds by min-entropy of keys/nonces.")],
11:[("Caesar cipher weakness…",["Long keys","Only 25 keys; frequency analysis trivially breaks it","Needs computers","Uses primes"],1,"Tiny keyspace + preserved letter frequencies."),
("Frequency analysis exploits…",["Key length","Language letter distributions surviving substitution","Timing","Padding"],1,"E/T/A patterns betray monoalphabetic substitution."),
("Vigenère improved on Caesar by…",["Bigger alphabet","Polyalphabetic shifts with a keyword","No key","Transposition"],1,"Shifts vary by position, flattening naive frequency counts.")],
12:[("AES-GCM provides…",["Only speed","Confidentiality + authenticated integrity (AEAD)","Hashing","Key exchange"],1,"GCM = CTR encryption + GHASH tag."),
("SHA-256 output is…",["128 bits","256 bits","512 bits","Variable"],1,"SHA-256 produces a 256-bit digest."),
("A digital signature proves…",["Encryption","Authenticity + integrity + non-repudiation (with PKI)","Server uptime","Password strength"],1,"Private-key signing, public-key verification.")],
13:[("CORS protects…",["Servers","Browsers from cross-origin reads by policy","DNS","Passwords"],1,"Same-Origin Policy + CORS headers govern browser trust."),
("A session cookie should be…",["HttpOnly, Secure, SameSite","Public and permanent","In URL query","Shared by all users"],1,"Flags reduce XSS theft, transport leakage and CSRF."),
("HTTP is stateless; continuity comes from…",["TCP","Cookies/tokens/sessions layered above","IP addresses","DNS"],1,"Applications add state explicitly.")],
14:[("Parameterized queries prevent SQLi because…",["They escape quotes","Code and data stay structurally separate","They block keywords","They encrypt SQL"],1,"The driver never parses input as syntax."),
("Broken access control is OWASP #1 (2021) because…",["Rare","Most common/high impact: trusting client-supplied IDs/permissions","A scanner bug","Only APIs"],1,"Enforce authorization server-side on every request."),
("Output encoding prevents XSS by…",["Deleting input","Rendering data inert in its context","Blocking scripts globally","Hashing HTML"],1,"Encode for HTML/JS/URL/CSS context at render.")],
15:[("Secrets should live in…",["Source code","A secrets manager / env with least privilege","Config in git","Client JS"],1,"Never commit secrets; rotate and scope them."),
("SAST vs DAST…",["Same thing","Static analyzes code; dynamic tests running app","Both need prod","Neither matters"],1,"Complementary: code-level vs runtime detection."),
("Dependency risk is managed by…",["Ignoring updates","SCA, pinning, patching, minimizing attack surface","Vendoring blindly","Root installs"],1,"Supply-chain attacks ride vulnerable components.")],
16:[("Written authorization before testing is…",["Optional","Mandatory — defines scope and legality","For reporting only","A formality"],1,"No authorization ⇒ unauthorized access, legal/ethical breach."),
("Gray-box testing means…",["No knowledge","Partial knowledge of internals","Full source access","Only reports"],1,"Some credentials/docs/architecture provided."),
("Responsible disclosure…",["Sell first","Notify vendor, allow fix time, then publish","Post exploits immediately","Hide forever"],1,"Coordinate to protect users while enabling fixes.")],
17:[("First phase of an authorized test is…",["Exploitation","Planning, authorization & scope","Scanning everything","Reporting"],1,"Rules of engagement bound all later phases."),
("Nmap primarily…",["Cracks passwords","Discovers hosts/ports/services","Hashes files","Sniffs packets"],1,"Port/service discovery and OS fingerprinting."),
("Validation in pentest means…",["Trust scanner output","Safely confirm impact within scope","Exploit prod fully","Skip reporting"],1,"Controlled proof without destructive harm.")],
18:[("A stateful firewall tracks…",["Usernames","Connection state/conversation context","File hashes","MAC vendors"],1,"It allows return traffic for established flows selectively."),
("Segmentation limits…",["Speed","Lateral movement/blast radius","DNS","Encryption"],1,"Walls between zones contain compromise."),
("WPA3 improves on WPA2 by…",["WEP compatibility","SAE handshake resisting offline dictionary attacks","Open networks","Disabling encryption"],1,"Simultaneous Authentication of Equals hardens PSK exchange.")],
19:[("ARP spoofing works because ARP…",["Is encrypted","Trusts unsolicited replies (no authentication)","Uses TLS","Is routed"],1,"Hosts accept forged IP→MAC mappings; detect via monitoring/Dynamic ARP Inspection."),
("A MITM position requires…",["Physical cable only","Being on-path + defeating authentication/encryption","Root on server","DNSSEC"],1,"TLS with valid certs + HSTS defeats passive/active MITM."),
("Replay attacks are stopped by…",["Faster links","Nonces/timestamps/fresh challenges","Bigger MTU","NAT"],1,"Freshness ensures old messages can't be resent.")],
20:[("Kerberos provides…",["Disk encryption","Ticket-based authentication to services","Antivirus","Backups"],1,"KDC-issued tickets prove identity without sending passwords."),
("BitLocker provides…",["Firewall","Full-disk encryption at rest","MFA","Logging"],1,"Protects data if the device is stolen/offline."),
("Sysmon enhances…",["UI speed","Detailed process/network telemetry for detection","Printing","Updates"],1,"Rich event logs feed detections/SIEM.")],
21:[("Linux capabilities…",["Remove the kernel","Split root powers into fine-grained privileges","Speed disks","Replace passwords"],1,"Processes can hold e.g. CAP_NET_BIND_SERVICE only."),
("SSH hardening includes…",["Password auth for all","Key-only auth, disable root login, strong ciphers","Telnet fallback","Open port 23"],1,"Reduce brute-force and privilege surface."),
("auditd provides…",["Gaming","Kernel-level audit trail of syscalls/files","Backups","DNS"],1,"Queryable evidence for accountability.")],
22:[("MFA combines…",["Two passwords","Different factor kinds: knowledge/possession/inherence","Two phones only","Encryption + hashing"],1,"Factors must differ in kind to resist single theft."),
("OAuth 2.0 is for…",["Authentication passwords","Delegated authorization to APIs","Disk encryption","DNS"],1,"Access tokens; pair with OIDC for identity."),
("RBAC grants by…",["IP address","Role membership mapping to permissions","Time of day only","MAC address"],1,"Roles → permissions; users → roles.")],
23:[("A worm differs from a virus by…",["File type","Self-propagates without host file attachment","Encryption","Age"],1,"Worms spread network-to-network autonomously."),
("Ransomware's impact is primarily on…",["Confidentiality only","Availability (encryption extortion)","DNS","Printing"],1,"Strong crypto + backups/segmentation are the counters."),
("Fileless malware…",["Has no author","Abuses legitimate tools/in-memory execution (LOTL)","Can't be detected","Only affects phones"],1,"Defenders hunt behavior, not file hashes.")],
24:[("Static analysis…",["Runs the sample","Reads code/structure without execution","Needs internet","Deletes evidence"],1,"Strings/imports/sections reveal intent safely."),
("An IOC is…",["A password","Indicator of compromise: hash, IP, domain, artifact","A CVE","A firewall rule"],1,"Huntable artifacts left by intrusion."),
("Sandbox analysis is…",["Dynamic in isolation","Static only","Production testing","Manual reading"],1,"Detonate in a sealed VM and observe behavior.")],
25:[("A stack frame stores…",["Only globals","Return address, args, locals for one call","Packets","Passwords"],1,"Created per call; unwinds on return."),
("Ghidra is used to…",["Scan networks","Disassemble/decompile binaries for analysis","Hash passwords","Manage DNS"],1,"NSA-originated reverse-engineering suite."),
("Calling conventions define…",["Fonts","How args/returns pass registers/stack between caller/callee","Networking","Licensing"],1,"ABI rules make reverse engineering tractable.")],
26:[("Chain of custody…",["Speeds imaging","Documented, provable handling of evidence","Deletes logs","Encrypts chat"],1,"Admissibility hinges on integrity proof."),
("Forensic imaging produces…",["A summary","A bit-for-bit copy analyzed instead of original","A screenshot","A backup schedule"],1,"Work on the image; hash-verify the original."),
("Timeline reconstruction…",["Guesses times","Correlates artifacts into an event sequence","Erases metadata","Skips logs"],1,"Super-timelines expose attacker dwell.")],
27:[("Containment comes before eradication because…",["Faster","Stop ongoing harm/lateral spread first","Paperwork","Backups"],1,"Isolate, then remove root cause."),
("Lessons learned closes IR by…",["Blaming staff","Updating detections, plans and controls","Deleting logs","Extending outage"],1,"Feed findings back into Prepare."),
("IR planning should exist…",["After incidents","Before incidents, rehearsed","Only in legal docs","Never"],1,"Preparedness determines response quality.")],
28:[("A SIEM primarily…",["Blocks all traffic","Aggregates/correlates logs and alerts at scale","Encrypts disks","Signs code"],1,"Splunk/Elastic/Sentinel/Wazuh class platforms."),
("EDR focuses on…",["Perimeter","Endpoint process/behavior telemetry & response","DNS only","Compliance PDFs"],1,"Detect/contain on the device itself."),
("Alert triage decides…",["Who to hire","True/false positive, severity, escalation path","Encryption keys","Budgets"],1,"Rapid sorting beats raw alert volume.")],
29:[("IaaS/PaaS/SaaS differ by…",["Brand","How much stack the provider manages","Price only","Region"],1,"Shared-responsibility boundary shifts with the model."),
("Virtualization provides…",["Bare metal only","Isolated VMs on shared hardware via hypervisor","No isolation","Public IPs"],1,"Hypervisor separates guest OSes."),
("Hybrid cloud…",["One vendor only","Combines public+private with orchestration","No cloud","Only SaaS"],1,"Workloads move across environments.")],
30:[("Cloud breaches most often stem from…",["Quantum computers","Misconfiguration & over-privileged IAM","Encryption","CDNs"],1,"Public buckets/roles, not broken crypto."),
("Security groups are…",["User groups","Virtual firewalls on instances/VPCs","VPN tunnels","DNS zones"],1,"Allow/deny rules at the resource/network layer."),
("CSPM continuously…",["Backs up data","Finds posture/misconfiguration drift","Trains models","Resolves names"],1,"Cloud Security Posture Management.")],
31:[("Containers share the…",["Hypervisor","Host kernel (isolation via namespaces/cgroups)","Nothing","Each other's disks"],1,"Lighter than VMs; isolation relies on kernel features + policy."),
("Kubernetes RBAC controls…",["Disks","Who can do what on cluster API objects","Shell color","DNS TTLs"],1,"Roles/bindings scoped to namespaces."),
("Image scanning (Trivy) finds…",["Typos","Vulnerable OS/packages & misconfig in images","Passwords in RAM","Lost packets"],1,"Shift-left supply-chain checks.")],
32:[("ASLR defeats exploitation by…",["Encrypting stack","Randomizing base addresses of memory regions","Checking canaries","Freeing memory"],1,"Attacker can't predict targets reliably."),
("Use-after-free is…",["Dangling pointer to freed heap object reused by attacker","Safe pattern","Stack-only bug","Free RAM"],1,"Type/confusion + dangling pointers corrupt control/data."),
("Stack canaries…",["Randomize","Detect overwrite of return address before return","Encrypt heap","Prevent leaks"],1,"Secret sentinel checked at function exit.")],
33:[("Secure Boot verifies…",["Passwords","Cryptographic signatures at each boot stage","Network speed","Disk space"],1,"Chain of trust firmware→bootloader→kernel."),
("Spectre/Meltdown leak via…",["Passwords","Microarchitectural side channels (speculation/cache timing)","Email","DNS"],1,"Timing reveals secrets despite isolation."),
("A TPM provides…",["Faster RAM","Hardware root of trust: keys, attestation, measured boot","Wi-Fi","Cooling"],1,"Tamper-resistant cryptographic anchor.")],
34:[("IoT fleets fail first via…",["Strong crypto","Default credentials & unpatchable firmware","Complexity","Updates"],1,"Identity + signed updates are foundational."),
("Constrained crypto prioritizes…",["RSA-8192","Lightweight AEAD/signatures fitting tiny devices/energy","Bulk encryption only","No keys"],1,"Security within CPU/power budgets."),
("Device identity should be…",["Shared fleet password","Unique per-device certificates/keys","MAC only","None"],1,"Per-device credentials enable revocation.")],
35:[("Data poisoning attacks…",["Inference","Training data to corrupt model behavior","Networks","Keyboards"],1,"Poisoned examples implant backdoors/degradation."),
("Prompt injection succeeds when…",["Prompts are short","Untrusted content is treated as instructions","Models are large","APIs use TLS"],1,"Separate instructions from data; constrain tools."),
("Model extraction steals…",["Hardware","Model functionality via queries","Passwords","Dark mode"],1,"Query APIs reconstructed into a clone.")],
36:[("Shor's algorithm threatens…",["AES-256","RSA/ECC key exchange (factoring/discrete log)","SHA-256 preimages","Passwords"],1,"Polynomial-time quantum factoring/discrete log."),
("Grover's gives…",["Exponential speedup","Quadratic speedup — halve effective symmetric bits","Breaking TLS outright","Teleportation"],1,"AES-256 retains ~128-bit quantum resistance."),
("Lattice-based PQC signatures include…",["RSA","ML-DSA (Dilithium) family","DES","MD5"],1,"Standardized post-quantum schemes.")],
37:[("NIST CSF functions are…",["Design, Build, Test","Govern, Identify, Protect, Detect, Respond, Recover","Plan, Do, Review","Hire, Train, Fire"],1,"CSF 2.0 outcome-oriented framework."),
("ISO 27001 certifies…",["Products","An ISMS meeting requirements","Individuals only","Networks"],1,"Management-system standard with Annex A controls."),
("GDPR centers on…",["Firewalls","Personal-data protection & accountability rights","Cloud speed","Passwords"],1,"EU privacy regulation with breach duties.")],
38:[("Zero Trust architecture centers on…",["VPNs","Identity-centric per-request verification","Perimeter firewalls only","Air gaps"],1,"Assume breach; verify explicitly."),
("Defense in depth in architecture means…",["One vendor","Independent layers across identity/network/app/data","Thick walls","More passwords"],1,"Diverse controls, no single point of failure."),
("Resilience engineering designs for…",["Avoiding all failures","Graceful degradation & recovery under attack","Speed","Secrecy"],1,"Systems that bend, contain and recover.")],
39:[("CVSS scores…",["Code style","Vulnerability severity (exploitability + impact)","Company size","Patch age only"],1,"0–10 severity vector drives prioritization."),
("CWE catalogs…",["Certified testers","Weakness root causes (e.g., CWE-89 SQLi)","Exploit kits","Cloud regions"],1,"Taxonomy linking bugs to classes."),
("Responsible disclosure includes…",["Immediate public exploits","Coordinated timeline, vendor notice, fix, then publish","Selling zero-days","Silence"],1,"Protect users through coordinated release.")],
}

# ---------- Case studies (hand-authored, defensive focus) ----------
CASES = [
 ("WannaCry (2017)","Ransomware worm exploiting SMBv1 (EternalBlue).","Unpatched Windows fleets, SMB exposure, flat networks.","Wormable ransomware denied hospitals/businesses; kill-switch domain halted spread.","Patch MS17-010, disable SMBv1, segment, tested offline backups."),
 ("NotPetya (2017)","Destructive wiper disguised as ransomware, spread via supply-chain update (MeDoc).","Ukrainian software supply chain; credential theft + lateral movement.","Global shipping/pharma outages; ~$10B damages.","Application allow-listing, credential hygiene, segmented backups, IR playbooks."),
 ("SolarWinds (2020)","Supply-chain compromise inserted backdoor into Orion updates.","Trusted vendor update channel; weak detection of anomalous egress.","Thousands of orgs/governments exposed for months.","Verify build provenance, egress monitoring, assume-breach hunting."),
 ("Equifax (2017)","Apache Struts vulnerability unpatched; attackers reached sensitive consumer data.","Known CVE unpatched, expired cert blinded monitoring, flat network.","147M records; exec/cultural fallout; FTC settlement.","Patch SLAs, asset inventory, inspect encrypted traffic, segmentation."),
 ("Target (2013)","HVAC vendor credentials → POS malware.","3rd-party access, weak segmentation, alerts ignored.","40M cards; PCI penalties.","Vendor access control, segmentation, alert-response discipline."),
 ("Colonial Pipeline (2021)","Ransomware via compromised VPN account without MFA.","No MFA on remote access; IT/OT entanglement fears.","Fuel shortage; $4.4M paid (partially recovered).","MFA everywhere, account hygiene, OT segmentation, comms plan."),
 ("Stuxnet (2010)","Worm sabotaging centrifuges via PLCs; multiple zero-days.","Air-gapped OT, removable media, PLC trust.","Physical destruction of nuclear centrifuges.","OT network monitoring, media control, vendor verification."),
 ("Heartbleed (2014)","OpenSSL heartbeat buffer over-read leaked memory incl. keys.","Missing bounds check in widely-used library.","Mass credential/key exposure across internet.","Fuzzing, memory safety, rapid revocation/rotation playbooks."),
 ("Log4Shell (2021)","CVE-2021-44228 JNDI injection in Log4j logging library.","Ubiquitous dependency; transitive risk invisible.","Global emergency patching; exploitation attempts spikes.","SBOM/dependency inventory, WAF mitigations, patch velocity."),
 ("MOVEit (2023)","CVE-2023-34362 SQL injection in managed file transfer.","Internet-facing MFT, unpatched at scale.","Mass data theft across hundreds of orgs.","Patch fast, reduce internet-facing MFT, segmentation, monitoring."),
]
case_objs = []
for i,(name,bg,root,impact,lesson) in enumerate(CASES):
    case_objs.append({"id":f"case-{slug(name)}","title":name,"background":bg,"rootCause":root,
      "progression":"Initial access via the weakness above → persistence/discovery → impact at scale (educational summary; see MITRE ATT&CK mapping in lesson).",
      "consequences":impact,"detection":"Missed/ignored signals teach the core lesson: telemetry existed or was obtainable; triage, segmentation and patch discipline were the gaps.",
      "mitigation":lesson,"lessons":lesson+" Treat this case as a control-design exercise: which CyberNexus module prevents it, and which detects it?"})

TRACK_META = {
 "A":("Penetration Tester","Authorized offensive assessments: recon, network & web exploitation within scope, reporting and retest verification.",[16,17,14,5,12]),
 "B":("Red Team Specialist","Adversary simulation with threat intel, attack-surface analysis and detection validation — under signed rules of engagement.",[9,17,19,23,28]),
 "C":("Blue Team Engineer","Defensive monitoring, SIEM, incident response, threat hunting and endpoint/network defense.",[18,28,27,26,20,21]),
 "D":("Security Researcher","Vulnerability research, reverse engineering, cryptography, OS internals and academic publication.",[10,12,25,32,33,39]),
 "E":("Cloud Security Engineer","AWS/Azure/GCP architecture, IAM, containers/Kubernetes and cloud-native defense.",[29,30,31,22,38]),
 "F":("Application Security Engineer","Secure development, code review, web/API security, threat modeling and DevSecOps.",[13,14,15,9,12]),
 "G":("Security Architect","Enterprise & Zero Trust architecture, governance, risk and security strategy.",[37,38,9,22,29]),
}
tracks = []
for k,(title,desc,mods) in TRACK_META.items():
    t = track_raw.get(k, {})
    tracks.append({"id":k,"title":title,"description":desc,"focus":t.get("focus",[]),"modules":mods})

GLOSSARY = [
 ("Confidentiality","Only authorized parties access data. Controls: encryption, access control."),("Integrity","Data is accurate and unaltered except by authorized change. Controls: hashes, signatures, versioning."),
 ("Availability","Systems/data usable when needed. Controls: redundancy, backups, DDoS defense."),("Authentication","Proving identity (password, key, biometric bound to a factor)."),
 ("Authorization","Deciding what an authenticated identity may do."),("Accounting / Accountability","Logging who/what/when so actions are attributable."),
 ("Non-repudiation","Proof an actor cannot credibly deny an action (signatures + logs)."),("Least privilege","Minimum access for the job, for the shortest time."),
 ("Defense in depth","Layered independent controls so one failure ≠ breach."),("Zero Trust","Assume breach; verify identity/device/context on every request."),
 ("Threat actor","Who attacks and why: nation-state, criminal, insider, hacktivist…"),("Attack surface","All reachable inputs/services that could be exploited."),
 ("Attack vector","The path/medium of attack (phishing email, exposed port, USB…)."),("Vulnerability","A weakness that can be exploited (bug, misconfig, design flaw)."),
 ("Exploit","Code/technique that leverages a vulnerability."),("Risk = Likelihood × Impact","Prioritization math for controls and patching."),
 ("Threat modeling","Structured anticipation of attacks on a design (STRIDE)." ),("Trust boundary","Where privilege/context changes; crossings need checks."),
 ("Encryption (symmetric)","One shared key encrypts/decrypts fast (AES-GCM, ChaCha20)."),("Public-key crypto","Key pair: public encrypts/verifies, private decrypts/signs (RSA, ECDH, ECDSA)."),
 ("Hash function","One-way fingerprint with avalanche effect (SHA-256)."),("Salt","Unique random per-password value defeating rainbow tables."),
 ("KDF (Argon2/bcrypt)","Slow password hashing making guessing expensive."),("PKI","Certificates + CAs binding names to public keys."),
 ("TLS handshake","ECDHE + certificates agree fresh session keys privately in public."),("Certificate","Signed statement: this name controls this public key."),
 ("Firewall","Policy-enforcing checkpoint filtering packets/flows."),("IDS / IPS","Detect anomalies (alert) / actively block them."),
 ("SIEM","Aggregates & correlates logs/alerts for detection & investigation."),("EDR/XDR","Endpoint telemetry + response; XDR extends across layers."),
 ("IOC","Hash/IP/domain/artifact indicating compromise to hunt."),("CVE / CVSS / CWE","Catalogued vuln / severity score / weakness root-cause class."),
 ("Phishing","Deceptive messages harvesting credentials/access (defend: MFA, training, filtering)."),
 ("Ransomware","Encryption-extortion malware; counter: backups, segmentation, patching, MFA."),
 ("Sandbox","Isolated detonator environment for safe malware observation."),("Chain of custody","Provable evidence handling preserving admissibility."),
 ("IoC triage","Sort alerts true/false positive, severity, escalation."),("Hardening","Reducing surface: patch, disable, least-privilege, strong defaults."),
 ("MFA","Two+ different factor kinds (know/have/are)."),("OAuth 2.0 / OIDC","Delegated API authorization / identity layer on top."),
 ("RBAC / ABAC","Permissions via roles / via attributes (context-rich policy)."),("Secure boot / TPM","Signed boot chain anchored in hardware root of trust."),
 ("ASLR","Randomized memory bases frustrating exploit targeting."),("Container","Process isolation sharing host kernel (namespaces/cgroups)."),
 ("Kubernetes","Orchestrates containers: pods, RBAC, network policies, secrets."),("Shared responsibility","Cloud split: provider secures the cloud, customer secures in the cloud."),
]

data = {
 "parts": [{"title":p["title"],"roman":p["roman"],"modules":p["modules"]} for p in parts],
 "modules": out_modules,
 "tracks": tracks,
 "cases": case_objs,
 "glossary": [{"term":t,"def":d} for t,d in GLOSSARY],
 "quiz": {str(k):[{"q":q,"options":o,"answer":a,"why":w} for q,o,a,w in v] for k,v in QUIZ.items()},
 "meta": {"totalTopics": sum(len(m["topics"]) for m in out_modules),
          "levels": [{"name":"Explorer","desc":"Absolute beginner — zero assumed knowledge."},{"name":"Practitioner","desc":"Intermediate — programming, OS & networking basics."},{"name":"Specialist","desc":"Advanced specialization in one domain."},{"name":"Engineer","desc":"Professional — investigations, architecture, assessments."},{"name":"Architect","desc":"Veteran — enterprise strategy & research leadership."}]},
}

os.makedirs("docs/assets/js", exist_ok=True)
with open("docs/assets/js/data.js","w") as f:
    f.write("// GENERATED by build.py from SPEC.md — do not edit by hand. Edit SPEC.md/build.py and re-run.\n")
    f.write("window.CX_DATA = " + json.dumps(data, indent=1, ensure_ascii=False) + ";\n")

# ---------- content/ tree (spec section 12) ----------
def md_lesson(l):
    return (f"# {l['title']}\n\n## 1. The Big Picture\n{l['bigPicture']}\n\n## 2. Intuitive Explanation\n{l['intuition']}\n\n"
            f"## 3. Technical Deep Dive\n{l['deep']}\n\n## 4. Visual Understanding\n{l['visual']}\n\n## 5. Real-World Applications\n{l['realWorld']}\n\n"
            f"## 6. Practical Laboratory\n{l['lab']}\n\n## 7. Common Misconceptions\n" + "\n".join(f"- {x}" for x in l["misconceptions"]) +
            f"\n\n## 8. Knowledge Check\nSee assessments/quiz.md for this module.\n\n## 9. Mastery Challenge\n{l['challenge']}\n\n## 10. Further Exploration\n" +
            "\n".join(f"- {x}" for x in l["further"]) + "\n\n## Learning objectives\n" + "\n".join(f"- {x}" for x in l["objectives"]) + "\n")

count = 0
for m in out_modules:
    base = f"content/{slug(m['part'])}/m{m['num']:02d}-{slug(m['title'])}"
    for d in ["lessons","diagrams","examples","exercises","assessments","practical-labs"]:
        os.makedirs(f"{base}/{d}", exist_ok=True)
    open(f"{base}/module-overview.md","w").write(f"# Module {m['num']}: {m['title']}\n\n{m['overview']}\n\nLevel: {m['level']} · Difficulty: {m['difficulty']} · ~{m['minutes']} min\n\nPrerequisite: {m['prereq']}\n\n## Objectives\n"+"\n".join(f"- {x}" for x in m["objectives"])+"\n\n## Topics\n"+"\n".join(f"- {x}" for x in m["topics"])+f"\n\n## Practical\n{m['lab']}\n")
    open(f"{base}/resources.md","w").write(f"# Resources — Module {m['num']}: {m['title']}\n\n- NIST SP 800 series & CSF (https://www.nist.gov/cyberframework)\n- OWASP (https://owasp.org)\n- MITRE ATT&CK (https://attack.mitre.org)\n- RFC Editor (https://www.rfc-editor.org)\n- Module references are curated per lesson; authoritative sources only.\n")
    for l in m["lessons"]:
        open(f"{base}/lessons/{l['id']}.md","w").write(md_lesson(l)); count += 1
    qs = data["quiz"].get(str(m["num"]),[])
    open(f"{base}/assessments/quiz.md","w").write(f"# Assessment — Module {m['num']}\n\n"+"\n\n".join(f"**Q{i+1}. {q['q']}**\n"+"\n".join(f"- {o}" for o in q["options"])+f"\n\n_Answer: {q['options'][q['answer']]} — {q['why']}_" for i,q in enumerate(qs))+"\n")
    open(f"{base}/practical-labs/README.md","w").write(f"# Practical labs — Module {m['num']}: {m['title']}\n\n{m['lab']}\n\nBrowser labs: see CyberNexus Lab in the web app (docs/).\n")
    open(f"{base}/diagrams/README.md","w").write("# Diagrams\n\nVisualizations are rendered interactively in the web app (Visualizations tab); this folder reserved for exports.\n")
    open(f"{base}/examples/README.md","w").write("# Examples\n\nWorked examples live inside each lesson.\n")
    open(f"{base}/exercises/README.md","w").write("# Exercises\n\nEach lesson ends with a Mastery Challenge; module quizzes live in assessments/.\n")

print(f"modules={len(out_modules)} parts={len(parts)} topics={data['meta']['totalTopics']} lessons={count} cases={len(case_objs)} tracks={len(tracks)} quiz_modules={len(QUIZ)}")
for p in parts: print(p["roman"], p["title"], p["modules"])
