# Configure file permissions

## 1. The Big Picture
What it is: Configure file permissions. Why it exists: systems composed of computing foundations fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 3, inside Part “COMPUTING FOUNDATIONS”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
Linux is the native language of servers, cloud and security tooling. Filesystem, shells, users, permissions, services and hardening.

## 3. Technical Deep Dive
Unix mode bits (rwxrwxrwx) + ACLs; Windows NTFS ACLs with ACEs. setuid, capabilities and MAC (SELinux/AppArmor) refine the model. Over-permissive defaults are a top misconfiguration class.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Configure file permissions sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Set 640 on a secret file with different group owners; verify each user.

## 7. Common Misconceptions
- 'chmod 777 fixes it.' Reality: it fixes access for everyone — including attackers. Least privilege is the fix.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Configure file permissions to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Configure file permissions is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
