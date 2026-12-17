# Process isolation

## 1. The Big Picture
What it is: Process isolation. Why it exists: systems composed of system security fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 21, inside Part “SYSTEM SECURITY”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Linux security engineering: isolation, capabilities, SELinux/AppArmor, firewall, SSH hardening, auditd and containers.

## 3. Technical Deep Dive
Scheduling is time-sharing by the kernel: context switches save/restore registers and switch address spaces. Threads share memory but have separate stacks. PID, PPID, UID and cgroups define accountability.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Process isolation sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
List processes (`ps aux`, Task Manager) and trace a parent→child tree.

## 7. Common Misconceptions
- 'A sleeping process uses no resources and can't be attacked.' Reality: it still holds memory, file handles and credentials — dormant ≠ safe.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Process isolation to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Process isolation is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
