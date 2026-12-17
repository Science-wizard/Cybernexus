# Linux kernel fundamentals

## 1. The Big Picture
What it is: Linux kernel fundamentals. Why it exists: systems composed of computing foundations fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 3, inside Part “COMPUTING FOUNDATIONS”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Linux is the native language of servers, cloud and security tooling. Filesystem, shells, users, permissions, services and hardening.

## 3. Technical Deep Dive
User space runs unprivileged; kernel space runs with full hardware access. System calls are the controlled border crossing (read/write/open/fork). Security bugs here are catastrophic because the referee can be bribed.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Linux kernel fundamentals sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Run `strace ls` on Linux and watch border crossings in real time.

## 7. Common Misconceptions
- 'As administrator/root, programs bypass the kernel.' Reality: even root's syscalls cross the same boundary; the kernel still enforces isolation between processes.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Linux kernel fundamentals to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Linux kernel fundamentals is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
