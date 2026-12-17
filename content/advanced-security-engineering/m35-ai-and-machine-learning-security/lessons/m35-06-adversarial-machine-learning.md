# Adversarial machine learning

## 1. The Big Picture
What it is: Adversarial machine learning. Why it exists: systems composed of advanced security engineering fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 35, inside Part “ADVANCED SECURITY ENGINEERING”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
AI/ML security: poisoning, adversarial examples, extraction/inversion, prompt injection, RAG/agent risks and the AI supply chain.

## 3. Technical Deep Dive
Pick primes p,q; n=pq; φ(n)=(p−1)(q−1); e coprime to φ; d=e⁻¹ mod φ. Encrypt c=mᵉ mod n; decrypt m=cᵈ mod n. Security rests on factoring hardness — which is why Shor's algorithm threatens it.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Adversarial machine learning sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Run the RSA Lab with toy primes; factor the tiny n by hand; feel why 2048-bit n is safe.

## 7. Common Misconceptions
- 'RSA encrypts whole messages in TLS.' Reality: RSA (if used) signs/handshakes; bulk data uses fast symmetric AEAD keys.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Adversarial machine learning to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Adversarial machine learning is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
