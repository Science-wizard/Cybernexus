# Cross-site scripting

## 1. The Big Picture
What it is: Cross-site scripting. Why it exists: systems composed of web and application security fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 14, inside Part “WEB AND APPLICATION SECURITY”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
The OWASP Top 10 and 25 real vulnerability classes — root cause, mechanism, safe local demo, detection and the secure pattern that prevents each.

## 3. Technical Deep Dive
XSS varieties: stored, reflected, DOM-based. Root cause: untrusted data reaching a sensitive sink (innerHTML, eval) without context-appropriate encoding. Defenses: output encoding, CSP, HttpOnly cookies, framework auto-escaping.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where Cross-site scripting sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
In the Lab, see raw vs escaped rendering of the same payload.

## 7. Common Misconceptions
- 'Sanitizing input once fixes XSS.' Reality: encoding must match the output context (HTML/JS/URL/CSS) at render time.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach Cross-site scripting to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what Cross-site scripting is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
