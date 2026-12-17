# Kubernetes architecture

## 1. The Big Picture
What it is: Kubernetes architecture. Why it exists: systems composed of cloud and container security fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 31, inside Part “CLOUD AND CONTAINER SECURITY”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Containers & Kubernetes: images, registries, namespaces/cgroups, isolation, RBAC, network policies, scanning and runtime security.

## 3. Technical Deep Dive
Kubernetes architecture belongs to the CLOUD AND CONTAINER SECURITY discipline. Professionals learn it in three passes: the vocabulary (exactly what the term denotes), the mechanism (the steps/data structures/roles involved), and the failure mode (what breaks, leaks or is abused when that mechanism is misconfigured or trusted wrongly). Connect it to neighboring topics in this module: each concept is either an input to, a control for, or a failure of another. When you can draw the arrows between topics, you own the module — not merely its glossary.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Kubernetes architecture sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Complete the Module 31 practical: A container shares the host kernel — isolation is policy + namespaces, not a separate machine. That trade-off is the whole security story. Then restate Kubernetes architecture in one sentence, one diagram and one failure example.

## 7. Common Misconceptions
- 'Kubernetes architecture is just a tool/setting to enable.' Reality: it's a trust decision. Enabling without understanding its inputs, defaults and failure mode creates the misconfiguration this module teaches you to hunt.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Kubernetes architecture to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Kubernetes architecture is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
