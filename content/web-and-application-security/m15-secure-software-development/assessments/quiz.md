# Assessment — Module 15

**Q1. Secrets should live in…**
- Source code
- A secrets manager / env with least privilege
- Config in git
- Client JS

_Answer: A secrets manager / env with least privilege — Never commit secrets; rotate and scope them._

**Q2. SAST vs DAST…**
- Same thing
- Static analyzes code; dynamic tests running app
- Both need prod
- Neither matters

_Answer: Static analyzes code; dynamic tests running app — Complementary: code-level vs runtime detection._

**Q3. Dependency risk is managed by…**
- Ignoring updates
- SCA, pinning, patching, minimizing attack surface
- Vendoring blindly
- Root installs

_Answer: SCA, pinning, patching, minimizing attack surface — Supply-chain attacks ride vulnerable components._
