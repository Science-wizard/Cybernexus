# What is an operating system?

## 1. The Big Picture
What it is: What is an operating system?. Why it exists: systems composed of computing foundations fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 2, inside Part “COMPUTING FOUNDATIONS”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
The operating system is the manager between your programs and the hardware: processes, memory, files, permissions and the kernel boundary that security depends on.

## 3. Technical Deep Dive
The kernel (ring 0) controls hardware; user processes (ring 3) must request services via system calls. OS duties: process/thread scheduling, virtual memory, filesystems + permissions, drivers, boot, services/daemons. Its security architecture (isolation, privilege separation) is the foundation every application stands on.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where What is an operating system? sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
List processes in Task Manager / `ps aux` and identify which user each runs as.

## 7. Common Misconceptions
- 'The OS is just apps and a desktop.' Reality: the kernel beneath them mediates every byte and byte-range — desktop is decoration.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach What is an operating system? to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what What is an operating system? is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
