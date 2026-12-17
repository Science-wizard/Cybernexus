# Hashcat

## 1. The Big Picture
What it is: Hashcat. Why it exists: systems composed of ethical hacking and penetration testing fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 17, inside Part “ETHICAL HACKING AND PENETRATION TESTING”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
The 10-phase professional assessment lifecycle and the 15 core tools — what each does, when to use it, and how to read output.

## 3. Technical Deep Dive
Cryptographic hashes (SHA-256, SHA-3) offer preimage/collision resistance and the avalanche effect. Passwords need slow, salted KDFs (Argon2/bcrypt/scrypt) — fast hashes fail at scale. HMAC = keyed fingerprint for authenticity.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Hashcat sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Hash 'hello' vs 'hellp' in the Lab; watch every bit flip (avalanche).

## 7. Common Misconceptions
- 'Hashing is encryption.' Reality: hashing is one-way fingerprinting with no key; encryption must be reversible by the key holder.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Hashcat to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Hashcat is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
