# TLS handshake

## 1. The Big Picture
What it is: TLS handshake. Why it exists: systems composed of security governance and professional practice fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 39, inside Part “SECURITY GOVERNANCE AND PROFESSIONAL PRACTICE”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Security research done right: methodology, CVE/CVSS/CWE, advisories, patch analysis, reproducible experiments and ethics.

## 3. Technical Deep Dive
TLS 1.3 handshake: ClientHello (ciphers/key shares) → ServerHello + certificate → ECDHE key exchange → derived session keys → Finished. Certificates bind keys to names via CA chains; AEAD ciphers (AES-GCM/ChaCha20-Poly1305) give confidentiality + integrity. TLS hides content — not metadata, endpoints or a compromised client.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where TLS handshake sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Run the TLS Handshake lab step-by-step; inspect a real handshake in Wireshark on your own traffic.

## 7. Common Misconceptions
- 'HTTPS means the site is trustworthy.' Reality: HTTPS authenticates control of a domain and encrypts the pipe; phishing sites get certificates too.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach TLS handshake to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what TLS handshake is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
