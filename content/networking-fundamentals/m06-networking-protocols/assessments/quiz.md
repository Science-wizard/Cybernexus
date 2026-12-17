# Assessment — Module 6

**Q1. Telnet's core flaw is…**
- Too fast
- Everything, including passwords, in plaintext
- No files
- UDP-only

_Answer: Everything, including passwords, in plaintext — Telnet sends credentials/data unencrypted — use SSH/SFTP._

**Q2. SSH protects by…**
- Hiding the IP
- Encrypted, authenticated channel with host-key verification
- Compression
- Port knocking only

_Answer: Encrypted, authenticated channel with host-key verification — SSH encrypts and authenticates; verify host keys (TOFU at minimum)._

**Q3. DNSSEC adds…**
- Encryption of queries
- Signed records for authenticity/integrity
- Faster resolution
- Load balancing

_Answer: Signed records for authenticity/integrity — DNSSEC signs zone data; DoT/DoH encrypt the transport._
