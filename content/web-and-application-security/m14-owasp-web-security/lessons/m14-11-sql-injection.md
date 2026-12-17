# SQL injection

## 1. The Big Picture
What it is: SQL injection. Why it exists: systems composed of web and application security fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 14, inside Part “WEB AND APPLICATION SECURITY”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
The OWASP Top 10 and 25 real vulnerability classes — root cause, mechanism, safe local demo, detection and the secure pattern that prevents each.

## 3. Technical Deep Dive
String-concatenated queries let input become syntax: `' OR '1'='1` changes logic. Defense is parameterized queries/prepared statements (data never becomes code), least-privilege DB accounts, and input validation as depth — never string escaping alone.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where SQL injection sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
In the Lab, run the same payload through vulnerable vs parameterized simulators.

## 7. Common Misconceptions
- 'Escaping quotes fixes SQLi.' Reality: parameterization separates code from data structurally; escaping is fragile across encodings.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach SQL injection to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what SQL injection is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
