# Assessment — Module 19

**Q1. ARP spoofing works because ARP…**
- Is encrypted
- Trusts unsolicited replies (no authentication)
- Uses TLS
- Is routed

_Answer: Trusts unsolicited replies (no authentication) — Hosts accept forged IP→MAC mappings; detect via monitoring/Dynamic ARP Inspection._

**Q2. A MITM position requires…**
- Physical cable only
- Being on-path + defeating authentication/encryption
- Root on server
- DNSSEC

_Answer: Being on-path + defeating authentication/encryption — TLS with valid certs + HSTS defeats passive/active MITM._

**Q3. Replay attacks are stopped by…**
- Faster links
- Nonces/timestamps/fresh challenges
- Bigger MTU
- NAT

_Answer: Nonces/timestamps/fresh challenges — Freshness ensures old messages can't be resent._
