# IP subnetting

## 1. The Big Picture
What it is: IP subnetting. Why it exists: systems composed of security governance and professional practice fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 39, inside Part “SECURITY GOVERNANCE AND PROFESSIONAL PRACTICE”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Security research done right: methodology, CVE/CVSS/CWE, advisories, patch analysis, reproducible experiments and ethics.

## 3. Technical Deep Dive
CIDR borrows host bits for subnet bits: /24 gives 256 addresses; /26 gives 64 (62 usable); /30 gives 2 usable (point-to-point links). Routers match longest prefix first. Segmentation value: smaller subnets = smaller blast radius and clearer policy boundaries.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where IP subnetting sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Split 192.168.1.0/24 into four /26s in the Subnet Calculator.

## 7. Common Misconceptions
- 'Subnetting is exam trivia.' Reality: every firewall rule, VLAN design and cloud VPC depends on it daily.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach IP subnetting to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what IP subnetting is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
