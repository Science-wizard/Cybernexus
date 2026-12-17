# Assessment — Module 5

**Q1. 192.168.1.0/24 has how many host addresses?**
- 24
- 254 usable
- 256 usable
- 65,534

_Answer: 254 usable — 2⁸−2 = 254 (network + broadcast reserved)._

**Q2. NAT primarily…**
- Encrypts traffic
- Maps private addresses to public ones at a gateway
- Routes by MAC
- Replaces DNS

_Answer: Maps private addresses to public ones at a gateway — NAT conserves IPv4 space and hides internal topology (not a security guarantee)._

**Q3. A default gateway is…**
- The DNS server
- The router used when no route matches
- A firewall
- The DHCP server

_Answer: The router used when no route matches — Longest-prefix match falls back to the default route._
