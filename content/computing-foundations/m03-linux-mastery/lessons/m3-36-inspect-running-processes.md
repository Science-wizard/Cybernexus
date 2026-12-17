# Inspect running processes

## 1. The Big Picture
What it is: Inspect running processes. Why it exists: systems composed of computing foundations fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 3, inside Part “COMPUTING FOUNDATIONS”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Linux is the native language of servers, cloud and security tooling. Filesystem, shells, users, permissions, services and hardening.

## 3. Technical Deep Dive
Scheduling is time-sharing by the kernel: context switches save/restore registers and switch address spaces. Threads share memory but have separate stacks. PID, PPID, UID and cgroups define accountability.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Inspect running processes sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
List processes (`ps aux`, Task Manager) and trace a parent→child tree.

## 7. Common Misconceptions
- 'A sleeping process uses no resources and can't be attacked.' Reality: it still holds memory, file handles and credentials — dormant ≠ safe.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Inspect running processes to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Inspect running processes is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
