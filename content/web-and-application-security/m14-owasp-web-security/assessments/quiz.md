# Assessment — Module 14

**Q1. Parameterized queries prevent SQLi because…**
- They escape quotes
- Code and data stay structurally separate
- They block keywords
- They encrypt SQL

_Answer: Code and data stay structurally separate — The driver never parses input as syntax._

**Q2. Broken access control is OWASP #1 (2021) because…**
- Rare
- Most common/high impact: trusting client-supplied IDs/permissions
- A scanner bug
- Only APIs

_Answer: Most common/high impact: trusting client-supplied IDs/permissions — Enforce authorization server-side on every request._

**Q3. Output encoding prevents XSS by…**
- Deleting input
- Rendering data inert in its context
- Blocking scripts globally
- Hashing HTML

_Answer: Rendering data inert in its context — Encode for HTML/JS/URL/CSS context at render._
