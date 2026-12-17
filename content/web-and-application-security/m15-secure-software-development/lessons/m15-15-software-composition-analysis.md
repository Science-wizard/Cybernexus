# Software composition analysis

## 1. The Big Picture
What it is: Software composition analysis. Why it exists: systems composed of web and application security fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 15, inside Part “WEB AND APPLICATION SECURITY”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Secure SDLC: requirements, validation, encoding, parameterized queries, secrets, SAST/DAST/SCA and supply-chain security.

## 3. Technical Deep Dive
Each layer adds its header (encapsulation) and trusts the layer below. OSI is conceptual; TCP/IP's 4 layers (link, internet, transport, application) are what shipped. Layers map security controls: firewall (L3/L4), TLS (L4–L6 boundary), WAF (L7).

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Software composition analysis sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Use the Packet Anatomy Inspector: click each layer and name its header.

## 7. Common Misconceptions
- 'OSI is outdated, ignore it.' Reality: vendors, tickets and packet captures still speak OSI — fluency is leverage.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Software composition analysis to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Software composition analysis is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
