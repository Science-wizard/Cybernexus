# Visualize Diffie-Hellman key exchange

## 1. The Big Picture
What it is: Visualize Diffie-Hellman key exchange. Why it exists: systems composed of cryptography fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 12, inside Part “CRYPTOGRAPHY”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Symmetric/asymmetric encryption, hashing, signatures, PKI and TLS — the cryptography that protects data in transit and at rest.

## 3. Technical Deep Dive
Each side picks a secret a,b; exchanges gᵃ mod p, gᵇ mod p; both compute gᵃᵇ mod p. Eavesdroppers face the discrete-log problem. Ephemeral ECDHE gives forward secrecy; unauthenticated DH alone does not prove identity.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Visualize Diffie-Hellman key exchange sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Run the DH lab: choose small p,g,a,b and verify both parties derive the same secret.

## 7. Common Misconceptions
- 'Diffie–Hellman encrypts the data.' Reality: it agrees a key; symmetric ciphers encrypt. DH without authentication allows MITM.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Visualize Diffie-Hellman key exchange to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Visualize Diffie-Hellman key exchange is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
