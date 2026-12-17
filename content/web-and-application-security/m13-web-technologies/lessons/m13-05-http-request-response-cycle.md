# HTTP request-response cycle

## 1. The Big Picture
What it is: HTTP request-response cycle. Why it exists: systems composed of web and application security fail exactly where their parts are misunderstood — this lesson makes one part unmistakable. Where it fits: Module 13, inside Part “WEB AND APPLICATION SECURITY”, on the path from foundations to professional practice.

## 2. Intuitive Explanation
How the web really works: browsers, DNS, HTTP, cookies, sessions, CORS, WebSockets and CDNs.

## 3. Technical Deep Dive
Requests: method + target + version + headers + optional body. Responses: status line + headers + body. Stateless by design — cookies/sessions add memory. Plain HTTP reveals everything to any on-path observer, hence TLS.

## 4. Visual Understanding
Study the diagram for this lesson in Visualizations (packet/OS/crypto flows as applicable), then redraw it from memory: boxes, arrows, trust boundaries, and where HTTP request-response cycle sits.

## 5. Real-World Applications
Professionals meet this in hardening checklists, incident timelines, code review and architecture diagrams. The transferable skill is decomposition: name the component, its inputs, its trust assumptions, and its evidence trail.

## 6. Practical Laboratory
Replay your own localhost HTTP exchange with curl -v; read every header.

## 7. Common Misconceptions
- 'HTTP and HTTPS differ only by a certificate.' Reality: HTTPS = HTTP over TLS: encryption, integrity and server authentication change the trust model entirely.

## 8. Knowledge Check
See assessments/quiz.md for this module.

## 9. Mastery Challenge
Without notes: teach HTTP request-response cycle to a beginner in 3 minutes, then defend one design decision about it against a skeptical reviewer.

## 10. Further Exploration
- Re-read the module overview and connect this lesson to its neighbors
- Follow the authoritative reference listed in Resources
- Attempt the Mastery Challenge below before marking complete

## Learning objectives
- Explain what HTTP request-response cycle is and why it exists
- Describe its mechanism step by step
- Identify its failure mode and the matching defense
