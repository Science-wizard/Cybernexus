# Virtual memory

## 1. The Big Picture
What it is: Virtual memory. Why it exists: systems composed of computing foundations fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 2, inside Part “COMPUTING FOUNDATIONS”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
The operating system is the manager between your programs and the hardware: processes, memory, files, permissions and the kernel boundary that security depends on.

## 3. Technical Deep Dive
Paging maps fixed-size virtual pages to physical frames via page tables (TLB-cached). Demand paging loads pages on fault; the working set determines thrashing. This isolation is a core security boundary.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Virtual memory sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Watch page faults/swap in `vmstat` while opening a large file in a lab VM.

## 7. Common Misconceptions
- 'Virtual memory is just extra RAM on disk.' Reality: most pages never touch disk; it's an isolation + translation mechanism first.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Virtual memory to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Virtual memory is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
